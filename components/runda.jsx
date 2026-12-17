import { AppStoreBadge } from "./app-store-badge";
import { GooglePlayUskoro } from "./google-play-uskoro";
import { AndroidRedak, ZapratiKriglu } from "./android";
import { KriglaPutuje } from "./krigla-putuje";
import { ZaglavljeWeb } from "./stranica";
import { Faq, Footer, Privacy, WaitlistSection } from "./sections";
import { PwaSaved } from "./pwa-saved";
import { LaunchTakeover } from "./launch-takeover";
import { PrvoZvono } from "./prvo-zvono";
import { Jos12 } from "./jos-12";
import { Jos13 } from "./jos-13";
import { Docek } from "./docek";
import { Reveal } from "./reveal";
import { Punct } from "./brand";
import { APP_STORE, LAKAT_12, LAKAT_13, docekDolazi, isLive, isPreorder, nowMs, prvoZvonoDolazi } from "@/lib/launch";

// Novi web, smjer A „Runda" (Petar 29. 11., artifact HcApAytkzRWt6885hJUEVf, po uzoru na Locket):
// jedno pitanje, jedan gumb, proizvod u pokretu. Krigla izviruje sa strane dok skrolaš.
// Hero je samo CSS (pravilo: GSAP na naslovu košta 5 s LCP-a na mobitelu).

// Slike s App Storea 1.3 (15. 12., ~/Desktop/nove-slike-asc/gotovo), istim redom kao u trgovini.
const SLIKE = [
  ["lakat-1", "Sad ili nikad. Zazvoni svima odjednom."],
  ["lakat-2", "Tko je vani? Pajdaši na karti."],
  ["lakat-3", "Pikado. Baci strelice, izazovi pajdaša."],
  ["lakat-4", "Na rekord. Osam igara, igra dana."],
  ["lakat-5", "Nazdravi. Krigla umjesto lajka."],
  ["lakat-6", "Rekorderi. Najbolji u svakoj igri."],
  ["lakat-7", "Obuci Kriglu. Plaćaš aurom, ne novcem."],
];

const PAJDASI = ["mase", "psst", "puna", "sok"];

// Event u heroju (Petar 7. 12.): trenutni event kao kartica s „Vidi više“, klik vodi na sekciju eventa.
// Tekst i slika su iz same sekcije eventa (docek.jsx, prvo-zvono.jsx), ništa novo.
function eventSad(sad) {
  if (docekDolazi(sad))
    return {
      href: "#docek",
      kada: "31. 12., u ponoć",
      naslov: "Doček s Kriglom.",
      // Krigla kao Djed Mraz (Petar 8. 12.), vatromet ostaje samo u sekciji Doček.
      img: "/img/docek/djed-karta.webp",
      srcSet: null,
      w: 400,
      h: 400,
      lik: true,
    };
  if (prvoZvonoDolazi(sad))
    return { href: "#prvo-zvono", kada: "Petak, 4. 12.", naslov: "Prvo zvono.", img: "/img/zvono/krigla-zvono-640.webp", srcSet: "/img/zvono/krigla-zvono-400.webp 400w, /img/zvono/krigla-zvono-640.webp 640w", w: 640, h: 640, pos: "50% 30%" };
  return null;
}

