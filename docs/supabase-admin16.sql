-- LAKAT /admin prag (24. 11. 2026., Codex pregled `docs/admin-codex/prag-anonimnosti-24-11.log`):
-- Privatnost obećava „grupe manje od 3 ljudi se ne prikazuju“. Segmenti su do sada brojali događaje, ne ljude,
-- pa je jedna osoba mogla napuniti redak (igra, piće, sat u tjednu, značajka, artikl). Sad svaki segment broji
-- i različite ljude: manje od 3 → null (ploča piše „< 3“). Zbrojevi cijele aplikacije (aktivni, runde, novi)
-- ostaju: to nije skupina nego cijela baza, a vidi ih samo osnivač. Zamjenjuje admin_pregled iz admin8.
-- Isto za ladicu dana (admin_dan iz admin6): sat u danu i igra u danu tek od 3 ljudi.
-- SAMO ZBROJEVI, samo service_role. Idempotentno; stari kod ploče radi i s ovim (null već prikazuje „—“).

create or replace function public.admin_pregled(p_dana int default 30)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  n int := greatest(1, least(coalesce(p_dana, 30), 180));
  v_danas date := (now() at time zone 'Europe/Zagreb')::date;
  v_ios date := date '2026-10-20';             -- Petar 12. 11.: broji se samo od iOS aplikacije; stariji web sadržaj ostaje u bazi
  t_ios timestamptz := (date '2026-10-20')::timestamp at time zone 'Europe/Zagreb';
  v_od date := greatest(v_danas - (n - 1), v_ios); -- tekuće razdoblje [v_od, v_danas]
  v_pod date := greatest(v_od - n, v_ios);         -- prethodno razdoblje [v_pod, v_od - 1], prazno prije iOS-a
  t_od timestamptz := (v_od::timestamp) at time zone 'Europe/Zagreb';
  t_pod timestamptz := (v_pod::timestamp) at time zone 'Europe/Zagreb';
  v_out jsonb;
