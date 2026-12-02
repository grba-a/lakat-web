"use client";

import { useEffect } from "react";
import { korak } from "@/lib/korak";

// Petar 2. 12.: svaki klik na App Store (badge, sticky, roleta, QR, /press, /z…) ide u web_koraci kao „app_store“
// s izvorom posjeta, da admin vidi koji izvor stvarno šalje ljude na App Store. Jedan slušač za cijeli web.
export function KlikAppStore() {
  useEffect(() => {
    const klik = (e) => {
      if (location.pathname.startsWith("/admin")) return; // provjera pri kliku: layout ostaje kroz navigaciju (Codex 2. 12.)
      const a = e.target instanceof Element ? e.target.closest('a[href*="apps.apple.com"]') : null;
      if (a) korak("app_store");
    };
    document.addEventListener("click", klik, { capture: true });
    return () => document.removeEventListener("click", klik, { capture: true });
  }, []);
  return null;
}
