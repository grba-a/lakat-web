"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { AppStoreBadge } from "./app-store-badge";
import { MREZE } from "@/lib/opis";

// Android posjetitelj (Petar 8. 12., pregled „android: Da“): Google Play u boji, ispod „Android se još peče“,
// a u zaglavlju umjesto App Storea „Android? Javi mi“. Server i iPhone vide isto kao prije; mijenja se tek u pregledniku.
const nista = () => () => {};
export function useAndroid() {
  return useSyncExternalStore(nista, () => /android/i.test(navigator.userAgent), () => false);
}

export function AndroidRedak() {
  if (!useAndroid()) return null;
  return (
    <a href="#lista" className="inline-flex min-h-11 items-center text-[15px] font-semibold text-accent underline-offset-4 hover:underline">
      Android se još peče. Javi mi →
    </a>
  );
}

// Gumb u zaglavlju: App Store, ili za Android poziv na listu.
export function ZaglavljeGumb({ ct, label }) {
  if (useAndroid())
    return (
      // Tap cilj 44 px (WEB-05), gumb ostaje 40.
      <Link href="/#lista" className="inline-flex h-11 items-center active:scale-95">
        <span className="inline-flex h-10 items-center rounded-full bg-accent px-4 text-[14px] font-bold whitespace-nowrap text-[#052e16]">Android? Javi mi</span>
      </Link>
    );
  // Badge 40 px (Appleov minimum), link 44 px visok (tap cilj, WEB-05).
  return <AppStoreBadge ct={ct} height={40} label={label} className="py-0.5" />;
}

// Kraj početne (Petar 8. 12., „insta: Da“): tko nema iPhone, prati Kriglu dok čeka.
export function ZapratiKriglu() {
  const ig = MREZE.find((m) => m.id === "instagram");
  return (
    <div className="grid justify-items-center gap-3 pt-6">
      <p className="text-[15px] text-soft">Nemaš iPhone? Zaprati Kriglu dok čekaš.</p>
      <a href={ig.href} target="_blank" rel="noopener" className="ig-btn inline-flex min-h-[52px] items-center gap-3 rounded-full px-6 text-[16px] font-bold text-white active:scale-[0.97]">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
        </svg>
        Zaprati {ig.rucka}
      </a>
    </div>
  );
}
