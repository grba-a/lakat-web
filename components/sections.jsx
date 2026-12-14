import { faqZa } from "@/lib/faq";
import { LAKAT_11, isPreorder } from "@/lib/launch";
import { KRIGLA_KORACI } from "@/lib/krigla-slike";
import { MREZE } from "@/lib/opis";
import { KriglaSays, Punct } from "./brand";
import { FaqChat } from "./faq-chat";
import { Game } from "./game";
import { HuntKrigla } from "./hunt";
import { SecretKrigla } from "./secret-krigla";
import { MrezaIkona } from "./mreze";
import { KriglaListe } from "./napunite-kriglu";
import { AppStoreBadge } from "./app-store-badge";
import { StoryButton } from "./story-button";
import { Istina, PrivacyWords } from "./privacy-words";
import { PromoVideo } from "./promo-video";
import { CatchPoint } from "./sticky-cta";
import { Waitlist } from "./waitlist";

// Sekcije početne, nova struktura (Petar, 15. 10., j-nova-struktura): devet sekcija, svaka ima jedan posao.
// Raspored je mobile first: jedan stupac, na desktopu tekst i slika jedno do drugog.

const PRO = process.env.NEXT_PUBLIC_LISTA_PRO === "1";

function H2({ children, className = "", id, ...rest }) {
  return (
    <h2 id={id} {...rest} className={`font-display text-[clamp(40px,11vw,52px)] leading-[0.95] uppercase text-balance md:text-[clamp(56px,5.6vw,84px)] ${className}`}>
      <Punct>{children}</Punct>
    </h2>
  );
}

// 2. Laktarenje u tri koraka (j-tri-koraka): kako LAKAT radi, prije ture. Uz svaki korak jedna Krigla (Petar, druge B).
const KORACI = [
  ["Dodaš ekipu.", "Samo ljude koje prihvatiš."],
  ["Vani si? Objaviš rundu.", "Kava se isto računa."],
  ["Ekipa vidi gdje si i dođe.", "Ili te barem zeza da si doma."],
];

// 1.1 (Petar 5. 11., kartica „koraci“): koraci 2 i 3 govore jezikom 1.1, uz Codexove Krigle iz ulaza.
// Korak 3 ima drugu sliku nego u kartici (Petar: „ali druga slika za 3“, pa 5. 11. navečer „ne sviđa mi se treća
// slika“): Krigla drži mobitel, a na ekranu je poruka pajdaša „Stižem za 20 minuta“ (lakat-hero/out/02-mobitel).
const KORACI_11 = [
  ["Dodaš ekipu.", "Samo ljude koje prihvatiš.", "1-ekipa", "Krigla s mobitelom zove ekipu"],
  ["Vani si? Upališ „Vani sam“.", "Kava se isto računa.", "2-vani", "Krigla raširenih ruku pod reflektorom"],
  ["Ekipa javi „Stižem za 20“.", "Ili te barem zeza da si doma.", "3-stizem", "Krigla žuri noćnom ulicom prema kafiću s mobitelom u ruci: stiže za 20"],
];

function Koraci11() {
  return (
    <ol className="grid gap-5 md:grid-cols-3 md:gap-8">
      {KORACI_11.map(([a, b, slika, alt], i) => (
        <li key={a} data-reveal style={{ "--rv-d": `${i * 110}ms` }} className="grid grid-cols-[96px_1fr] items-center gap-4 md:grid-cols-1 md:items-start">
          <img
            src={`/img/koraci11/${slika}-240.webp`}
            srcSet={`/img/koraci11/${slika}-240.webp 240w, /img/koraci11/${slika}-480.webp 480w`}
            sizes="(min-width: 768px) 220px, 96px"
            alt={alt}
            width={480}
            height={600}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-[96px] rounded-2xl border border-line object-cover transition-transform duration-300 ease-out hover:-rotate-2 md:w-[220px]"
          />
          <p className="grid gap-1">
            <span className="font-display text-[26px] leading-none text-accent">{i + 1}</span>
            <span className="text-[18px] leading-snug font-semibold text-fg text-pretty md:text-[20px]">{a}</span>
            <span className="text-[16px] leading-snug text-soft text-pretty">{b}</span>
          </p>
        </li>
      ))}
    </ol>
  );
}

