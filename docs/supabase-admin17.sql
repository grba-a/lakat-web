-- supabase-admin17.sql — /admin bez testnih i demo računa (Petar 1. 12., artifact XZAjL1pR2KQhpRHm4mMKtu „m-testni“:
-- „nemoj mi brisati testne račune (likovi kod krigle) iz baze ali ih izostavi u mjerenju“).
--
-- Kako: tablica admin_testni drži popis računa. Shema admin_cisto ima poglede s istim imenima kao javne tablice,
-- ali bez redaka tih računa. Admin funkcije dobiju search_path „admin_cisto, public“, pa njihovi nekvalificirani
-- upiti čitaju poglede, a sve ostalo (kvartovi, lista_cekanja, web_koraci, puls_brojac…) i dalje public.
-- Podaci se ne diraju. Aditivno i idempotentno; ponovno pokretanje ne mijenja ništa.
-- Pokreće se ručno u SQL editoru na PROD-u (na Petrovu riječ).

-- 1. Popis testnih računa (samo admin funkcije ga čitaju; nema politika, pa ga klijenti ne vide)
create table if not exists public.admin_testni (
  user_id uuid primary key references auth.users (id) on delete cascade,
  zasto text,
  dodano_at timestamptz not null default now()
);
alter table public.admin_testni enable row level security;
revoke all on public.admin_testni from anon, authenticated;

-- 2. Pogledi bez testnih računa
create schema if not exists admin_cisto;
revoke all on schema admin_cisto from public, anon, authenticated;

create or replace view admin_cisto.profiles as
  select x.* from public.profiles x where not exists (select 1 from public.admin_testni t where t.user_id = x.id);
create or replace view admin_cisto.checkins as
  select x.* from public.checkins x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.igra_partije as
  select x.* from public.igra_partije x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.native_dogadaji as
  select x.* from public.native_dogadaji x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.reactions as
  select x.* from public.reactions x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.comments as
  select x.* from public.comments x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.drinks as
  select x.* from public.drinks x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.bod_transakcije as
  select x.* from public.bod_transakcije x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.krigla_nalazi as
  select x.* from public.krigla_nalazi x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.zadaci_pokupljeni as
  select x.* from public.zadaci_pokupljeni x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.pozivnice as
  select x.* from public.pozivnice x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.pozivnica_upotrebe as
  select x.* from public.pozivnica_upotrebe x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.vani as
  select x.* from public.vani x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
-- apns_tokens namjerno NIJE ovdje: zdravlje sustava broji sve uređaje (Codex 2. 12.); demo računi ionako nemaju token.
drop view if exists admin_cisto.apns_tokens;
create or replace view admin_cisto.saziv_odazivi as
  select x.* from public.saziv_odazivi x where not exists (select 1 from public.admin_testni t where t.user_id = x.user_id);
create or replace view admin_cisto.sazivi as
  select x.* from public.sazivi x where not exists (select 1 from public.admin_testni t where t.user_id = x.created_by);
create or replace view admin_cisto.lakat_signali as
  select x.* from public.lakat_signali x where not exists (select 1 from public.admin_testni t where t.user_id = x.sender_id);
create or replace view admin_cisto.pokazi_zahtjevi as
  select x.* from public.pokazi_zahtjevi x where not exists (select 1 from public.admin_testni t where t.user_id = x.requester_id);
-- Pajdaštvo s testnim računom nije pravo pajdaštvo: van ako je bilo koja strana testna.
create or replace view admin_cisto.friendships as
  select x.* from public.friendships x
  where not exists (select 1 from public.admin_testni t where t.user_id = x.requester or t.user_id = x.addressee);

revoke all on all tables in schema admin_cisto from public, anon, authenticated;

-- 3. Admin funkcije čitaju poglede. Prijave, blokade, token_promasaji i push_subscriptions namjerno ostaju public:
-- prijava s demo računa i dalje traži odluku, a zdravlje sustava broji sve uređaje.
alter function public.admin_pregled(integer) set search_path = admin_cisto, public, pg_temp;
alter function public.admin_dnevno(date, date) set search_path = admin_cisto, public, pg_temp;
alter function public.admin_dan(date) set search_path = admin_cisto, public, pg_temp;
alter function public.admin_statistika(integer) set search_path = admin_cisto, public, pg_temp;

-- admin_glavni i admin_gradovi pisali su „public.“ ispred tablica; isto tijelo bez toga prefiksa.
create or replace function public.admin_glavni(p_tjedana integer default 8)
 returns jsonb
 language sql
 stable security definer
 set search_path to admin_cisto, public, pg_temp
