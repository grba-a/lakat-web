-- supabase-admin20.sql — brojke za značajke iz 1.3 na /admin (Petar 17. 12., ploča brenda, „admin-13“: Da).
-- Imenik, Pajdaš je blizu, Faca, izazovi, Pikado dvoboji i misije. Prije ovoga ploča ih nije vidjela.
-- SAMO ZBROJEVI, bez testnih računa (admin_testni iz admin17). Broj ljudi manji od 3 → null, a onda i broj
-- događaja tog retka (ploča piše „< 3“, isto pravilo kao admin16), da se iz malih brojki ne prepozna nitko.
-- Pajdaš je blizu i Faca žive samo jedan LAKAT dan (čišćenje ih briše, supabase-13-ciscenje2.sql), pa su to
-- brojke za danas, ne za razdoblje (Codex 17. 12.). Ljudi i događaji se uvijek broje iz istog skupa redaka.
-- Aditivno i idempotentno, samo service_role. Ploča radi i prije ove skripte (rpc 404 → odjeljak se ne crta).
-- DEV prvo, pa Codex, pa PROD na Petrovu riječ.

create or replace function public.admin_13(p_dana integer default 7)
returns jsonb
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  with
  par as (
    select greatest(1, least(coalesce(p_dana, 7), 90)) as d
  ),
  -- Razdoblje kao admin_pregled: od ponoći po Zagrebu, d kalendarskih dana uključujući danas („Danas“ = 1 = samo danas).
  od as (
    select (((now() at time zone 'Europe/Zagreb')::date - ((select d from par) - 1))::timestamp at time zone 'Europe/Zagreb') as t
  ),
  testni as (select user_id from public.admin_testni),
  -- Imenik: tko je spremio otisak svog broja, tko je sinkronizirao kontakte u razdoblju, koliko ih je našlo pajdaša.
  imenik as (
    select
      (select count(*) from public.imenik_brojevi x where x.user_id not in (select user_id from testni)) as s_brojem,
      (select count(distinct x.user_id) from public.imenik_limit x, od
        where x.vrsta = 'sinkro' and x.kad >= od.t and x.user_id not in (select user_id from testni)) as sinkro_ljudi,
      (select count(*) from public.imenik_limit x, od
        where x.vrsta = 'sinkro' and x.kad >= od.t and x.user_id not in (select user_id from testni)) as sinkro,
      -- „Našli“ = ljudi s barem jednim obostranim, neisteklim parom, kao u imenik_parovi (oboje imaju broj onog drugog).
      (select count(distinct a.ima) from public.imenik_veze a
        join public.imenik_veze b on b.ima = a.koga and b.koga = a.ima
        where a.istek > now() and b.istek > now()
          and a.ima not in (select user_id from testni) and a.koga not in (select user_id from testni)
          and not exists (select 1 from public.blokade bl
                           where (bl.blocker_id = a.ima and bl.blocked_id = a.koga)
                              or (bl.blocker_id = a.koga and bl.blocked_id = a.ima))) as nasli
  ),
  -- Pajdaš je blizu, danas: parovi koje je sustav spojio ovaj LAKAT dan, i koliko ih je ugasilo javljanje.
  blizu_p as (
    select x.a, x.b from public.blizina_parovi x
    where x.dan = public.lakat_dan() and x.a not in (select user_id from testni) and x.b not in (select user_id from testni)
  ),
  blizu as (
    select
      (select count(*) from blizu_p) as parova,
      (select count(distinct u) from (select a as u from blizu_p union select b from blizu_p) q) as ljudi,
      (select count(*) from public.profiles p
        where p.javi_blizu = false and p.id not in (select user_id from testni)) as ugasili
  ),
  -- Faca, danas: slike ovog LAKAT dana (starije se brišu).
  faca as (
    select count(*) as facki, count(distinct x.user_id) as ljudi
    from public.facke x where x.dan = public.lakat_dan() and x.user_id not in (select user_id from testni)
  ),
  izazovi as (
    select count(*) as poslano,
           count(*) filter (where x.odgovoren_u is not null) as odgovoreno,
           count(distinct x.od) as ljudi
    from public.igra_izazovi x, od
    where x.izazvan_u >= od.t and x.od not in (select user_id from testni) and x.za not in (select user_id from testni)
  ),
  dvoboji_p as (
    select x.a, x.b, x.gotov_u, x.ishod from public.pikado_dvoboji x, od
    where x.stvoren_u >= od.t and x.a not in (select user_id from testni) and x.b not in (select user_id from testni)
  ),
  dvoboji as (
    select (select count(*) from dvoboji_p) as pocetih,
           (select count(*) from dvoboji_p where gotov_u is not null and ishod is distinct from 'istekao') as odigranih,
           (select count(distinct u) from (select a as u from dvoboji_p union select b from dvoboji_p) q) as ljudi
  ),
  misije as (
    select x.misija, count(*) as puta, count(distinct x.user_id) as ljudi
    from public.misije_pokupljene x, od
    where x.created_at >= od.t and x.user_id not in (select user_id from testni)
    group by x.misija
  )
  select jsonb_build_object(
    'dana', (select d from par),
    'imenik', (select jsonb_build_object(
        's_brojem', case when s_brojem >= 3 then s_brojem end,
        'sinkro_ljudi', case when sinkro_ljudi >= 3 then sinkro_ljudi end,
        'sinkro', case when sinkro_ljudi >= 3 then sinkro end,
        'nasli', case when nasli >= 3 then nasli end) from imenik),
    'blizu', (select jsonb_build_object(
        'parova', case when ljudi >= 3 then parova end,
        'ljudi', case when ljudi >= 3 then ljudi end,
        'ugasili', case when ugasili >= 3 then ugasili end) from blizu),
    'faca', (select jsonb_build_object(
        'facki', case when ljudi >= 3 then facki end,
        'ljudi', case when ljudi >= 3 then ljudi end) from faca),
    'izazovi', (select jsonb_build_object(
        'poslano', case when ljudi >= 3 then poslano end,
        'odgovoreno', case when ljudi >= 3 then odgovoreno end,
        'ljudi', case when ljudi >= 3 then ljudi end) from izazovi),
    'dvoboji', (select jsonb_build_object(
        'pocetih', case when ljudi >= 3 then pocetih end,
        'odigranih', case when ljudi >= 3 then odigranih end,
        'ljudi', case when ljudi >= 3 then ljudi end) from dvoboji),
    'misije', coalesce((select jsonb_agg(jsonb_build_object(
        'misija', misija,
        'puta', case when ljudi >= 3 then puta end,
        'ljudi', case when ljudi >= 3 then ljudi end) order by misija) from misije), '[]'::jsonb)
  );
$$;

revoke all on function public.admin_13(integer) from public, anon, authenticated;
grant execute on function public.admin_13(integer) to service_role;
