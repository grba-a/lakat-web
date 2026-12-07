import { APP_STORE, isLive } from "@/lib/launch";
import { AppStoreBadge } from "./app-store-badge";
import { Punct } from "./brand";

// Doček s Kriglom (Petar 2. 12.: „staviti nakon Prvog zvona“). Mijenja traku Prvog zvona na početnoj od 5. 12. do kraja
// eventa (runda.jsx, docekDolazi). Tekst je doslovno iz odobrenog In-App Eventa (lakat-event-docek/asc-event.py),
// slika je Petrova odabrana kartica A (out/A-zagrljaj.png), bez ičega dodanog.
export function Docek() {
  const live = isLive();
  return (
    <section id="docek" aria-labelledby="docek-naslov" data-krigla="U ponoć zvoni svima. Imaš 2 minute." className="okvir grid scroll-mt-4 gap-8 py-16 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-16 md:py-28">
      <img
        src="/img/docek/docek-800.webp"
        srcSet="/img/docek/docek-480.webp 480w, /img/docek/docek-800.webp 800w, /img/docek/docek-1280.webp 1280w"
        sizes="(min-width: 1024px) 540px, (min-width: 768px) 55vw, calc(100vw - 40px)"
        alt="Krigla i dva pajdaša zagrljeni na rivi, iznad njih vatromet"
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-[22px] border border-line"
      />
      <div className="grid justify-items-start gap-4">
        <span data-reveal className="font-mono text-[12px] tracking-[0.16em] text-accent uppercase">31. 12., u ponoć</span>
        <h2 id="docek-naslov" data-perch="djed" data-at="top" data-reveal style={{ "--rv-d": "80ms" }} className="font-display text-[clamp(48px,13vw,68px)] leading-[0.92] text-balance uppercase md:text-[clamp(60px,6vw,96px)]">
          <Punct>Doček s Kriglom.</Punct>
        </h2>
        <p data-reveal style={{ "--rv-d": "160ms" }} className="max-w-[34ch] text-[17px] leading-snug text-soft text-pretty md:text-[19px]">
          Točno u ponoć Krigla zvoni svima. Imaš 2 minute da pokažeš gdje dočekuješ i s kim. Prva runda 2027.
        </p>
        {live && APP_STORE && (
          <div data-reveal style={{ "--rv-d": "240ms" }} className="grid justify-items-start gap-3 pt-2">
            <p className="text-[15px] font-semibold text-fg">Skini LAKAT da ga ne propustiš.</p>
            <AppStoreBadge ct="web-docek" height={48} label="Skini LAKAT na App Storeu" />
          </div>
        )}
      </div>
    </section>
  );
}
