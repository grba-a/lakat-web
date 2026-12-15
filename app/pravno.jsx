import Link from "next/link";
import { Stranica } from "@/components/stranica";

// Zajednički izgled za /uvjeti i /privatnost (Apple 1.2 i 5.1.1, GDPR čl. 13).
// Preneseno iz lakat-pwa 2026-10-05 (Petar d2): iOS aplikacija otvara laktarenje.com/uvjeti i /privatnost.
// Petrov izbor (artifact pravno/, 3.10.2026.): kratki sažetak u LAKAT tonu na
// vrhu, ispod formalni tekst. Statično, bez client JS-a, javno (proxy.js).

// Voditelj je fizička osoba (Petar 23. 11.: „ja“). Kad LAKAT pređe na obrt ili d.o.o., ovdje idu naziv, sjedište
// i OIB/MBS (ne izmišljati), i to mijenja verziju obje stranice.
export const VODITELJ = {
  ime: "Petar Grbić",
  adresa: "Rivjera 10, Mlini, Hrvatska",
  mail: "support@laktarenje.com",
};

export function PravnaStranica({ naslov, verzija, sazetak, children }) {
  return (
    // Desktop (Petar 7. 12.: isti okvir kao početna): naslov i poveznice lijevo (ostaju dok čitaš), tekst desno u širini za čitanje.
    <Stranica className="grid gap-10 pb-24 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16 md:pt-16 lg:gap-24">
      <div className="md:sticky md:top-24 md:self-start">
      <h1 className="font-display text-5xl uppercase leading-[0.95] tracking-tight text-balance md:text-[clamp(56px,5.6vw,88px)]">
        {naslov}
        <span className="text-accent">.</span>
      </h1>
      <p className="mt-3 text-sm text-muted">{verzija}</p>
      <nav className="mt-6 hidden flex-col items-start text-sm text-muted md:flex">
        <Link href="/uvjeti" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-fg">Uvjeti korištenja</Link>
        <Link href="/privatnost" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-fg">Pravila privatnosti</Link>
        <a href={`mailto:${VODITELJ.mail}`} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-fg">{VODITELJ.mail}</a>
      </nav>
      </div>

      <div className="max-w-[68ch]">
      <section className="rounded-3xl border border-line bg-surface p-5 md:p-7">
        <h2 className="font-display text-2xl uppercase leading-none">
          Ukratko<span className="text-accent">.</span>
        </h2>
        <ul className="mt-4 flex flex-col gap-3 text-[15px] leading-relaxed">
          {sazetak.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 flex flex-col gap-9 text-[15px] leading-relaxed text-soft">
        {children}
      </div>

      {/* Tap ciljevi 44 px (WEB-05). */}
      <nav className="mt-12 flex flex-wrap gap-x-6 text-sm text-muted md:hidden">
        <Link href="/uvjeti" className="inline-flex min-h-11 items-center underline underline-offset-4">Uvjeti korištenja</Link>
        <Link href="/privatnost" className="inline-flex min-h-11 items-center underline underline-offset-4">Pravila privatnosti</Link>
        <a href={`mailto:${VODITELJ.mail}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{VODITELJ.mail}</a>
      </nav>
      </div>
    </Stranica>
  );
}

export function Odjeljak({ broj, naslov, children }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-2xl uppercase leading-tight tracking-tight">
        <span className="mr-2 text-muted">{broj}</span>
        {naslov}
      </h2>
      {children}
    </section>
  );
}

export function Popis({ stavke }) {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-accent">
      {stavke.map((s, i) => (
        <li key={i}>{s}</li>
      ))}
    </ul>
  );
}
