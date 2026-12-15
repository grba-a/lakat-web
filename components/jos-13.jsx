import { jos13Sad } from "@/lib/features";
import { Punct } from "./brand";

// „Novo u 1.3“ (Petar 15. 12.: „jesi li ažurirao sadržaj na webu?“): ista traka kao „Novo u 1.2“, tekst samo iz
// Petrovog odobrenog „Što je novo“ za 1.3 (JOS_13). Na početnoj četiri najjače, ostalo na /sto-je-lakat#novo-13.
// Zamjenjuje „Novo u 1.2“ na početnoj; 1.2 ostaje na /sto-je-lakat.
const NA_POCETNOJ = ["pikado", "izazovi", "imenik", "blizu"];

export function Jos13() {
  return (
    <section id="novo-13" aria-labelledby="jos13-naslov" data-krigla="Pikado je stigao." className="okvir grid scroll-mt-4 gap-8 py-16 md:gap-12 md:py-28">
      <h2 id="jos13-naslov" data-perch="palac" data-at="top" className="font-display text-[clamp(40px,11vw,52px)] leading-[0.95] uppercase md:text-[clamp(56px,5.6vw,84px)]">
        <Punct>Novo u 1.3.</Punct>
      </h2>
      <ul className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 md:grid-cols-3">
        {jos13Sad().filter((f) => NA_POCETNOJ.includes(f.id)).map((f, i) => (
          <li key={f.id} data-reveal style={{ "--rv-d": `${(i % 3) * 90 + Math.floor(i / 3) * 70}ms` }} className="grid content-start gap-1 rounded-2xl border border-line bg-surface p-4">
            <b className="text-[16px] leading-tight font-semibold text-fg">{f.name}</b>
            <span className="text-[14px] leading-snug text-muted text-pretty">{f.line}</span>
          </li>
        ))}
      </ul>
      <a href="/sto-je-lakat#novo-13" className="inline-flex min-h-11 items-center justify-self-start text-[16px] font-semibold text-accent underline-offset-4 hover:underline">
        Sve novo u 1.3 →
      </a>
    </section>
  );
}
