-- supabase-admin19.sql — iOS i Android na jednoj ploči (Petar 11. 12., artifact XTqfcAriXREgPUKwj2RgWh: „platforma“ Da,
-- „test“ Da; „podjela“ bez odgovora = bez traka po brojkama, ploča ostaje jednostavna). Plan: docs/PLAN-admin-android.md.
-- SAMO ZBROJEVI, bez testnih računa (admin_cisto iz admin17), skupine manje od 3 ljudi → null (ploča piše „< 3“, admin16).
-- Aditivno i idempotentno, samo service_role. Ploča radi i prije ove skripte (404 → stari tekst). PROD na Petrovu riječ.

-- 1) Tko je na kojem mobitelu. Baza nema stupac platforme, pa zasad dva traga koja postoje:
--    Android = FCM token (fcm_tokens) ili sesija iz supabase-kt (user_agent „ktor…“, Google prijava i osvježavanje),
--    iOS     = APNs token (apns_tokens) ili sesija iz iOS aplikacije (user_agent „LAKAT/…“ ili „…CFNetwork…“).
--    Prijava mailom ide preko /api/native (user_agent „node“) i ne kaže platformu: takav račun bez tokena se ne broji.
--    S 1.3 obje aplikacije same javljaju platformu (faza 3 u planu), pa se ova funkcija prebaci na taj izvor.
create or replace function public.admin_platforme()
returns jsonb
language sql
stable
security definer
set search_path = admin_cisto, public, pg_temp
as $$
  with plat as (
    select user_id, 'android'::text as p from public.fcm_tokens
    union select user_id, 'android' from auth.sessions where user_agent ilike 'ktor%'
    union select user_id, 'ios' from public.apns_tokens
    union select user_id, 'ios' from auth.sessions where user_agent ilike 'LAKAT/%' or user_agent ilike '%CFNetwork%'
  ),
  cist as (
    -- admin_cisto.profiles nema testne ni demo račune (admin17)
    select distinct pl.user_id, pl.p from plat pl join admin_cisto.profiles pr on pr.id = pl.user_id
  ),
  od as (
    select ((now() at time zone 'Europe/Zagreb')::date::timestamp at time zone 'Europe/Zagreb') as t
  ),
  -- Aktivni danas: isti izvori kao admin_pregled (_akt u admin16): runda, igra, otvaranje appa, reakcija, komentar.
  akt as (
    select user_id from admin_cisto.checkins, od where checked_in_at >= od.t
    union select user_id from admin_cisto.igra_partije g, od where g.pocetak >= od.t
    union select user_id from admin_cisto.native_dogadaji, od where created_at >= od.t
    union select user_id from admin_cisto.reactions, od where created_at >= od.t
    union select user_id from admin_cisto.comments, od where created_at >= od.t
  ),
  z as (
    select
      count(*) filter (where p = 'ios') as ios,
      count(*) filter (where p = 'android') as android,
      count(*) filter (where p = 'ios' and user_id in (select user_id from akt)) as ios_danas,
      count(*) filter (where p = 'android' and user_id in (select user_id from akt)) as android_danas
    from cist
  )
  select jsonb_build_object(
    'profili', jsonb_build_object('ios', case when ios >= 3 then ios end, 'android', case when android >= 3 then android end),
    'danas', jsonb_build_object('ios', case when ios_danas >= 3 then ios_danas end, 'android', case when android_danas >= 3 then android_danas end)
  )
  from z;
$$;

-- 2) Android zatvoreni test: Google traži ≥ 12 prijavljenih testera 14 dana zaredom prije produkcije.
--    Broj prijavljenih Play ne daje kroz API, pa ga Claude jednom dnevno prepiše iz Play konzole (Petar 11. 12., „test“ Da).
--    Kad Google pusti produkciju, upisi prestanu i redak na ploči nestane sam (stariji od 3 dana se ne prikazuje).
create table if not exists public.admin_android_test (
  dan date primary key,
  prijavljeni int not null check (prijavljeni between 0 and 100000),
  popis int check (popis between 0 and 100000),
  upisano timestamptz not null default now()
);
alter table public.admin_android_test enable row level security;
revoke all on public.admin_android_test from anon, authenticated;

create or replace function public.admin_android_test_upisi(p_dan date, p_prijavljeni int, p_popis int default null)
returns void
language sql
security definer
set search_path = public, pg_temp
as $$
  insert into public.admin_android_test (dan, prijavljeni, popis)
  values (p_dan, p_prijavljeni, p_popis)
  on conflict (dan) do update
    set prijavljeni = excluded.prijavljeni,
        popis = coalesce(excluded.popis, public.admin_android_test.popis),
        upisano = now();
$$;

create or replace function public.admin_android_test_niz()
returns jsonb
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select coalesce(jsonb_agg(jsonb_build_object('dan', dan, 'prijavljeni', prijavljeni, 'popis', popis) order by dan), '[]'::jsonb)
  from public.admin_android_test
  where dan >= (now() at time zone 'Europe/Zagreb')::date - 60;
$$;

revoke all on function public.admin_platforme() from public, anon, authenticated;
revoke all on function public.admin_android_test_upisi(date, int, int) from public, anon, authenticated;
revoke all on function public.admin_android_test_niz() from public, anon, authenticated;
grant execute on function public.admin_platforme() to service_role;
grant execute on function public.admin_android_test_upisi(date, int, int) to service_role;
grant execute on function public.admin_android_test_niz() to service_role;