// Kartica kao ulaznica: slika eventa gore, ispod datum + naslov i okrugla zelena strelica. Tekst nikad preko slike.
function HeroEvent({ ev }) {
  if (!ev) return null;
  return (
    <a
      href={ev.href}
      data-uzivo
      aria-label={`${ev.naslov} Vidi više`}
      className="hero-event group mt-2 grid w-full max-w-[400px] overflow-hidden rounded-[28px] border border-accent/30 text-left shadow-[0_24px_60px_-28px_rgb(74_222_128/0.55)] transition-[border-color,transform] duration-300 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-0.5 hover:border-accent/70 active:scale-[0.98]"
    >
      <style>{`
        .hero-event.uzivo .he-sjaj { animation: he-sjaj 3.2s 1.4s cubic-bezier(.4,0,.2,1) infinite; }
        .hero-event.uzivo .he-strelica { animation: he-strelica 1.6s 1.4s ease-in-out infinite; }
        .hero-event.uzivo .he-ping { animation: he-ping 1.8s cubic-bezier(0,0,.2,1) infinite; }
        @keyframes he-ping { 75%, 100% { transform: scale(2.2); opacity: 0; } }
        @keyframes he-sjaj { 0% { transform: translateX(-120%) skewX(-18deg); } 45%, 100% { transform: translateX(260%) skewX(-18deg); } }
        @keyframes he-strelica { 0%, 60%, 100% { transform: translateX(0); } 30% { transform: translateX(4px); } }
        @media (prefers-reduced-motion: reduce) { .hero-event .he-sjaj, .hero-event .he-strelica, .hero-event .he-ping { animation: none !important; } .hero-event .he-sjaj { display: none; } }
      `}</style>
      <span className={`relative block overflow-hidden ${ev.lik ? "bg-[radial-gradient(circle_at_50%_70%,rgb(74_222_128/0.28),transparent_65%)]" : ""}`}>
        <img
          src={ev.img}
          srcSet={ev.srcSet || undefined}
          sizes={ev.srcSet ? "(min-width: 440px) 400px, calc(100vw - 40px)" : undefined}
          alt=""
          width={ev.w}
          height={ev.h}
          loading="lazy"
          decoding="async"
          style={ev.pos ? { objectPosition: ev.pos } : undefined}
          className={`aspect-[16/8] w-full ${ev.lik ? "object-contain pt-3" : "object-cover"} transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]`}
        />
        <span aria-hidden="true" className="he-sjaj pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      </span>
      <span className="flex items-center justify-between gap-4 px-5 pb-5 pt-4">
        <span className="grid gap-1.5">
          <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="he-ping absolute inset-0 rounded-full bg-accent opacity-60" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            {ev.kada}
          </span>
          <span className="font-display text-[30px] leading-[0.92] uppercase">
            <Punct>{ev.naslov}</Punct>
          </span>
          <span className="text-[14px] font-semibold text-soft transition-colors group-hover:text-fg">Vidi više</span>
        </span>
        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-[#052e16] transition-transform duration-200 group-active:scale-90">
          <svg className="he-strelica" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </span>
    </a>
  );
}

function Badge({ ct, live, preorder }) {
  if (!APP_STORE) return null;
  return <AppStoreBadge ct={ct} height={52} label={preorder ? "Prednaruči LAKAT na App Storeu" : "Skini LAKAT na App Storeu"} />;
}

export function Runda() {
  // Jedno vrijeme za cijelu stranicu (Codex h Low): Prvo zvono i Doček se nikad ne vide zajedno na prijelazu.
  const sad = nowMs();
  const live = isLive(sad);
  const preorder = !live && isPreorder(sad);
  return (
    <div className="bez-lova relative overflow-x-clip">
      <style>{`.bez-lova [data-lov] { display: none }`}</style>
      <ZaglavljeWeb />
      <main className="overflow-x-clip">
        <section aria-labelledby="runda-naslov" className="runda-hero relative isolate">
          <style>{`
            .runda-hero .k { animation: rh-k 1.1s cubic-bezier(.16,1,.3,1) both; }
            .runda-hero .ulaz > * { animation: rh-u .8s cubic-bezier(.16,1,.3,1) both; }
            .runda-hero .ulaz > :nth-child(2) { animation-delay: .1s; }
            .runda-hero .ulaz > :nth-child(3) { animation-delay: .2s; }
            .runda-hero .pajdas { animation: rh-p .6s cubic-bezier(.16,1,.3,1) both; }
            @keyframes rh-k { from { transform: translateY(18px) scale(.94); } to { transform: none; } }
            @keyframes rh-u { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
            @keyframes rh-p { from { opacity: 0; transform: translateY(-22px) scale(.8); } to { opacity: 1; transform: none; } }
            .hero-badges > a img { height: 44px !important; width: auto !important; }
            @media (width >= 48rem) { .hero-badges > a img { height: 52px !important; } }
            @media (prefers-reduced-motion: reduce) { .runda-hero .k, .runda-hero .ulaz > *, .runda-hero .pajdas { animation: none; } }
          `}</style>
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[340px] w-[340px] -translate-x-1/2 rounded-full bg-accent/20 blur-[80px] md:top-[22px] md:h-[520px] md:w-[520px]" />


          <div className="mx-auto grid max-w-5xl justify-items-center gap-6 px-5 pb-16 pt-4 text-center md:pt-10">
            <img
              src="/img/krigla/mase.webp"
              alt="Krigla, LAKTOVA maskota, maše"
              width={453}
              height={480}
              fetchPriority="high"
              data-perch="mase"
              data-at="hero"
              className="k h-auto w-[min(62vw,260px)] drop-shadow-[0_24px_48px_rgb(74_222_128/0.28)] md:w-[300px]"
            />
            <div className="ulaz grid justify-items-center gap-4">
              <h1 id="runda-naslov" className="font-display text-[clamp(64px,19vw,128px)] leading-[0.88] uppercase">
                <span className="sr-only">LAKAT je aplikacija za druženje s ekipom. </span>
                Tko je vani<span className="text-accent">?</span>
              </h1>
              <p className="max-w-[28ch] text-[18px] leading-snug text-soft text-pretty md:text-[20px]">Pajdaši na karti. Uživo, a ne jučer.</p>
              <div data-zaglavlje-prag className="grid justify-items-center gap-2 pt-2">
                <div className="hero-badges flex items-center justify-center gap-2.5 md:gap-3">
                  <Badge ct="web-hero" live={live} preorder={preorder} />
                  <GooglePlayUskoro />
                </div>
                <AndroidRedak />
              </div>
            </div>

            {/* Runda: pajdaši „padaju" jedan za drugim, kao na Šanku. Ilustracija, ne brojka. */}
            <div className="mt-2 flex items-center gap-3 rounded-full border border-line bg-surface/80 py-2 pl-2 pr-4" aria-label="Pajdaši stižu u rundu">
              <div className="flex">
                {PAJDASI.map((p, i) => (
                  <img
                    key={p}
                    src={`/img/krigla/sm/${p}.webp`}
                    alt=""
                    width={40}
                    height={40}
                    className="pajdas -ml-2 size-10 rounded-full border-2 border-accent bg-[#12301d] object-cover object-top first:ml-0"
                    style={{ animationDelay: `${0.6 + i * 0.22}s` }}
                  />
                ))}
              </div>
              <span className="flex items-center gap-2 text-[14px] font-semibold text-fg">
                <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                Stižu
              </span>
            </div>

            <HeroEvent ev={eventSad(sad)} />
          </div>
        </section>

        {/* Kako izgleda: odobrene App Store slike, vodoravno. */}
        {/* Desktop (Petar 7. 12.): naslov u okviru, a vrpca slika od ruba do ruba, prva slika poravnata s naslovom. */}
        <section aria-labelledby="izgled-naslov" className="relative py-16 md:py-24">
          <div className="okvir">
          <h2 id="izgled-naslov" data-perch="sat" data-at="top" className="font-display text-[clamp(44px,12vw,84px)] leading-[0.92] uppercase">
            Sad ili nikad<span className="text-accent">.</span>
          </h2>
          <p className="mt-3 max-w-[34ch] text-[17px] leading-snug text-soft text-pretty">Zazvoni svima odjednom. Dvije minute.</p>
          </div>
          <ul tabIndex={0} className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 md:scroll-px-[max(2rem,calc((100%-80rem)/2+2rem))] md:px-[max(2rem,calc((100%-80rem)/2+2rem))] lg:scroll-px-[max(3rem,calc((100%-80rem)/2+3rem))] lg:px-[max(3rem,calc((100%-80rem)/2+3rem))] md:gap-5 outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-scrollbar]:hidden" aria-label="Ekrani aplikacije, pomakni vodoravno">
            {/* Vrpca kreće od druge slike (Petar 8. 12.): prva ponavlja naslov iznad. */}
            {SLIKE.slice(1).map(([s, alt]) => (
              <li key={s} className="w-[min(72vw,300px)] shrink-0 snap-start md:w-[300px] lg:w-[320px]">
                <img
                  src={`/img/appstore/${s}-400.webp`}
                  srcSet={`/img/appstore/${s}-400.webp 400w, /img/appstore/${s}-800.webp 800w, /img/appstore/${s}-960.webp 960w, /img/appstore/${s}.webp 1320w`}
                  sizes="(min-width: 417px) 300px, 72vw"
                  alt={alt}
                  width={400}
                  height={869}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-[22px] border border-line"
                />
              </li>
            ))}
          </ul>
        </section>

        {prvoZvonoDolazi(sad) && <PrvoZvono />}
        {/* Doček (Petar 2. 12.): na mjestu Prvog zvona od 5. 12. do kraja eventa 1. 1. */}
        {docekDolazi(sad) && <Docek />}

        {/* 1.3 (15. 12.) zamjenjuje 1.2 na početnoj; obje su iz odobrenog „Što je novo“. */}
        {LAKAT_13 ? <Jos13 /> : LAKAT_12 && <Jos12 />}

        <WaitlistSection live={live && Boolean(APP_STORE)} />

        <Privacy live={live} />
        <Faq live={live} />

        <section aria-labelledby="kraj-naslov" className="okvir grid justify-items-center gap-5 pb-24 pt-16 text-center md:pb-32 md:pt-24">
          <h2 id="kraj-naslov" className="font-display text-[clamp(48px,14vw,96px)] leading-[0.9] uppercase">
            Ekipa je vani<span className="text-accent">.</span> Ti<span className="text-accent">?</span>
          </h2>
          <div data-perch="pokazuje-lijevo" data-at="beside">
            <Badge ct="web-kraj" live={live} preorder={preorder} />
          </div>
          <ZapratiKriglu />
        </section>
      </main>
      <Footer krevet />
      <KriglaPutuje />
      <LaunchTakeover />
      <PwaSaved live={live} />
      <Reveal />
    </div>
  );
}
