"use client";

import { useEffect, useRef, useState } from "react";

// Krigla izviruje s ruba sekcije dok skrolaš (Petar 29. 11., novi web A „Runda", „add a world").
// Bez JS-a i sa smanjenim kretanjem stoji izvirena, mirno. Samo transform (bez layouta, bez LCP-a).
export function Peek({ src, strana = "desno", className = "" }) {
  const ref = useRef(null);
  const [unutra, setUnutra] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sekcija = el.parentElement;
    const t = setTimeout(() => setUnutra(false), 0);
    const io = new IntersectionObserver(([e]) => setUnutra(e.isIntersecting), { threshold: 0.4 });
    io.observe(sekcija);
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, []);

  const van = strana === "desno" ? "translate-x-[110%] rotate-[-14deg]" : strana === "lijevo" ? "-translate-x-[110%] rotate-[14deg]" : "translate-y-[110%]";
  const izvirena = strana === "desno" ? "translate-x-[30%] rotate-[-8deg]" : strana === "lijevo" ? "-translate-x-[30%] rotate-[8deg]" : "translate-y-[22%]";
  const pozicija = strana === "desno" ? "right-0" : strana === "lijevo" ? "left-0" : "bottom-0 right-6";

  return (
    <img
      ref={ref}
      src={src}
      alt=""
      aria-hidden="true"
      width={120}
      height={120}
      loading="lazy"
      decoding="async"
      className={`pointer-events-none absolute z-10 h-auto w-[96px] transition-transform duration-700 ease-[cubic-bezier(.2,.9,.25,1.2)] md:w-[140px] ${pozicija} ${unutra ? izvirena : van} ${className}`}
    />
  );
}
