"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useAndroid } from "./android";

// Google Play još ne postoji (Android port u izradi, Petar 7. 12.): badge stoji izblijeđen pored App Storea, ne vodi nikamo,
// a na klik Krigla iz oblačića kaže „uskoro" i nudi Android listu (#lista). Službeni engleski badge kao App Store (Apple nema hrvatski; Petar 7. 12.), proporcije netaknute.
export function GooglePlayUskoro() {
  const [open, setOpen] = useState(false);
  const android = useAndroid();
  const wrap = useRef(null);
  const btn = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    // Bez samozatvaranja (Codex 8. 12.: tipkovnici bi link nestao ispod fokusa). Zatvara klik vani ili Escape.
    const away = (e) => !wrap.current?.contains(e.target) && setOpen(false);
    const esc = (e) => {
      if (e.key !== "Escape") return;
      const unutra = wrap.current?.contains(document.activeElement);
      setOpen(false);
      if (unutra) btn.current?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  function klik() {
    setOpen((o) => !o);
    // Hero Krigla poskoči kad progovori; bez animacije za reduced motion.
    const k = document.querySelector('[data-at="hero"]');
    if (k && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      k.animate([{ translate: "0 0" }, { translate: "0 -18px", offset: 0.4 }, { translate: "0 0" }], { duration: 420, easing: "cubic-bezier(.3,1.4,.6,1)" });
  }

  return (
    <div ref={wrap} className="gp-uskoro relative">
      <style>{`
        .gp-uskoro .gp-mjehur { animation: gp-in .38s cubic-bezier(.2,1.5,.5,1) both; transform-origin: 50% 100%; }
        @keyframes gp-in { from { opacity: 0; transform: translateY(8px) scale(.85); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .gp-uskoro .gp-mjehur { animation: none; } }
      `}</style>
      <button
        ref={btn}
        type="button"
        onClick={klik}
        aria-expanded={open}
        aria-controls={id}
        aria-label="Google Play: LAKAT za Android stiže uskoro"
        className={`block cursor-pointer rounded-[10px] transition-[opacity,filter] duration-200 ${android ? "" : "opacity-40 grayscale hover:opacity-60 aria-expanded:opacity-70 aria-expanded:grayscale-0"} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`}
      >
        <img src="/badges/google-play.webp" alt="" width={175} height={52} loading="lazy" className="block h-11 w-auto md:h-[52px]" />
      </button>
      <div id={id} role="status" aria-live="polite" className="absolute bottom-full right-0 z-20 mb-3">
        {open && (
          <div className="gp-mjehur relative flex w-[min(264px,calc(100vw-40px))] items-center gap-3 rounded-2xl border border-line bg-surface py-3 pl-2 pr-4 text-left shadow-[0_18px_40px_rgb(0_0_0/0.5)]">
            <img src="/img/putuje/psst.webp" alt="" width={48} height={66} className="h-[66px] w-auto shrink-0" />
            <div className="grid gap-1">
              <p className="font-display text-[26px] leading-none uppercase">
                Uskoro<span className="text-accent">!</span>
              </p>
              <p className="text-[13px] leading-snug text-soft">Android se još peče.</p>
              <a href="#lista" onClick={() => setOpen(false)} className="text-[13px] font-semibold text-accent underline-offset-4 hover:underline">
                Javi mi kad stigne →
              </a>
            </div>
            <span aria-hidden="true" className="absolute -bottom-[7px] right-[68px] size-3 rotate-45 border-b border-r border-line bg-surface md:right-[81px]" />
          </div>
        )}
      </div>
    </div>
  );
}
