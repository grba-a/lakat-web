"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { jednom, korak } from "@/lib/korak";
import { zapamtiIzvor } from "@/lib/share";

// Petar 2. 12.: svaki klik na App Store (badge, sticky, roleta, QR, /press, /z…) ide u web_koraci kao „app_store“
// s izvorom posjeta, da admin vidi koji izvor stvarno šalje ljude na App Store. Jedan slušač za cijeli web.
export function KlikAppStore() {
  // „posjet“ je slao StickyCta, a nova početna (Runda) ga nema: bez ovoga admin ne broji posjete (pregled 7. 12.).
  // Po putanji, ne jednom na mount: logo s podstranice ide na „/“ bez novog layouta (Codex 8. 12.).
  const put = usePathname();
  useEffect(() => {
    // Izvor (src / utm_*) se sprema pri dolasku na svaku stranicu, ne tek pri prvom koraku: inače /linkovi → /press?utm…
    // → logo na početnu izgubi „linkovi-press“ prije nego išta pošalje (Codex 22. 12.).
    if (!put.startsWith("/admin")) zapamtiIzvor();
    if (put === "/") jednom("posjet");
  }, [put]);
  useEffect(() => {
    const klik = (e) => {
      if (location.pathname.startsWith("/admin")) return; // provjera pri kliku: layout ostaje kroz navigaciju (Codex 2. 12.)
      const a = e.target instanceof Element ? e.target.closest('a[href*="apps.apple.com"]') : null;
      // Koji gumb (Petar 8. 12.): ct iz linka (web-hero, web-zaglavlje, web-docek…) ide kao varijanta.
      if (a) {
        let ct;
        try {
          ct = new URL(a.href).searchParams.get("ct") || undefined;
        } catch {}
        korak("app_store", ct);
      }
    };
    document.addEventListener("click", klik, { capture: true });
    return () => document.removeEventListener("click", klik, { capture: true });
  }, []);
  return null;
}
