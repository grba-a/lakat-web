"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Punct } from "./brand";
import { MREZE } from "@/lib/opis";
import { MrezaZnak } from "./mreze";

// Navigacija (Petar 7. 12.): hamburger umjesto „Press“, unutra samo podstranice (ne sekcije), u stilu brenda.
// Mobitel: cijeli ekran, veliki Anton naslovi sa zelenom interpunkcijom, stavke ulaze jedna za drugom.
// Desktop (Petar 7. 12., druga odluka): bez hamburgera, prava navigacija; linkovi uvijek vidljivi, App Store u kutu desno.
// Escape i klik na link zatvaraju; na mobitelu Tab kruži unutra, a stranica ispod ne skrola i nije fokusabilna.
// Smanjeno kretanje: bez ulaza i morfanja, sve se samo pokaže.
const LINKOVI = [
  ["/sto-je-lakat", "Što je LAKAT?"],
  ["/press", "Press."],
  ["/privatnost", "Privatnost."],
  ["/uvjeti", "Uvjeti."],
];

const DRUSTVENE = MREZE.filter((m) => m.id !== "facebook");

function Ikona({ open }) {
  return (
    <span aria-hidden="true" className="relative block h-3 w-5">
      <span className={`nav-crta absolute left-0 top-0 h-[2.5px] w-5 rounded-full bg-current ${open ? "translate-y-[5px] rotate-45" : ""}`} />
      <span className={`nav-crta absolute bottom-0 left-0 h-[2.5px] rounded-full w-5 ${open ? "-translate-y-[4.5px] -rotate-45 bg-current" : "origin-left scale-x-60 bg-accent"}`} />
    </span>
  );
}

