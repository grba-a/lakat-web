"use client";

import { useEffect, useState } from "react";
import { jednom, korak } from "@/lib/korak";
import { source } from "@/lib/share";

// Ponoć 31. 12. po zagrebačkom vremenu (CET = UTC+1), kad Krigla zvoni svima (In-App Event Doček s Kriglom).
const PONOC = Date.UTC(2026, 11, 31, 23, 0, 0);

const pad = (n) => String(n).padStart(2, "0");
function sati(h) {
  const j = h % 10, d = h % 100;
  if (j === 1 && d !== 11) return "SAT";
  if (j >= 2 && j <= 4 && (d < 12 || d > 14)) return "SATA";
  return "SATI";
}
const dana = (n) => (n % 10 === 1 && n % 100 !== 11 ? "DAN" : "DANA");

function ostalo(now) {
  const mins = Math.floor(Math.max(0, PONOC - now) / 60000);
  return { d: Math.floor(mins / 1440), h: Math.floor((mins % 1440) / 60), m: mins % 60, gotovo: now >= PONOC };
}

// Odbrojavanje do ponoći. Prvi render je bez brojki (server ne zna klijentov sat), pa nema hydration razlike.
export function Odbrojavanje() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const prvi = setTimeout(tick, 0);
    const t = setInterval(tick, 30000);
    return () => {
      clearTimeout(prvi);
      clearInterval(t);
    };
  }, []);
  const o = now === null ? null : ostalo(now);
  if (o?.gotovo) return null;
  const polja = [
    [o ? pad(o.d) : "--", o ? dana(o.d) : "DANA"],
    [o ? pad(o.h) : "--", o ? sati(o.h) : "SATI"],
    [o ? pad(o.m) : "--", "MIN"],
  ];
  return (
    <span role="timer" aria-label={o ? `Do ponoći: ${o.d} ${dana(o.d).toLowerCase()}, ${o.h} ${sati(o.h).toLowerCase()}, ${o.m} min` : "Do ponoći"} className="mt-0.5 grid grid-cols-3 gap-1.5">
      {polja.map(([broj, oznaka]) => (
        <span key={oznaka} className="flex flex-col items-center rounded-xl border border-line bg-surface-2 pt-[7px] pb-1.5">
          <span className="font-display text-[26px] leading-none tabular-nums">{broj}</span>
          <span className="text-[10px] font-semibold tracking-[0.12em] text-muted">{oznaka}</span>
        </span>
      ))}
    </span>
  );
}

// Dijeli: na mobitelu sistemski izbornik; drugdje kopira link (Petar 22. 12.: bez kvačice na gumbu).
export function Dijeli({ url, className = "" }) {
  const dijeli = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: "LAKAT", url });
        return;
      }
      await navigator.clipboard?.writeText(url);
    } catch {}
  };
  return (
    <button type="button" onClick={dijeli} data-lk="dijeli" aria-label="Podijeli linkove" className={className}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 15V3M7.5 7.5 12 3l4.5 4.5" />
        <path d="M5 12v6.5A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V12" />
      </svg>
    </button>
  );
}

// Mjerenje /linkovi za /admin (Petar 22. 12.), u istoj anonimnoj tablici web_koraci (samo brojač po danu):
// „linkovi“ i „linkovi_s_<mreža>“ jednom po posjetu (izvor iz UTM-a: ig-linkinbio, tiktok… ili preglednika),
// i „linkovi_<pločica>“ za svaki dodir (web, app_store, docek, sto_je_lakat, press, mreže, dijeli).
export function MjeriLinkove() {
  useEffect(() => {
    // S koje mreže (Petar 22. 12.: čisti bio linkovi; mrežu daju UTM, preglednik ili referrer u source()).
    // Samo uz prvo otvaranje u sesiji: povratak s /press bi inače dodao „ostalo“ (izvor je tad linkovi-press, Codex).
    // Bez sessionStoragea jednom() broji svako otvaranje, pa i mreža ide uz svako (zbrojevi se slažu, Codex).
    let prvo = true;
    try {
      prvo = !sessionStorage.getItem("lakat-k-linkovi");
    } catch {}
    if (prvo) {
      const iz = source();
      const mreza = /^(ig|instagram)/.test(iz) ? "instagram" : /^(tiktok|youtube|facebook)/.exec(iz)?.[1] || "ostalo";
      korak(`linkovi_s_${mreza}`);
    }
    jednom("linkovi");
    const klik = (e) => {
      const id = e.target instanceof Element ? e.target.closest("[data-lk]")?.getAttribute("data-lk") : null;
      if (id && /^[a-z_]{2,20}$/.test(id)) korak(`linkovi_${id}`);
    };
    document.addEventListener("click", klik, { capture: true });
    return () => document.removeEventListener("click", klik, { capture: true });
  }, []);
  return null;
}