as $function$
  with granice as (
    select
      ((now() at time zone 'Europe/Zagreb') - interval '6 hours')::date as danas,
      date_trunc('week', ((now() at time zone 'Europe/Zagreb') - interval '6 hours')::date)::date as ovaj_tjedan,
      least(greatest(coalesce(p_tjedana, 8), 2), 26) as n
  ),
  noci as (
    select distinct c.user_id, ((c.checked_in_at at time zone 'Europe/Zagreb') - interval '6 hours')::date as noc
    from checkins c, granice g
    where c.cancelled_at is null
      and c.checked_in_at >= ((g.ovaj_tjedan - (g.n - 1) * 7) + time '06:00') at time zone 'Europe/Zagreb'
  ),
  s_ekipom as (
    select n.user_id, n.noc
    from noci n
    where exists (
      select 1
      from noci m
      join friendships f
        on f.status = 'accepted'
       and ((f.requester = n.user_id and f.addressee = m.user_id) or (f.addressee = n.user_id and f.requester = m.user_id))
      where m.noc = n.noc
    )
  ),
  tjedni as (
    select t.tjedan,
      (select count(*) from s_ekipom e where date_trunc('week', e.noc)::date = t.tjedan) as izlasci,
      (select count(distinct e.user_id) from s_ekipom e where date_trunc('week', e.noc)::date = t.tjedan) as ljudi,
      (select count(*) from noci x where date_trunc('week', x.noc)::date = t.tjedan) as vani
    from granice g, generate_series(g.ovaj_tjedan - (g.n - 1) * 7, g.ovaj_tjedan, interval '7 days') as s(d)
    cross join lateral (select s.d::date as tjedan) t
  ),
  ritam as (
    select d.dow,
      round(coalesce((select count(*) from s_ekipom e, granice g
                      where extract(isodow from e.noc) = d.dow and e.noc < g.ovaj_tjedan), 0)::numeric
            / greatest((select count(*) from tjedni t, granice g where t.tjedan < g.ovaj_tjedan and t.vani > 0), 1), 1) as prosjek
    from generate_series(1, 7) as d(dow)
  )
  select jsonb_build_object(
    'danas', (select danas from granice),
    'ovaj_tjedan', (select ovaj_tjedan from granice),
    'tjedni', coalesce((select jsonb_agg(jsonb_build_object('tjedan', tjedan, 'izlasci', izlasci, 'ljudi', ljudi, 'vani', vani) order by tjedan) from tjedni), '[]'::jsonb),
    'ritam', coalesce((select jsonb_agg(jsonb_build_object('dan', dow, 'prosjek', prosjek) order by dow) from ritam), '[]'::jsonb),
    'do_danas', (select count(*) from s_ekipom e, granice g where e.noc >= g.ovaj_tjedan),
    'do_danas_prije', (select count(*) from s_ekipom e, granice g where e.noc >= g.ovaj_tjedan - 7 and e.noc <= g.danas - 7)
  );
$function$;

create or replace function public.admin_gradovi()
 returns jsonb
 language sql
 stable security definer
 set search_path to admin_cisto, public, pg_temp
as $function$
  with app as (
    select k.grad,
      count(distinct c.user_id) filter (where c.checked_in_at >= now() - interval '30 days') as ljudi_30d,
      count(distinct c.user_id) as ljudi_sve
    from checkins c
    join kvartovi k on k.id = c.kvart_id
    where c.cancelled_at is null and k.grad is not null
    group by k.grad
  ),
  lista as (
    select grad, count(*) as prijave
    from lista_cekanja
    where grad is not null and grad <> 'Drugo'
    group by grad
  ),
  gradovi as (
    select coalesce(a.grad, l.grad) as grad, coalesce(a.ljudi_30d, 0) as ljudi_30d, coalesce(a.ljudi_sve, 0) as ljudi_sve, coalesce(l.prijave, 0) as prijave
    from app a full join lista l on l.grad = a.grad
  )
  select coalesce(jsonb_agg(jsonb_build_object(
      'grad', grad,
      'ljudi_30d', case when ljudi_30d < 3 then null else ljudi_30d end,
      'ljudi_sve', case when ljudi_sve < 3 then null else ljudi_sve end,
      'prijave', case when prijave < 3 then null else prijave end
    ) order by greatest(ljudi_sve, prijave) desc, grad), '[]'::jsonb)
  from gradovi;
$function$;

-- 4. Demo računi za Appleov pregled (@laktarenje.com, napravljeni 2. 12.). Ime I domena moraju se poklopiti.
insert into public.admin_testni (user_id, zasto)
select u.id, 'demo za Appleov pregled'
from auth.users u join public.profiles p on p.id = u.id
where p.username in ('apple.pregled', 'iva', 'krigla', 'luka.krigla', 'mate.krigla', 'stipe.krigla')
  and u.email like '%@laktarenje.com'
on conflict (user_id) do nothing;

-- luka, stipe i mate na PROD-u su PRAVI ljudi (Petar 2. 12., artifact 8qTFggceK9UAEXcuh2THWa: „to su pravi ljudi (PROD ne diraj)“).
-- Nikad ih ne dodavati u admin_testni.

-- 5. Izvori posjeta od datuma (Petar 1. 12. „izvori“ Da): po izvoru posjet i klik na App Store.
-- web_koraci je anoniman (dan × korak × izvor × broj), pa nema testnih računa za izbaciti.
-- Mali izvori (< 3 posjeta i < 3 klika) spajaju se u „ostalo“ da se ne čita pojedinac.
create or replace function public.admin_izvori(p_od date)
 returns jsonb
 language sql
 stable security definer
 set search_path to public, pg_temp
as $function$
  with x as (
    select izvor,
      coalesce(sum(broj) filter (where korak = 'posjet'), 0) as posjet,
      coalesce(sum(broj) filter (where korak = 'app_store'), 0) as app_store
    from public.web_koraci
    where dan >= p_od and korak in ('posjet', 'app_store')
    group by izvor
  ),
  y as (
    select case when posjet < 3 and app_store < 3 then 'ostalo' else izvor end as izvor, sum(posjet) as posjet, sum(app_store) as app_store
    from x group by 1
  )
  select coalesce(jsonb_agg(jsonb_build_object('izvor', izvor, 'posjet', posjet, 'app_store', app_store)
    order by (izvor = 'ostalo'), posjet + app_store desc, izvor), '[]'::jsonb)
  from y;
$function$;
revoke all on function public.admin_izvori(date) from public, anon, authenticated;
grant execute on function public.admin_izvori(date) to service_role;
