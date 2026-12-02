"use client";

import { useEffect, useRef, useState } from "react";
import { isLive, isPreorder, remaining, storeLink } from "@/lib/launch";
import { CTA_TEXT, OPEN_SHEET } from "./sticky-cta";
import { korak } from "@/lib/korak";

// Ekran za ljude koji imaju staru web aplikaciju na početnom ekranu (Petar d4, 2026-10-05).
// Prepozna se po načinu otvaranja (standalone). `?pwa=demo` ga pokaže u običnom pregledniku.
function pad(n) {
  return String(n).padStart(2, "0");
}

export function PwaSaved({ live: liveSaServera = false }) {
  const [on, setOn] = useState(false);
  const [t, setT] = useState(null);
  const [sad, setSad] = useState(0);
  // Stranica otvorena prije 9:00 ostaje otvorena (Codex 27. 11.): kad odbrojavanje dođe do nule, ekran prelazi
  // u stanje nakon lansiranja bez osvježavanja. `t` se mijenja svake sekunde, pa se ovo računa svaki put.
  const live = liveSaServera || (sad > 0 && isLive(sad));
  // Prednarudžba (Petar 5. 11., „@ime: makni je"): iPhone ide na App Store, ostali na Android listu.
  const preorder = !live && sad > 0 && isPreorder(sad);
  const [iphone, setIphone] = useState(false);
  const glavni = useRef(null);

  // Codex 29. 11.: modal — fokus ulazi u ekran, Escape ga zatvara, stranica iza je inertna dok je otvoren.
  useEffect(() => {
    if (!on) return;
    const iza = [...document.querySelectorAll("main, footer")];
    iza.forEach((el) => el.setAttribute("inert", ""));
    const t = setTimeout(() => glavni.current?.focus(), 0);
    const esc = (e) => e.key === "Escape" && setOn(false);
    window.addEventListener("keydown", esc);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", esc);
      iza.forEach((el) => el.removeAttribute("inert"));
    };
  }, [on]);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    // Demo samo izvan prave domene (Petar, prelazak 2026-10-05): na laktarenje.com ga nitko ne vidi slučajno.
    const demo = !/laktarenje\.com$/.test(window.location.hostname) && new URLSearchParams(window.location.search).get("pwa") === "demo";
    if (!standalone && !demo) return;
    const t0 = setTimeout(() => {
      setIphone(/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
      setOn(true);
      const n = Date.now();
      setSad(n);
      setT(remaining(n));
    }, 0);
    const id = setInterval(() => {
      const n = Date.now();
      setSad(n);
      setT(remaining(n));
    }, 1000);
    return () => {
      clearTimeout(t0);
      clearInterval(id);
    };
  }, []);

  if (!on) return null;

  return (
    <div className="fixed inset-0 z-[55] grid place-items-center overflow-y-auto bg-bg px-6 py-10 text-center" role="dialog" aria-modal="true" aria-label="Račun ti je spremljen">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#12301d,transparent_70%)]" aria-hidden="true" />
      <div className="relative grid max-w-sm justify-items-center gap-5">
        <span className="font-display text-[20px] leading-none">
          LAKAT<span className="text-accent">.</span>
        </span>
        <img src="/img/krigla/mase.webp" alt="" width={160} height={160} className="float size-40 object-contain drop-shadow-[0_16px_40px_rgb(74_222_128/0.5)]" />
        <h1 className="font-display text-[clamp(44px,13vw,60px)] leading-[0.92] uppercase">
          Račun ti je spremljen<span className="text-accent">.</span>
        </h1>
        <p className="text-[16px] text-soft text-pretty">
          Web je otišao u penziju. Tvoj račun, pajdaši i bodovi te čekaju u pravoj aplikaciji.
        </p>
        {!live && t && (
          <div className="flex gap-2 font-display text-[26px] tabular-nums" aria-label={`Još ${t.d} dana`}>
            {[t.d, t.h, t.m, t.s].map((v, i) => (
              <span key={i} className="rounded-lg bg-surface-2 px-2.5 py-1.5">
                {pad(Math.min(99, v))}
              </span>
            ))}
          </div>
        )}
        <p className="text-[15px] text-muted">{live ? "Prijavi se istim podacima." : "1. 12. u 9 ujutro. Prijavi se istim podacima."}</p>
        <button
          ref={glavni}
          type="button"
          onClick={() => {
            // Codex 29. 11.: App Store samo za iPhone; Android ide na listu i nakon lansiranja.
            if (iphone && (live || preorder) && storeLink("web-pwa")) {
              korak("app_store"); // gumb, ne link: KlikAppStore ga ne vidi (Codex 2. 12.)
              return void (window.location.href = storeLink("web-pwa"));
            }
            setOn(false);
            if (live) return void setTimeout(() => document.getElementById("lista")?.scrollIntoView({ behavior: "smooth" }), 50);
            setTimeout(() => window.dispatchEvent(new Event(OPEN_SHEET)), 50);
          }}
          className="min-h-[52px] rounded-full bg-accent px-7 text-[16px] font-bold text-[#052e16]"
        >
          {iphone && live ? "Skini LAKAT" : live || preorder ? (iphone ? "Prednaruči na App Storeu" : "Javi mi za Android") : CTA_TEXT}
        </button>
        <button type="button" onClick={() => setOn(false)} className="text-[14px] text-muted underline underline-offset-4">
          {live ? "Pogledaj LAKAT" : "Pogledaj što stiže"}
        </button>
      </div>
    </div>
  );
}