begin
  with _akt(dan, user_id, izvor) as (
    select (checked_in_at at time zone 'Europe/Zagreb')::date, user_id, 'runda' from checkins where checked_in_at >= greatest(t_ios, least(t_pod, now() - interval '100 days'))
    union all select (pocetak at time zone 'Europe/Zagreb')::date, user_id, 'igra' from igra_partije where pocetak >= greatest(t_ios, least(t_pod, now() - interval '100 days'))
    union all select (created_at at time zone 'Europe/Zagreb')::date, user_id, 'app' from native_dogadaji where created_at >= greatest(t_ios, least(t_pod, now() - interval '100 days'))
    union all select (created_at at time zone 'Europe/Zagreb')::date, user_id, 'reakcija' from reactions where created_at >= greatest(t_ios, least(t_pod, now() - interval '100 days'))
    union all select (created_at at time zone 'Europe/Zagreb')::date, user_id, 'komentar' from comments where created_at >= greatest(t_ios, least(t_pod, now() - interval '100 days'))
  )
  select jsonb_build_object(
    'generirano', now(), 'danas', v_danas, 'dana', n, 'od', v_od, 'prije_od', v_pod, 'od_ios', v_ios,

    -- Ključne brojke: tekuće i prethodno razdoblje iste duljine
    'kpi', (select jsonb_object_agg(k, jsonb_build_object('sad', sad, 'prije', prije)) from (
      select 'aktivni' k,
        (select count(distinct user_id) from _akt where dan >= v_od) sad,
        (select count(distinct user_id) from _akt where dan >= v_pod and dan < v_od) prije
      union all select 'dau',
        (select round(count(*)::numeric / (v_danas - v_od + 1), 1) from (select distinct dan, user_id from _akt where dan >= v_od) x),
        (select round(count(*)::numeric / greatest(1, v_od - v_pod), 1) from (select distinct dan, user_id from _akt where dan >= v_pod and dan < v_od) x)
      union all select 'novi',
        (select count(*) from profiles where created_at >= t_od),
        (select count(*) from profiles where created_at >= t_pod and created_at < t_od)
      union all select 'runde',
        (select count(*) from checkins where cancelled_at is null and checked_in_at >= t_od),
        (select count(*) from checkins where cancelled_at is null and checked_in_at >= t_pod and checked_in_at < t_od)
      union all select 'partije',
        (select count(*) from igra_partije where pocetak >= t_od),
        (select count(*) from igra_partije where pocetak >= t_pod and pocetak < t_od)
      union all select 'reakcije',
        (select count(*) from reactions where created_at >= t_od),
        (select count(*) from reactions where created_at >= t_pod and created_at < t_od)
      union all select 'komentari',
        (select count(*) from comments where created_at >= t_od),
        (select count(*) from comments where created_at >= t_pod and created_at < t_od)
      union all select 'pajdastva',
        (select count(*) from friendships where status = 'accepted' and coalesce(responded_at, created_at) >= t_od),
        (select count(*) from friendships where status = 'accepted' and coalesce(responded_at, created_at) >= t_pod and coalesce(responded_at, created_at) < t_od)
      union all select 'sazivi',
        (select count(*) from sazivi where created_at >= t_od),
        (select count(*) from sazivi where created_at >= t_pod and created_at < t_od)
    ) kk),

    'ukupno', jsonb_build_object(
      'profili', (select count(*) from profiles p where p.created_at >= t_ios or exists (select 1 from _akt a where a.user_id = p.id)),
      'aktivni_danas', (select count(distinct user_id) from _akt where dan = v_danas),
      'runde', (select count(*) from checkins where cancelled_at is null and checked_in_at >= t_ios),
      'pajdastva', (select count(*) from friendships where status = 'accepted' and coalesce(responded_at, created_at) >= t_ios),
      'ios_push', (select count(distinct user_id) from apns_tokens),
      'vani_sad', (select count(*) from vani where do_ is null or do_ > now())
    ),

    'dnevno', (select coalesce(jsonb_agg(jsonb_build_object(
        'dan', d.dan,
        'aktivni', (select count(distinct user_id) from _akt a where a.dan = d.dan),
        'novi', (select count(*) from profiles p where (p.created_at at time zone 'Europe/Zagreb')::date = d.dan),
        'runde', (select count(*) from checkins c where c.cancelled_at is null and (c.checked_in_at at time zone 'Europe/Zagreb')::date = d.dan),
        'partije', (select count(*) from igra_partije g where (g.pocetak at time zone 'Europe/Zagreb')::date = d.dan),
        'reakcije', (select count(*) from reactions r where (r.created_at at time zone 'Europe/Zagreb')::date = d.dan)
      ) order by d.dan), '[]'::jsonb)
      from (select generate_series(v_od, v_danas, interval '1 day')::date dan) d),

    -- Što ljudi rade: aktivni po vrsti radnje u razdoblju
    'aktivni_po_radnji', (select coalesce(jsonb_object_agg(izvor, u), '{}'::jsonb) from (
      select izvor, count(distinct user_id) u from _akt where dan >= v_od group by izvor) x),

    -- Kohorte: tjedni registracija (zadnjih 8), vratili se dan poslije, u 2. tjednu, oko 30. dana
    -- Tjedan s manje od 3 nova profila ne pokazuje povratak (Codex 11. 11.: inače se čita jedna osoba).
    'kohorte', (select coalesce(jsonb_agg(jsonb_build_object('tjedan', tjedan, 'novi', novi, 'malo', novi < 3,
        'd1', case when novi >= 3 then d1 end, 'd7', case when novi >= 3 then d7 end, 'd30', case when novi >= 3 then d30 end) order by tjedan desc), '[]'::jsonb) from (
      select date_trunc('week', (p.created_at at time zone 'Europe/Zagreb'))::date tjedan,
        count(*) novi,
        case when max((p.created_at at time zone 'Europe/Zagreb')::date) + 1 <= v_danas then
          count(*) filter (where exists (select 1 from _akt a where a.user_id = p.id and a.dan = (p.created_at at time zone 'Europe/Zagreb')::date + 1)) end d1,
        case when min((p.created_at at time zone 'Europe/Zagreb')::date) + 13 <= v_danas then
          count(*) filter (where exists (select 1 from _akt a where a.user_id = p.id and a.dan between (p.created_at at time zone 'Europe/Zagreb')::date + 7 and (p.created_at at time zone 'Europe/Zagreb')::date + 13)) end d7,
        case when min((p.created_at at time zone 'Europe/Zagreb')::date) + 36 <= v_danas then
          count(*) filter (where exists (select 1 from _akt a where a.user_id = p.id and a.dan between (p.created_at at time zone 'Europe/Zagreb')::date + 30 and (p.created_at at time zone 'Europe/Zagreb')::date + 36)) end d30
      from profiles p
      where p.created_at >= greatest(now() - interval '8 weeks', t_ios)
      group by 1) c),

    -- Lijevak u razdoblju: posjet → lista → registracija → prva runda → prvi pajdaš
    'lijevak', jsonb_build_object(
      'posjet', (select coalesce(sum(broj), 0) from web_koraci where korak = 'posjet' and dan >= v_od),
      'lista', (select count(*) from lista_cekanja where created_at >= t_od),
      'registracija', (select count(*) from profiles where created_at >= t_od),
      'prva_runda', (select count(*) from profiles p where p.created_at >= t_od and exists (select 1 from checkins c where c.user_id = p.id and c.cancelled_at is null)),
      'prvi_pajdas', (select count(*) from profiles p where p.created_at >= t_od and exists (select 1 from friendships f where f.status = 'accepted' and (f.requester = p.id or f.addressee = p.id)))
    ),

    -- Dan u tjednu × sat (Zagreb): runde i partije u razdoblju
    'sati', (select coalesce(jsonb_agg(jsonb_build_object('d', d, 'h', h, 'n', c)), '[]'::jsonb) from (
      select extract(isodow from t)::int d, extract(hour from t)::int h, case when count(distinct u) < 3 then null else count(*) end c from (
        select checked_in_at at time zone 'Europe/Zagreb' t, user_id u from checkins where cancelled_at is null and checked_in_at >= t_od
        union all select pocetak at time zone 'Europe/Zagreb', user_id from igra_partije where pocetak >= t_od) x
      group by 1, 2) s),

    -- Segmenti (zbrojevi; manje od 3 osobe = null)
    'seg_kvart_runde', (with x as (
        select kvart_id, count(*) runde, count(distinct user_id) ljudi from checkins
        where cancelled_at is null and kvart_id is not null and checked_in_at >= t_od group by kvart_id)
      select coalesce(jsonb_agg(r order by (r->>'runde')::int desc), '[]'::jsonb) from (
        select jsonb_build_object('grad', k.grad, 'kvart', k.ime, 'runde', x.runde, 'ljudi', x.ljudi) r
          from x join kvartovi k on k.id = x.kvart_id where x.ljudi >= 3
        union all
        select jsonb_build_object('grad', null, 'kvart', 'Ostali kvartovi (' || count(*) || ')', 'runde', sum(x.runde), 'ljudi', null)
          from x where x.ljudi < 3
          having count(*) > 0 and (select count(distinct c.user_id) from checkins c where c.cancelled_at is null and c.checked_in_at >= t_od
                                   and c.kvart_id in (select kvart_id from x where ljudi < 3)) >= 3) y),
    'seg_ulaz', (select coalesce(jsonb_agg(jsonb_build_object('kljuc', kljuc, 'broj', b)), '[]'::jsonb) from (
      select kljuc, sum(broj) b from puls_brojac where kljuc like 'ulaz.%' and dan >= v_od group by kljuc) u),
    'seg_lista', jsonb_build_object(
      'kvart', (select coalesce(jsonb_agg(jsonb_build_object('grad', grad, 'kvart', kvart, 'broj', case when c < 3 then null else c end) order by c desc), '[]'::jsonb)
                from (select grad, kvart, count(*) c from lista_cekanja where kvart is not null group by 1, 2) l),
      'platforma', (select coalesce(jsonb_object_agg(coalesce(platforma, '—'), c), '{}'::jsonb) from (select platforma, count(*) c from lista_cekanja group by 1) l),
      'izvor', (select coalesce(jsonb_object_agg(coalesce(izvor, '—'), c), '{}'::jsonb) from (select izvor, count(*) c from lista_cekanja group by 1) l),
      'ukupno', (select count(*) from lista_cekanja),
      'potvrdeno', (select count(*) from lista_cekanja where potvrdeno_at is not null)
    ),

    -- Igre i push (razdoblje)
    'igre', (select coalesce(jsonb_agg(jsonb_build_object('igra', igra, 'partije', case when u < 3 then null else p end, 'igraca', case when u < 3 then null else u end, 'prije', case when up < 3 then null else pp end) order by p desc), '[]'::jsonb) from (
      select igra, count(*) filter (where pocetak >= t_od) p, count(distinct user_id) filter (where pocetak >= t_od) u,
             count(*) filter (where pocetak >= t_pod and pocetak < t_od) pp, count(distinct user_id) filter (where pocetak >= t_pod and pocetak < t_od) up
      from igra_partije where pocetak >= t_pod group by igra) g where p > 0 or pp > 0),
    'puls', (select coalesce(jsonb_agg(jsonb_build_object('kljuc', kljuc, 'broj', b)), '[]'::jsonb) from (
      select kljuc, sum(broj) b from puls_brojac where dan >= v_od group by kljuc) p),
    'puls_od', (select min(dan) from puls_brojac),
    'web', (select coalesce(jsonb_agg(jsonb_build_object('korak', korak, 'broj', b)), '[]'::jsonb) from (
      select korak, sum(broj) b from web_koraci where dan >= v_od group by korak) w),

    -- Kafići (imena tvrtki, ne osoba); manje od 3 gosta = null
    -- Kafići s manje od 3 gosta spajaju se u „ostali" (samo ako i zajedno imaju barem 3 različita gosta).
    'kafici', (with x as (
        select kafic_id, count(*) r, count(distinct user_id) u from checkins
        where cancelled_at is null and kafic_id is not null and checked_in_at >= t_od group by kafic_id)
      select coalesce(jsonb_agg(r order by (r->>'runde')::int desc), '[]'::jsonb) from (
        select jsonb_build_object('kafic', k.name, 'partner', k.partner, 'runde', x.r, 'gostiju', x.u) r
          from x join kafici k on k.id = x.kafic_id where x.u >= 3
        union all
        select jsonb_build_object('kafic', 'Ostali kafići (' || count(*) || ')', 'partner', false, 'runde', sum(x.r), 'gostiju', null)
          from x where x.u < 3
          having count(*) > 0 and (select count(distinct c.user_id) from checkins c where c.cancelled_at is null and c.checked_in_at >= t_od
                                   and c.kafic_id in (select kafic_id from x where u < 3)) >= 3) y),

    'pica', (select coalesce(jsonb_agg(jsonb_build_object('vrsta', drink_type, 'broj', c) order by c desc nulls last), '[]'::jsonb) from (
      select drink_type, case when count(distinct user_id) < 3 then null else count(*) end c from drinks where logged_at >= t_od group by 1) d),

    'viralnost', jsonb_build_object(
      'linkovi', (select count(*) from pozivnice where created_at >= t_od),
      'iskoristeni', (select count(*) from pozivnica_upotrebe where at >= t_od),
      'pajdasi_medijan', (select percentile_cont(0.5) within group (order by c) from (
        select p.id, count(f.id) c from profiles p left join friendships f on f.status = 'accepted' and coalesce(f.responded_at, f.created_at) >= t_ios and (f.requester = p.id or f.addressee = p.id)
        where p.created_at >= t_ios or exists (select 1 from _akt a where a.user_id = p.id) group by p.id) z),
      'pajdasi_p90', (select percentile_cont(0.9) within group (order by c) from (
        select p.id, count(f.id) c from profiles p left join friendships f on f.status = 'accepted' and coalesce(f.responded_at, f.created_at) >= t_ios and (f.requester = p.id or f.addressee = p.id)
        where p.created_at >= t_ios or exists (select 1 from _akt a where a.user_id = p.id) group by p.id) z)
    ),

    'znacajke', jsonb_build_object(
      'runde', (select count(*) from checkins where cancelled_at is null and checked_in_at >= t_od),
      'druga_fotka', (select case when count(distinct user_id) >= 3 then count(*) end from checkins where cancelled_at is null and druga_url is not null and checked_in_at >= t_od),
      'sad_ili_nikad', (select case when count(distinct user_id) >= 3 then count(*) end from checkins where cancelled_at is null and sad_ili_nikad and checked_in_at >= t_od),
      'javne', (select case when count(distinct user_id) >= 3 then count(*) end from checkins where cancelled_at is null and javna and checked_in_at >= t_od),
      'video', (select case when count(distinct user_id) >= 3 then count(*) end from checkins where cancelled_at is null and video_url is not null and checked_in_at >= t_od),
      'u_kaficu', (select case when count(distinct user_id) >= 3 then count(*) end from checkins where cancelled_at is null and kafic_id is not null and checked_in_at >= t_od),
      'sazivi', (select case when count(distinct created_by) >= 3 then count(*) end from sazivi where created_at >= t_od),
      'odazivi', (select case when count(distinct user_id) >= 3 then count(*) end from saziv_odazivi where responded_at >= t_od),
      'laktovi', (select case when count(distinct sender_id) >= 3 then count(*) end from lakat_signali where created_at >= t_od),
      'pokazi', (select case when count(distinct requester_id) >= 3 then count(*) end from pokazi_zahtjevi where created_at >= t_od),
      'krigle', (select case when count(distinct user_id) >= 3 then count(*) end from krigla_nalazi where nadjena_at >= t_od)
    ),

    'zdravlje', jsonb_build_object(
      'push_greske', (select count(*) from token_promasaji where at >= t_od),
      'push_greske_prije', (select count(*) from token_promasaji where at >= t_pod and at < t_od),
      'apple_opozivi_cekaju', (select count(*) from apple_opozivi),
      'ios_uredaji', (select count(*) from apns_tokens),
      'web_push', (select count(*) from push_subscriptions)
    ),

    'moderacija', jsonb_build_object(
      'prijave', (select count(*) from prijave where created_at >= t_od),
      'cekaju', (select count(*) from prijave where rijeseno_at is null),
      'blokade', (select count(*) from blokade where created_at >= t_od)
    ),

    'bodovi', jsonb_build_object(
      'zaradeno', (select coalesce(sum(iznos), 0) from bod_transakcije where iznos > 0 and created_at >= t_od),
      'potroseno', (select coalesce(-sum(iznos), 0) from bod_transakcije where iznos < 0 and created_at >= t_od),
      'kupnje', (select coalesce(jsonb_agg(jsonb_build_object('artikl', a.naziv, 'broj', b.c) order by b.c desc nulls last), '[]'::jsonb) from (
        select artikl, case when count(distinct user_id) < 3 then null else count(*) end c from bod_transakcije where artikl is not null and created_at >= t_od group by artikl) b join ducan_artikli a on a.kljuc = b.artikl),
      'zadaci', (select count(*) from zadaci_pokupljeni where created_at >= t_od)
    )
  ) into v_out;
  return v_out;
