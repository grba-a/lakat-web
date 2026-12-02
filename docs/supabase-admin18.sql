-- supabase-admin18.sql — poredak na App Storeu kroz vrijeme (Petar 1. 12. „poredak“ Da: „Top 5 je danas najjača rečenica…
-- sutra je nećemo moći dokazati“). Upisuje ga provjera /admin/provjera jednom na sat (lib/uzbune-isporuka.js).
-- Javni podatak s Appleove ljestvice, bez osobnih podataka. Aditivno i idempotentno. Pokreće se na PROD-u na Petrovu riječ.

create table if not exists public.admin_poredak (
  sat timestamptz not null,
  zemlja text not null,
  ljestvica text not null,          -- 'drustvene' (Društvene mreže) ili 'sve' (sve besplatne aplikacije)
  mjesto int,                       -- null = izvan prvih 200
  primary key (sat, zemlja, ljestvica)
);
alter table public.admin_poredak enable row level security;
revoke all on public.admin_poredak from anon, authenticated;

-- p_redovi: [{ "zemlja": "hr", "ljestvica": "drustvene", "mjesto": 1 }, …]; jedan upis po satu (ponovljeni se preskače).
create or replace function public.admin_poredak_upisi(p_redovi jsonb)
 returns int
 language sql
 security definer
 set search_path to public, pg_temp
as $function$
  with x as (
    insert into public.admin_poredak (sat, zemlja, ljestvica, mjesto)
    select date_trunc('hour', now()), r->>'zemlja', r->>'ljestvica', nullif(r->>'mjesto', '')::int
    from jsonb_array_elements(coalesce(p_redovi, '[]'::jsonb)) r
    where r->>'zemlja' ~ '^[a-z]{2}$' and r->>'ljestvica' in ('drustvene', 'sve')
    on conflict do nothing
    returning 1
  )
  select count(*)::int from x;
$function$;

-- Najbolje mjesto po danu (Zagreb) za zadnjih p_dana dana, po zemlji i ljestvici.
create or replace function public.admin_poredak_niz(p_dana int default 14)
 returns jsonb
 language sql
 stable security definer
 set search_path to public, pg_temp
as $function$
  select coalesce(jsonb_agg(jsonb_build_object('dan', dan, 'zemlja', zemlja, 'ljestvica', ljestvica, 'najbolje', najbolje) order by dan, zemlja, ljestvica), '[]'::jsonb)
  from (
    select (sat at time zone 'Europe/Zagreb')::date dan, zemlja, ljestvica, min(mjesto) najbolje
    from public.admin_poredak
    where sat >= now() - make_interval(days => least(greatest(coalesce(p_dana, 14), 1), 400))
    group by 1, 2, 3
  ) d;
$function$;

revoke all on function public.admin_poredak_upisi(jsonb) from public, anon, authenticated;
revoke all on function public.admin_poredak_niz(int) from public, anon, authenticated;
grant execute on function public.admin_poredak_upisi(jsonb) to service_role;
grant execute on function public.admin_poredak_niz(int) to service_role;

-- Uzbune po mjerenju (Codex 2. 12. r2): kad jedno mjerenje šuti (npr. disk bez broja, Brevo ne odgovara), otvorene uzbune
-- s tim prefiksom ostaju otvorene, umjesto lažnog „riješeno“. Ista logika kao admin_uzbune_azuriraj(jsonb), plus p_nepoznato.
-- Stara verzija s jednim argumentom ostaje dok je web ne prestane zvati.
create or replace function public.admin_uzbune_azuriraj(p_aktivne jsonb, p_nepoznato text[])
 returns jsonb
 language plpgsql
 security definer
 set search_path to public, pg_temp
as $function$
declare
  r jsonb;
  v_kljucevi text[] := array(select jsonb_array_elements(coalesce(p_aktivne, '[]'::jsonb)) ->> 'kljuc');
  v_nepoznato text[] := array(select n from unnest(coalesce(p_nepoznato, '{}'::text[])) n where length(n) >= 4);
begin
  perform pg_advisory_xact_lock(hashtext('lakat_admin_uzbune'));
  for r in select * from jsonb_array_elements(coalesce(p_aktivne, '[]'::jsonb)) loop
    insert into public.admin_uzbune (kljuc, razina, naslov, detalj)
    values (left(r ->> 'kljuc', 80), r ->> 'razina', left(r ->> 'naslov', 200), left(r ->> 'detalj', 300))
    on conflict (kljuc) do update set
      razina = excluded.razina, naslov = excluded.naslov, detalj = excluded.detalj, zadnje_at = now(),
      otvoreno_at = case when admin_uzbune.rijeseno_at is not null then now() else admin_uzbune.otvoreno_at end,
      poslano_razina = case when admin_uzbune.rijeseno_at is not null then null else admin_uzbune.poslano_razina end,
      oporavak_poslan = case when admin_uzbune.rijeseno_at is not null then false else admin_uzbune.oporavak_poslan end,
      rijeseno_at = null;
  end loop;
  update public.admin_uzbune u set rijeseno_at = now(), oporavak_poslan = false
    where u.rijeseno_at is null and not (u.kljuc = any (v_kljucevi))
      and not exists (select 1 from unnest(v_nepoznato) n where starts_with(u.kljuc, n));
  delete from public.admin_uzbune where rijeseno_at < now() - interval '60 days';
  return jsonb_build_object(
    'otvorene', (select coalesce(jsonb_agg(to_jsonb(u) order by otvoreno_at), '[]'::jsonb) from public.admin_uzbune u
                 where rijeseno_at is null and not exists (select 1 from unnest(v_nepoznato) n where starts_with(u.kljuc, n))
                   and (poslano_razina is null
                   or (case razina when 'kriticno' then 3 when 'vazno' then 2 else 1 end) >
                      (case poslano_razina when 'kriticno' then 3 when 'vazno' then 2 else 1 end))),
    'oporavci', (select coalesce(jsonb_agg(to_jsonb(u) order by rijeseno_at), '[]'::jsonb) from public.admin_uzbune u
                 where rijeseno_at is not null and not oporavak_poslan and poslano_razina is not null)
  );
end;
$function$;
revoke all on function public.admin_uzbune_azuriraj(jsonb, text[]) from public, anon, authenticated;
grant execute on function public.admin_uzbune_azuriraj(jsonb, text[]) to service_role;

-- Jutarnji brief jednom na dan (Codex 2. 12. r2): provjera ga „uzme“ za Zagrebački datum; ako push padne, pusti ga
-- pa sljedeća provjera (5 min kasnije, i dalje u 8 h) pokuša opet.
create table if not exists public.admin_brief (
  dan date primary key,
  uzeto_at timestamptz not null default now()
);
alter table public.admin_brief enable row level security;
revoke all on public.admin_brief from anon, authenticated;

create or replace function public.admin_brief_uzmi(p_dan date)
 returns boolean
 language sql
 security definer
 set search_path to public, pg_temp
as $function$
  with x as (insert into public.admin_brief (dan) values (p_dan) on conflict do nothing returning 1)
  select exists (select 1 from x);
$function$;

create or replace function public.admin_brief_pusti(p_dan date)
 returns void
 language sql
 security definer
 set search_path to public, pg_temp
as $function$
  delete from public.admin_brief where dan = p_dan;
$function$;

revoke all on function public.admin_brief_uzmi(date) from public, anon, authenticated;
revoke all on function public.admin_brief_pusti(date) from public, anon, authenticated;
grant execute on function public.admin_brief_uzmi(date) to service_role;
grant execute on function public.admin_brief_pusti(date) to service_role;
