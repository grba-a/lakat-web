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
 set search_path to public
as $function$
  with x as (
    insert into admin_poredak (sat, zemlja, ljestvica, mjesto)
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
 set search_path to public
as $function$
  select coalesce(jsonb_agg(jsonb_build_object('dan', dan, 'zemlja', zemlja, 'ljestvica', ljestvica, 'najbolje', najbolje) order by dan, zemlja, ljestvica), '[]'::jsonb)
  from (
    select (sat at time zone 'Europe/Zagreb')::date dan, zemlja, ljestvica, min(mjesto) najbolje
    from admin_poredak
    where sat >= now() - make_interval(days => least(greatest(coalesce(p_dana, 14), 1), 400))
    group by 1, 2, 3
  ) d;
$function$;

revoke all on function public.admin_poredak_upisi(jsonb) from public, anon, authenticated;
revoke all on function public.admin_poredak_niz(int) from public, anon, authenticated;
grant execute on function public.admin_poredak_upisi(jsonb) to service_role;
grant execute on function public.admin_poredak_niz(int) to service_role;
