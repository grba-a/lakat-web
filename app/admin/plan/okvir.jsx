"use client";

// Okvir plana rada (zaglavlje, sat, F = cijeli ekran). Ostatak nekadašnjeg TV načina (obrisan 2. 12.); plan ga i dalje koristi.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Osvjezi } from "../zivo";

// Sat piše izravno u element: server i preglednik nikad nemaju različit tekst pri hidrataciji.
export function Sat() {
  const ref = useRef(null);
  useEffect(() => {
    const dva = (n) => String(n).padStart(2, "0");
    const tik = () => {
      const d = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Zagreb" }));
      if (ref.current) ref.current.textContent = `${dva(d.getHours())}:${dva(d.getMinutes())}:${dva(d.getSeconds())}`;
    };
    tik();
    const id = setInterval(tik, 1000);
    return () => clearInterval(id);
  }, []);
  return <span ref={ref} className="num text-[clamp(1.1rem,1.4vw,2rem)] tabular-nums">—</span>;
}

export function PlanOkvir({ sat, children, oznaka = "PLAN" }) {
  useEffect(() => {
    const tipka = (e) => {
      if (e.key.toLowerCase() !== "f" || e.metaKey || e.ctrlKey) return;
      const t = e.target;
      if (t instanceof HTMLElement && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
      if (document.fullscreenElement) document.exitFullscreen?.();
      else document.documentElement.requestFullscreen?.().catch(() => {});
    };
    document.addEventListener("keydown", tipka);
    return () => document.removeEventListener("keydown", tipka);
  }, []);
  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden">
      <header className="flex items-center justify-between gap-4 border-b border-[color:var(--a-line)] px-[clamp(12px,1.6vw,32px)] py-2.5" style={{ paddingTop: "max(10px, env(safe-area-inset-top))" }}>
        <span className="lbl whitespace-nowrap text-[clamp(10px,0.75vw,16px)]">
          [ LKT / {oznaka} ] <span className="hidden sm:inline">{"///"} PLAN RADA</span>
        </span>
        <div className="flex items-center gap-4 whitespace-nowrap">
          {sat}
          <span className="hidden md:inline"><Osvjezi sekundi={60} /></span>
          <Link href="/admin" className="chip mono flex h-11 items-center rounded-[var(--r-sm)] border border-[color:var(--a-line)] px-3 text-[11px] text-[color:var(--a-mute)]">
            [ IZLAZ ]
          </Link>
        </div>
      </header>
      {children}
    </div>
  );
}