export function TriKoraka({ live = false }) {
  const preorder = !live && isPreorder();
  return (
    <section id="kako-radi" aria-labelledby="koraci-naslov" className="relative scroll-mt-4 mx-auto grid max-w-6xl gap-10 px-5 pt-16 pb-20 md:pt-24">
      <HuntKrigla id="tajna" size={20} className="top-4 right-3" />
      {/* Tri Krigle za šankom (Petar 20. 10., runda 2 „sank“: Codexova slika, svaka drži nešto drugo, kava se isto računa).
          Rubovi slike već blijede u #09090b, pa nema okvira. Stupnjevi pokrivaju širinu × 2x (zamka srcset). */}
      <img
        src="/img/sank/krigle-720.webp"
        srcSet="/img/sank/krigle-720.webp 720w, /img/sank/krigle-880.webp 880w, /img/sank/krigle-1100.webp 1100w, /img/sank/krigle-1586.webp 1586w"
        sizes="(min-width: 1152px) 1104px, calc(100vw - 40px)"
        alt="Tri Krigle za šankom: jedna s espressom, jedna s limunadom, jedna s malim pivom."
        width={1586}
        height={992}
        loading="lazy"
        decoding="async"
        className="-mb-6 w-full md:-mb-10"
      />
      <div className="grid gap-4">
        <H2 id="koraci-naslov">Laktarenje u tri koraka.</H2>
        {/* Rečenica koja je bila nad heroom (Petar 16. 10.): ovdje je tiši uvod, a H1 u heroju ju i dalje nosi za tražilice. */}
        <p className="max-w-[38ch] text-[17px] leading-snug text-soft text-pretty md:text-[20px]">
          LAKAT je aplikacija za druženje s ekipom, a cijela znanost stane u tri koraka.
        </p>
      </div>
      {LAKAT_11 ? (
        <Koraci11 />
      ) : (
      <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
        {KORACI.map(([a, b], i) => (
          <li key={a} className="grid grid-cols-[88px_1fr] items-center gap-4 md:grid-cols-1 md:items-start">
            <img src={KRIGLA_KORACI[i]} data-ozivi={["nagib", "skok", "slavi"][i]} alt="" width={200} height={200} loading="lazy" className="size-[88px] object-contain md:size-[120px]" />
            <p className="grid gap-1">
              <span className="font-display text-[26px] leading-none text-accent">{i + 1}</span>
              <span className="text-[18px] leading-snug font-semibold text-fg text-pretty md:text-[20px]">{a}</span>
              <span className="text-[16px] leading-snug text-soft text-pretty">{b}</span>
            </p>
          </li>
        ))}
      </ol>
      )}
      <div className="grid gap-3 md:flex md:items-center md:justify-between">
        {/* j-dokaz-bez-brojki: jedino istinito, bez ijednog broja. U prednarudžbi zadnji redak zove na App Store (kartica „koraci“). */}
        {preorder ? (
          <p className="text-[15px] font-semibold text-accent">Prednaruči sad, 1. 12. se sam skine.</p>
        ) : (
          <p className="text-[14px] text-muted">LAKAT je već živio na webu, sad seli na iPhone.</p>
        )}
      </div>
    </section>
  );
}

// 4. Privatnost: „Vide te samo pajdaši.“ riječ po riječ (Petar w29, c-privatnost-pajdasi).
// Vizual sekcije je Krigla koja se puni s listom (Petar 16. 10.), s pravim brojem s poslužitelja.
// Ispod privatnosti podsjetnik za one koji su obrazac preskočili (a2): isti list kao donji gumb.
// 1.1 (kartica „privatnost“): lokacija uživo samo dok je upaljen „Vani sam“ i prekidač „Sakrij da sam vani“
// (tekst iz appa: Core/Vani.swift, KorisnikSheet.swift), s Kriglom kao duhom.
function Privatnost11() {
  return (
    <>
      <Istina oznaka="Vani sam" d={180}>
        Lokacija ide uživo samo dok je upaljen „Vani sam“. Kažeš „Doma sam“, ili dođe 4 ujutro, i gasi se.
      </Istina>
      <li data-reveal style={{ "--rv-d": "270ms" }} className="grid grid-cols-[48px_1fr] items-center gap-3 rounded-2xl border border-line bg-surface/80 p-4 md:p-5">
        <img
          src="/img/krigla/duh-96.webp"
          srcSet="/img/krigla/duh-96.webp 96w, /img/krigla/duh-192.webp 192w"
          sizes="48px"
          alt=""
          width={96}
          height={96}
          loading="lazy"
          className="sakrij-duh size-12 object-contain"
        />
        <div className="grid gap-1">
          <span className="flex items-center justify-between gap-3 text-[15px] font-semibold text-fg">
            Sakrij da sam vani
            <span className="sakrij-sw" aria-hidden="true" />
          </span>
          <span className="text-[13px] leading-snug text-muted text-pretty">Taj pajdaš ne vidi tvoj „Vani sam“, pozive ni današnje runde.</span>
        </div>
      </li>
    </>
  );
}

