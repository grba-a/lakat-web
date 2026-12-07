"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Navigacija } from "./navigacija";

// Zaglavlje po uzoru na Duolingo (Petar 7. 12.): na mobitelu je u heroju Krigla + „LAKAT.“ na sredini, a kad App Store
// gumb iz heroja ode s ekrana, zaglavlje se razdvoji: mala Krigla lijevo, App Store i hamburger desno.
// Desktop je uvijek razdvojen (prava navigacija). Pokret je samo CSS (transform/opacity); JS samo gleda jedan prag (IO).
// Smanjeno kretanje: bez klizanja, stanja se samo zamijene.
const CSS = `
.zag { --pad: 20px; padding-top: max(14px, env(safe-area-inset-top)); border-bottom: 1px solid transparent; transition: background-color .3s, border-color .3s; }
@media (min-width: 768px) { .zag { --pad: 32px; } }
@media (min-width: 1024px) { .zag { --pad: 48px; } }
.zag[data-scrolled="true"] { background: rgb(9 9 11 / .92); border-color: var(--color-line); }
/* Mjera za centriranje loga je posebni sloj: container-type na roditelju izbornika bi zarobio fiksni izbornik u 44 px. */
.zag-mjera { container-type: inline-size; pointer-events: none; }
.zag-mjera > a { pointer-events: auto; }
.zag-logo { transform: translate(calc(50cqw - 50%), -50%); transition: transform .55s cubic-bezier(.16,1,.3,1); }
.zag[data-split="true"] .zag-logo { transform: translate(var(--pad), -50%); }
.zag-rijec { transition: opacity .25s, translate .4s cubic-bezier(.16,1,.3,1); }
.zag-desno { opacity: 0; translate: 14px 0; pointer-events: none; visibility: hidden; transition: opacity .3s, translate .45s cubic-bezier(.16,1,.3,1), visibility .3s; }
.zag[data-split="true"] .zag-desno { opacity: 1; translate: none; pointer-events: auto; visibility: visible; }
@media (max-width: 767px) {
  .zag[data-split="true"]:not([data-pod]) .zag-rijec { opacity: 0; translate: -8px 0; }
}
/* Desktop je razdvojen već u HTML-u, prije JS-a: bez klizanja loga i bez nevidljive navigacije (pregled 7. 12.). */
@media (min-width: 768px) {
  .zag .zag-logo { transform: translate(var(--pad), -50%); }
  .zag .zag-desno { opacity: 1; translate: none; pointer-events: auto; visibility: visible; }
}
@media (prefers-reduced-motion: reduce) { .zag, .zag-logo, .zag-rijec, .zag-desno { transition: none; } }
`;

// podstranica: nema heroja s pragom, pa je zaglavlje razdvojeno i s pozadinom već u HTML-u.
export function Zaglavlje({ desno = null, podstranica = false }) {
  const [split, setSplit] = useState(podstranica);
  const [scrolled, setScrolled] = useState(podstranica);

  useEffect(() => {
    const desk = window.matchMedia("(min-width: 768px)");
    const prag = document.querySelector("[data-zaglavlje-prag]");
    let ispod = false; // prag (App Store u heroju) je otišao gore s ekrana
    // Pozadina čim stranica krene (pregled 7. 12.: centrirani logo inače prelazi preko teksta heroja).
    const set = () => {
      setSplit(desk.matches || ispod);
      setScrolled(ispod || window.scrollY > 4);
    };
    let rafS = 0;
    const onScroll = () => {
      if (rafS) return;
      rafS = requestAnimationFrame(() => {
        rafS = 0;
        set();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    let io;
    if (prag) {
      io = new IntersectionObserver(
        ([e]) => {
          ispod = !e.isIntersecting && e.boundingClientRect.top < 80;
          set();
        },
        { rootMargin: "-64px 0px 0px 0px" }
      );
      io.observe(prag);
    } else {
      ispod = true;
    }
    set();
    desk.addEventListener("change", set);
    return () => {
      io?.disconnect();
      desk.removeEventListener("change", set);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafS);
    };
  }, []);

  return (
    <>
      <style>{CSS}</style>
      {/* Mjesto koje je zaglavlje zauzimalo dok nije bilo fiksno, da se hero ne pomakne. */}
      <div aria-hidden="true" className="h-[calc(max(14px,env(safe-area-inset-top))+44px)]" />
      <header data-split={split} data-scrolled={scrolled} data-pod={podstranica || undefined} className="zag fixed inset-x-0 top-0 z-50 pb-2">
        <div className="zag-in relative mx-auto h-11 max-w-7xl">
          <div className="zag-mjera absolute inset-0">
            <Link href="/" aria-label="LAKAT, početna" className="zag-logo absolute left-0 top-1/2 flex min-h-11 items-center gap-2">
              <img src="/img/logo-ikona.webp" alt="" width={108} height={108} className="size-9 rounded-[10px]" />
              <span className="zag-rijec font-display text-[22px] leading-none">
                LAKAT<span className="text-accent">.</span>
              </span>
            </Link>
          </div>
          <div className="zag-desno absolute right-[var(--pad)] top-0 flex h-11 items-center gap-2 md:flex-row-reverse md:gap-6">
            {desno && <div className="zag-badge">{desno}</div>}
            <Navigacija />
          </div>
        </div>
      </header>
    </>
  );
}