end;
$$;

revoke all on function public.admin_pregled(int) from public, anon, authenticated;
grant execute on function public.admin_pregled(int) to service_role;

create or replace function public.admin_dan(p_dan date)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  with t as (select (p_dan::timestamp at time zone 'Europe/Zagreb') od, ((p_dan + 1)::timestamp at time zone 'Europe/Zagreb') do_)
  select jsonb_build_object(
    'dan', p_dan,
    'runde', (select count(*) from checkins, t where cancelled_at is null and checked_in_at >= t.od and checked_in_at < t.do_),
    'partije', (select count(*) from igra_partije, t where pocetak >= t.od and pocetak < t.do_),
    'novi', (select count(*) from profiles, t where created_at >= t.od and created_at < t.do_),
    'reakcije', (select count(*) from reactions, t where created_at >= t.od and created_at < t.do_),
    'komentari', (select count(*) from comments, t where created_at >= t.od and created_at < t.do_),
    'pajdastva', (select count(*) from friendships, t where status = 'accepted' and coalesce(responded_at, created_at) >= t.od and coalesce(responded_at, created_at) < t.do_),
    'sati', (select coalesce(jsonb_agg(jsonb_build_object('h', h, 'n', n) order by h), '[]'::jsonb) from (
       select extract(hour from x at time zone 'Europe/Zagreb')::int h, case when count(distinct u) < 3 then null else count(*) end n from (
         select checked_in_at x, user_id u from checkins, t where cancelled_at is null and checked_in_at >= t.od and checked_in_at < t.do_
         union all select pocetak, user_id from igra_partije, t where pocetak >= t.od and pocetak < t.do_) q group by 1) s),
    'igre', (select coalesce(jsonb_agg(jsonb_build_object('igra', igra, 'partije', n) order by n desc nulls last), '[]'::jsonb) from (
       select igra, case when count(distinct user_id) < 3 then null else count(*) end n from igra_partije, t where pocetak >= t.od and pocetak < t.do_ group by 1) g),
    'push', (select coalesce(jsonb_agg(jsonb_build_object('kljuc', kljuc, 'broj', broj)), '[]'::jsonb) from puls_brojac where dan = p_dan)
  );
$$;
revoke all on function public.admin_dan(date) from public, anon, authenticated;
grant execute on function public.admin_dan(date) to service_role;