export function Privacy({ live = false }) {
  const preorder = !live && isPreorder();
  return (
    <>
      <PrivacyWords dodatak={LAKAT_11 ? <Privatnost11 /> : null}>
        {!live && <KriglaListe />}
      </PrivacyWords>
      {!live && (
        <div className="mx-auto grid max-w-6xl justify-items-center px-5 pb-16 md:justify-items-start">
          <CatchPoint gdje="privatnost" text={preorder ? "Još nisi prednaručio? 1. 12. se sam skine." : "Još nisi zauzeo @ime? Traje deset sekundi."} />
        </div>
      )}
    </>
  );
}

// 5. Rezerviraj @ime (j-lista-ranije, c-rezervacija-imena): obrazac je peta sekcija.
// id="lista" skriva donji gumb kad je obrazac na ekranu. Nakon lansiranja ostaje za Android (w20).
// Prednarudžba (kartica „lista“): lista postaje Androidova, a iPhone ljude ispod obrasca šalje na App Store.
export function WaitlistSection({ live = false }) {
  const preorder = !live && isPreorder();
  const android = live || preorder;
  const naslov = android ? (
    <div className="grid gap-3">
      <H2 data-perch="mobitel" data-at="top">Imaš Android?</H2>
      <p className="max-w-[36ch] text-[17px] leading-snug text-soft text-pretty md:text-[19px]">Android stiže kasnije. Ostavi mail i javim ti kad stigne.</p>
    </div>
  ) : (
    <div className="grid gap-3">
      <H2>{PRO ? "Rezerviraj svoje @ime." : "Javi mi prvi."}</H2>
      <p className="max-w-[36ch] text-[17px] leading-snug text-soft text-pretty md:text-[19px]">
        {PRO ? "Jedno ime, jedan vlasnik. Tko ga prvi upiše, njegovo je." : "Potvrda sad, a 1. 12. u 9 ujutro jedan mail s linkom. Ništa više."}
      </p>
    </div>
  );
  return (
    <section id="lista" className="okvir scroll-mt-6 py-20 md:py-28">
      {/* Prednarudžba na desktopu (Petar 5. 11.): dva stupca, Android obrazac lijevo, iPhone i App Store desno.
          Mobitel ostaje jedan stupac: obrazac, pa ispod crte iPhone. */}
      <div className={`mx-auto max-w-md md:max-w-none ${preorder ? "grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center md:gap-16" : ""}`}>
        <Waitlist android={android} velik naslov={naslov} />
        {preorder && (
          <aside
            data-reveal
            aria-label="Prednarudžba za iPhone"
            className="relative grid gap-4 border-t border-line pt-6 md:isolate md:gap-5 md:overflow-hidden md:rounded-[28px] md:border md:bg-[radial-gradient(120%_90%_at_100%_0%,#123222_0%,#131316_55%)] md:p-10"
          >
            <img
              src="/img/press/krigla-ulaznica-320.webp"
              alt=""
              width={320}
              height={320}
              loading="lazy"
              decoding="async"
              className="hidden md:block md:size-[180px] md:justify-self-end md:object-contain lg:size-[220px]"
            />
            <span className="hidden font-mono text-[12px] tracking-[0.16em] text-accent uppercase md:block">iPhone · prednarudžba</span>
            <p className="grid gap-1 md:gap-3">
              <b className="text-[17px] font-semibold text-fg md:font-display md:text-[clamp(40px,4.4vw,60px)] md:leading-[0.95] md:font-normal md:uppercase">
                Na iPhoneu si<span className="md:text-accent">?</span>
              </b>
              <span className="text-[15px] text-soft md:text-[19px]">Prednaruči, 1. 12. se sam skine.</span>
            </p>
            <AppStoreBadge ct="web-lista" height={48} className="justify-self-start" />
          </aside>
        )}
      </div>
    </section>
  );
}