export function Navigacija() {
  const [open, setOpen] = useState(false);
  const [mob, setMob] = useState(false);
  const btn = useRef(null);
  const panel = useRef(null);
  const id = useId();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const set = () => {
      setMob(mq.matches);
      if (!mq.matches) setOpen(false); // okret na desktop zatvara izbornik, da se ne vrati sam (pregled 7. 12.)
    };
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // Mobitel: cijeli ekran, zaključan scroll, pozadina inert, fokus kruži unutra.
  useEffect(() => {
    if (!open || !mob) return;
    const html = document.documentElement;
    const prije = html.style.overflow;
    html.style.overflow = "hidden";
    const pozadina = [...document.querySelectorAll("main, footer, .kr, .zag-mjera, .zag-badge")];
    pozadina.forEach((el) => (el.inert = true));
    panel.current?.querySelector("a")?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab" || !panel.current) return;
      const f = [...panel.current.querySelectorAll("a[href], button")];
      e.preventDefault();
      const i = f.indexOf(document.activeElement);
      f[i === -1 ? 0 : (i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = prije;
      pozadina.forEach((el) => (el.inert = false));
      btn.current?.focus({ preventScroll: true });
    };
  }, [open, mob]);

  return (
    <div className="nav relative flex items-center justify-end">
      <style>{`
        .nav .nav-crta { transition: translate .35s cubic-bezier(.16,1,.3,1), rotate .35s cubic-bezier(.16,1,.3,1), scale .35s cubic-bezier(.16,1,.3,1), background-color .2s; }
        .nav-traka a { transition: color .2s; }
        .nav-traka a::after { content: ""; position: absolute; left: 0; right: 0; bottom: 6px; height: 2px; border-radius: 2px; background: var(--color-accent); transform: scaleX(0); transform-origin: left; transition: transform .3s cubic-bezier(.16,1,.3,1); }
        .nav-traka a:hover::after, .nav-traka a:focus-visible::after { transform: scaleX(1); }
        .nav-ekran { opacity: 0; transition: opacity .3s; }
        .nav-ekran.on { opacity: 1; }
        .nav-ekran li { opacity: 0; transform: translateY(18px); transition: opacity .4s, transform .6s cubic-bezier(.16,1,.3,1); }
        .nav-ekran.on li { opacity: 1; transform: none; transition-delay: calc(80ms + var(--i) * 60ms); }
        @media (prefers-reduced-motion: reduce) {
          .nav .nav-crta, .nav-traka a, .nav-traka a::after, .nav-ekran, .nav-ekran li { transition: none !important; }
          .nav-ekran li { transform: none !important; }
        }
      `}</style>

      {/* Desktop: prava navigacija, uvijek vidljiva */}
      <nav aria-label="Glavni" className="nav-traka hidden h-11 items-center gap-1 md:flex">
        {LINKOVI.map(([href, tekst]) => (
          <a key={href} href={href} className="relative flex min-h-11 items-center whitespace-nowrap px-3 text-[15px] font-semibold text-soft hover:text-fg focus-visible:text-fg">
            {tekst.replace(/[.?]$/, "")}
          </a>
        ))}
      </nav>
      {/* Desktop (Petar 7. 12.): uz linkove Instagram i TikTok u bojama brenda; YouTube (10. 12.) tek od lg, jer između md i lg s App Store gumbom gura izbornik preko loga (Codex). */}
      <div className="hidden items-center gap-1 pl-2 md:flex">
        {DRUSTVENE.map((m) => (
          <a
            key={m.id}
            href={m.href}
            target="_blank"
            rel="noopener"
            aria-label={`LAKAT na ${m.na}`}
            className={`${m.id === "youtube" ? "hidden lg:grid" : "grid"} size-11 place-items-center rounded-xl transition-transform duration-200 hover:-translate-y-0.5 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
          >
            <MrezaZnak id={m.id} size={34} />
          </a>
        ))}
      </div>

      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Zatvori izbornik" : "Otvori izbornik"}
        onClick={() => setOpen((o) => !o)}
        className={`relative z-[61] grid size-11 place-items-center rounded-full border text-fg md:hidden transition-[border-color,transform] duration-200 active:scale-90 ${open ? "border-accent" : "border-line hover:border-[#3f3f46]"}`}
      >
        <Ikona open={open} />
      </button>

      {/* Mobitel: cijeli ekran */}
      <div
        ref={panel}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label="Izbornik"
        inert={!open || !mob}
        className={`nav-ekran fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-bg md:hidden ${open && mob ? "on" : "pointer-events-none"}`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-[320px] rounded-full bg-accent/15 blur-[90px]" />
        <div className="relative grid min-h-full grid-rows-[auto_auto_1fr] gap-[10vh] px-5 pt-[max(14px,env(safe-area-inset-top))] pb-[max(28px,env(safe-area-inset-bottom))]">
          <div className="flex min-h-11 items-center justify-between">
            <Link href="/" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center font-display text-[22px] leading-none">
              LAKAT<span className="text-accent">.</span>
            </Link>
            <button
              type="button"
              aria-label="Zatvori izbornik"
              onClick={() => setOpen(false)}
              className="grid size-11 place-items-center rounded-full border border-accent text-fg active:scale-90"
            >
              <Ikona open />
            </button>
          </div>
          <nav aria-label="Izbornik stranica">
            <ul className="grid gap-2">
              {LINKOVI.map(([href, tekst], i) => (
                <li key={href} style={{ "--i": i }}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[64px] items-center font-display text-[clamp(44px,13vw,64px)] leading-none uppercase transition-colors active:text-accent"
                  >
                    <span>
                      <Punct>{tekst}</Punct>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {/* Mreže (Petar 7. 12.): Instagram i TikTok u bojama brenda, na dnu izbornika. */}
          <div className="grid gap-3 self-end">
            <p className="text-[13px] font-semibold text-muted">Prati @lakat_app</p>
            <ul className="flex gap-3">
              {DRUSTVENE.map((m, i) => (
                <li key={m.id} style={{ "--i": LINKOVI.length + i }}>
                  <a
                    href={m.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`LAKAT na ${m.na}`}
                    className="block rounded-[30%] transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    <MrezaZnak id={m.id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
