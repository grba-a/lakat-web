import { AppStoreBadge } from "./app-store-badge";
import { Peek } from "./peek";
import { Faq, Footer, Privacy, WaitlistSection } from "./sections";
import { PwaSaved } from "./pwa-saved";
import { LaunchTakeover } from "./launch-takeover";
import { PrvoZvono } from "./prvo-zvono";
import { Jos12 } from "./jos-12";
import { Docek } from "./docek";
import { Reveal } from "./reveal";
import { APP_STORE, LAKAT_12, docekDolazi, isLive, isPreorder, nowMs, prvoZvonoDolazi } from "@/lib/launch";

// Novi web, smjer A „Runda" (Petar 29. 11., artifact HcApAytkzRWt6885hJUEVf, po uzoru na Locket):
// jedno pitanje, jedan gumb, proizvod u pokretu. Krigla izviruje sa strane dok skrolaš.
// Hero je samo CSS (pravilo: GSAP na naslovu košta 5 s LCP-a na mobitelu).

const SLIKE = [
  ["lakat-1", "Sad ili nikad. Zazvoni svima odjednom."],
  ["lakat-3", "Tko je vani? Pajdaši na karti."],
  ["lakat-6", "Zovi narod. Pajdaši kažu Stižem."],
  ["lakat-2", "Nazdravi. Krigla umjesto lajka."],
  ["lakat-4", "Osam igara. Igra dana."],
  ["lakat-5", "Prvak igre. Rekord vidi cijeli LAKAT."],
  ["lakat-7", "Krigla te zeza."],
];

const PAJDASI = ["mase", "psst", "puna", "sok"];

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
    <div className="bez-lova">
      <style>{`.bez-lova [data-lov] { display: none }`}</style>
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
            @media (prefers-reduced-motion: reduce) { .runda-hero .k, .runda-hero .ulaz > *, .runda-hero .pajdas { animation: none; } }
          `}</style>
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[56px] -z-10 h-[340px] w-[340px] -translate-x-1/2 rounded-full bg-accent/20 blur-[80px] md:top-[80px] md:h-[520px] md:w-[520px]" />

          <header className="mx-auto flex max-w-5xl items-center justify-between px-5 pt-[max(14px,env(safe-area-inset-top))]">
            <span className="font-display text-[22px] leading-none">
              LAKAT<span className="text-accent">.</span>
            </span>
            <a href="/press" className="grid min-h-11 place-items-center px-2 text-[14px] text-muted underline-offset-4 hover:text-fg hover:underline">
              Press
            </a>
          </header>

          <div className="mx-auto grid max-w-5xl justify-items-center gap-6 px-5 pb-16 pt-4 text-center md:pt-10">
            <img
              src="/img/krigla/mase.webp"
              alt="Krigla, LAKTOVA maskota, maše"
              width={453}
              height={480}
              fetchPriority="high"
              className="k h-auto w-[min(62vw,260px)] drop-shadow-[0_24px_48px_rgb(74_222_128/0.28)] md:w-[300px]"
            />
            <div className="ulaz grid justify-items-center gap-4">
              <h1 id="runda-naslov" className="font-display text-[clamp(64px,19vw,128px)] leading-[0.88] uppercase">
                <span className="sr-only">LAKAT je aplikacija za druženje s ekipom. </span>
                Tko je vani<span className="text-accent">?</span>
              </h1>
              <p className="max-w-[28ch] text-[18px] leading-snug text-soft text-pretty md:text-[20px]">Pajdaši na karti. Uživo, ne jučer.</p>
              <div className="grid justify-items-center gap-2 pt-2">
                <Badge ct="web-hero" live={live} preorder={preorder} />
                <span className="text-[13px] text-muted">{preorder ? "iPhone · stiže 1. 12. u 9 ujutro" : "iPhone · besplatno"}</span>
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
          </div>
        </section>

        {/* Kako izgleda: odobrene App Store slike, vodoravno. */}
        <section aria-labelledby="izgled-naslov" className="relative mx-auto max-w-5xl py-16 md:py-24">
          <Peek src="/img/krigla/sm/psst.webp" strana="desno" className="top-[52px] md:top-[80px]" />
          <h2 id="izgled-naslov" className="px-5 font-display text-[clamp(44px,12vw,84px)] leading-[0.92] uppercase">
            Sad ili nikad<span className="text-accent">.</span>
          </h2>
          <p className="mt-3 max-w-[34ch] px-5 text-[17px] leading-snug text-soft text-pretty">Zazvoni svima odjednom. Dvije minute.</p>
          <ul tabIndex={0} className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-scrollbar]:hidden" aria-label="Ekrani aplikacije, pomakni vodoravno">
            {SLIKE.map(([s, alt]) => (
              <li key={s} className="w-[min(72vw,300px)] shrink-0 snap-start">
                <img
                  src={`/img/appstore/${s}-400.webp`}
                  srcSet={`/img/appstore/${s}-400.webp 400w, /img/appstore/${s}-800.webp 800w, /img/appstore/${s}.webp 1320w`}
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

        {/* 1.2 (Petar 2. 12.): novosti iz odobrenog „Što je novo“, tek kad je 1.2 pušten. */}
        {LAKAT_12 && <Jos12 />}

        <div className="relative">
          <Peek src="/img/krigla/sm/sok.webp" strana="desno" className="top-[64px] md:top-[100px]" />
          <WaitlistSection live={live && Boolean(APP_STORE)} />
        </div>

        <Privacy live={live} />
        <Faq live={live} />

        <section aria-labelledby="kraj-naslov" className="mx-auto grid max-w-5xl justify-items-center gap-5 px-5 pb-24 pt-16 text-center">
          <h2 id="kraj-naslov" className="font-display text-[clamp(48px,14vw,96px)] leading-[0.9] uppercase">
            Ekipa je vani<span className="text-accent">.</span> Ti<span className="text-accent">?</span>
          </h2>
          <Badge ct="web-kraj" live={live} preorder={preorder} />
        </section>
      </main>
      <Footer />
      <LaunchTakeover />
      <PwaSaved live={live} />
      <Reveal />
    </div>
  );
}