// 6. Film (A): u mobitelu. Druga prilika za neodlučne.
export function Film({ live = false }) {
  const preorder = !live && isPreorder();
  const text = live ? "Svidjelo ti se? Sad je na App Storeu." : preorder ? "Svidjelo ti se? Prednaruči." : "Svidjelo ti se? Budi prvi za šankom.";
  return (
    <section className="relative mx-auto grid max-w-6xl justify-items-center gap-8 px-5 py-20 text-center md:grid-cols-2 md:items-center md:py-24 md:text-left">
      <HuntKrigla id="podne" size={20} className="top-4 left-3" />
      <div className="grid justify-items-center gap-4 md:order-2 md:justify-items-start" data-krigla="Ja sam glavni u filmu.">
        <H2>Pogledaj prije svih.</H2>
        <div className="hidden md:block">
          <CatchPoint gdje="film" live={live} text={text} />
        </div>
      </div>
      <PromoVideo />
      <div className="md:hidden">
        <CatchPoint gdje="film" live={live} text={text} />
      </div>
    </section>
  );
}

// 7. Igra (A): u mobitelu, bez imena igre. Zabava ostaje gdje je (j-igra-nagrada NE), s rekordom i ljestvicom.
export function PlayGame({ challenge = null, live = false }) {
  const preorder = !live && isPreorder();
  const text = live ? "Ostale igre su u appu." : preorder ? "Ovo je samo primjer. Ostale igre stižu 1. 12." : "Ovo je samo primjer. Ostalo stiže 1. 12.";
  return (
    <section id="igra" data-krigla="Ajde, pobijedi me." className="mx-auto grid max-w-6xl justify-items-center gap-8 px-5 py-20 text-center md:grid-cols-2 md:items-center md:py-24 md:text-left">
      <div className="grid justify-items-center gap-4 md:justify-items-start">
        <H2>{challenge !== null ? `Pajdaš ima ${challenge}. Možeš li bolje?` : "Primjer onoga što dolazi."}</H2>
        <p className="max-w-[36ch] text-[15px] text-soft text-pretty md:text-[17px]">
          Igre u LAKTU nemaju kraja, samo rekord. Ovo je jedna od njih, ista staza za sve danas. Tap je skok, dulji tap viši skok.
        </p>
        <div className="hidden md:block">
          <CatchPoint live={live} text={live ? "Ostale igre su u appu." : "Ovo je samo primjer. Ostalo stiže 1. 12."} />
        </div>
      </div>
      <Game challenge={challenge} />
      <div className="md:hidden">
        <CatchPoint live={live} text={live ? "Ostale igre su u appu." : "Ovo je samo primjer. Ostalo stiže 1. 12."} />
      </div>
    </section>
  );
}

// 8. FAQ (B): chat, odgovori su u HTML-u (faq-u-html).
export function Faq({ live }) {
  return (
    <section id="faq" data-krigla="Pitaj što god hoćeš." aria-labelledby="faq-naslov" className="okvir relative scroll-mt-4 grid gap-6 py-20 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-start md:gap-16 md:py-28">
      <HuntKrigla id="faq" size={22} className="right-1 bottom-6" />
      <H2 id="faq-naslov" data-perch="slijeze" data-at="top">Pitaš se?</H2>
      <FaqChat items={faqZa(live)} />
    </section>
  );
}

