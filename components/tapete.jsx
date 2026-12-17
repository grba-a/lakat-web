"use client";

import { track } from "@/lib/korak";

// Krigla tapete za mobitel (Petar n6), od 15. 10. na /potvrdeno (j-nova-struktura).
// Lov na Krigle je ugašen 17. 12. (pet skrivenih Krigli više nije bilo na stranici), pa su sve tri tapete otvorene.
const TAPETE = [
  { n: 2, ime: "Krigla maše" },
  { n: 1, ime: "Sretni Krigla" },
  { n: 3, ime: "Psst" },
];

export function Tapete() {
  return (
    <section className="grid gap-5">
      <h2 className="font-display text-[clamp(36px,10vw,48px)] leading-[0.95] uppercase text-balance">
        Krigla na zaključanom ekranu<span className="text-accent">.</span>
      </h2>
      <div className="grid grid-cols-3 gap-3">
        {TAPETE.map((t) => (
          <a
            key={t.n}
            href={`/img/tapete/lakat-tapeta-${t.n}.jpg`}
            download={`lakat-tapeta-${t.n}.jpg`}
            onClick={() => track("tapeta_tap", { n: t.n })}
            className="group grid gap-2"
          >
            <span className="relative block overflow-hidden rounded-2xl border border-line">
              <img
                src={`/img/tapete/mala-${t.n}.webp`}
                alt={t.ime}
                width={300}
                height={650}
                loading="lazy"
                className="aspect-[9/19.5] w-full object-cover transition-[scale] duration-500 group-hover:scale-[1.03]"
              />
            </span>
            <span className="text-center text-[13px] text-muted">Preuzmi</span>
          </a>
        ))}
      </div>
    </section>
  );
}
