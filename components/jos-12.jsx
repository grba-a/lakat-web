import { jos12Sad } from "@/lib/features";
import { Punct } from "./brand";

// „Novo u 1.2“ (Petar 2. 12.: „ažuriraj naš web s novim informacijama“ kad je 1.2 pušten): ista mirna traka kao
// „Još u 1.1“, ali bez ekrana (slike 1.2 nisu snimljene). Tekst je samo Petrov odobreni „Što je novo“ (JOS_12).
// Crta se samo uz NEXT_PUBLIC_LAKAT_12=1, na početnoj (runda.jsx) iza Prvog zvona.
// Na početnoj samo četiri najjače (Petar 8. 12.), ostalo na /sto-je-lakat.
const NA_POCETNOJ = ["ducan", "bozic", "docek", "rekorderi"];

export function Jos12() {
  return (
    <section id="novo-12" aria-labelledby="jos12-naslov" data-krigla="Dućan je otvoren." className="okvir grid scroll-mt-4 gap-8 py-16 md:gap-12 md:py-28">
      <h2 id="jos12-naslov" data-perch="palac" data-at="top" className="font-display text-[clamp(40px,11vw,52px)] leading-[0.95] uppercase md:text-[clamp(56px,5.6vw,84px)]">
        <Punct>Novo u 1.2.</Punct>
      </h2>
      <ul className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 md:grid-cols-3">
        {jos12Sad().filter((f) => NA_POCETNOJ.includes(f.id)).map((f, i) => (
          <li key={f.id} data-reveal style={{ "--rv-d": `${(i % 3) * 90 + Math.floor(i / 3) * 70}ms` }} className="grid content-start gap-1 rounded-2xl border border-line bg-surface p-4">
            <b className="text-[16px] leading-tight font-semibold text-fg">{f.name}</b>
            <span className="text-[14px] leading-snug text-muted text-pretty">{f.line}</span>
          </li>
        ))}
      </ul>
      <a href="/sto-je-lakat#novo-12" className="inline-flex min-h-11 items-center justify-self-start text-[16px] font-semibold text-accent underline-offset-4 hover:underline">
        Sve novo u 1.2 →
      </a>
    </section>
  );
}