// 9a. Mreže (D): Krigla zove, Instagram istaknut, TikTok i Facebook uz njega (mreze, entitet-mreze).
// Prednarudžba (kartica „mreže“): Krigla više ne pita za mail, nego nakon prednarudžbe zove na Instagram.
export function Mreze({ live }) {
  const [ig, ...ostale] = MREZE;
  const preorder = !live && isPreorder();
  return (
    <section data-krigla="Prati me, tamo sam svaki dan." aria-label="Prati LAKAT" className="mx-auto grid max-w-6xl justify-items-start gap-6 px-5 py-16">
      <KriglaSays size={64} ozivi="mahni">{live ? "Sve novo prvo ide na mreže. Prati." : preorder ? "Prednaručio si? Sad me zaprati. Tamo prvo javim za Prvo zvono." : "Ne daš mail? Dobro. Onda me barem zaprati."}</KriglaSays>
      <div className="flex flex-wrap items-center gap-3">
        {/* Istaknuti gumb u Instagramovim bojama (Petar, 2026-10-05). */}
        <a
          href={ig.href}
          target="_blank"
          rel="noopener"
          className="ig-btn inline-flex min-h-[56px] items-center gap-3 rounded-full px-7 text-[17px] font-bold text-white active:scale-[0.97]"
        >
          <MrezaIkona id="instagram" />
          Zaprati {ig.rucka}
        </a>
        {ostale.map((m) => (
          <a
            key={m.id}
            href={m.href}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-line bg-surface px-5 text-[15px] font-semibold text-fg transition-colors hover:border-[#3f3f46]"
          >
            <MrezaIkona id={m.id} size={18} />
            {m.ime}
          </a>
        ))}
      </div>
      {!live && <StoryButton />}
    </section>
  );
}

const FOOTER_STUPCI = [
  ["LAKAT", [["/sto-je-lakat", "Što je LAKAT"], ["/press", "Press"]]],
  ["Pravno", [["/privatnost", "Privatnost"], ["/uvjeti", "Uvjeti"], ["/obrisi-racun", "Obriši račun"], ["/sigurnost-djece", "Sigurnost djece"]]],
];

// 9b. Footer (C): Krigla maše i čuva tajnu (isto-dvaput: Tajna je sad ovdje). Bez potpisa (Petar d5).
export function Footer({ krevet = false }) {
  return (
    <footer className="relative border-t border-line px-5 pt-14 pb-36 text-center">
      <HuntKrigla id="footer" size={20} className="top-4 right-4" />
      <div className="mx-auto grid max-w-6xl justify-items-center gap-4">
        {/* Na početnoj (Petar 7. 12.): umjesto Krigle s tajnom tu skoči Krigla koja putuje i legne (krigla-putuje.jsx). */}
        {krevet ? <div data-perch="spava" data-at="bed" data-scale="1.6" aria-hidden="true" className="h-[clamp(130px,36vw,180px)] w-full" /> : <SecretKrigla />}
        <div className="mt-8 grid w-full max-w-sm gap-3">
          <p className="text-[14px] font-semibold text-soft">Prati LAKAT</p>
          <div className="flex justify-center gap-3">
            {MREZE.map((m) => (
              <a
                key={m.id}
                href={m.href}
                target="_blank"
                rel="noopener"
                aria-label={`LAKAT na ${m.na}`}
                className="grid size-12 place-items-center rounded-full border border-line bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
              >
                <MrezaIkona id={m.id} />
              </a>
            ))}
          </div>
          <a
            href="mailto:support@laktarenje.com"
            className="mt-2 flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-line bg-surface text-[15px] font-semibold text-fg transition-colors hover:border-[#3f3f46]"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="3" />
              <path d="m4 7 8 6 8-6" />
            </svg>
            support@laktarenje.com
          </a>
        </div>
        {/* Dva stupca (pregled WEB-05/08, Petar 14. 12. „lijepo i smisleno posloženo“): lijevo LAKAT (što je, press),
            desno sve pravno, uključujući brisanje računa i sigurnost djece. Svaki link je visok 44 px. */}
        <div className="mt-4 grid w-full max-w-sm grid-cols-2 gap-x-6 border-t border-line pt-6 text-left text-[14px] text-muted">
          {FOOTER_STUPCI.map(([naslov, linkovi]) => (
            <nav key={naslov} aria-label={naslov === "LAKAT" ? "O LAKTU" : naslov} className="grid content-start">
              <p className="pb-1 font-display text-[18px] leading-none uppercase text-fg">
                {naslov}
                <span className="text-accent">.</span>
              </p>
              {linkovi.map(([href, ime]) => (
                <a key={href} className="inline-flex min-h-11 items-center transition-colors hover:text-fg" href={href}>
                  {ime}
                </a>
              ))}
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
