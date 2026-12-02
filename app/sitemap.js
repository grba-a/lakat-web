// lastModified = dan zadnje stvarne promjene sadržaja, ne dan builda (SEO pregled sitemap-lastmod).
// Kad mijenjaš tekst stranice, promijeni i datum. 1. 12. početna dobiva datum lansiranja.
import { LAKAT_12, isLive } from "@/lib/launch";

// 1.2 mijenja /sto-je-lakat, /uvjeti i odgovor u FAQ-u na početnoj; deploy sa zastavicom ide isti dan kad Petar pusti 1.2,
// pa je dan builda ovdje i dan promjene. Nakon toga upiši taj datum ručno u IZMJENA i makni ovu iznimku.
const DAN_12 = LAKAT_12 ? new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zagreb" }).format(new Date()) : null;
const PROMJENA_12 = new Set(["", "/sto-je-lakat", "/uvjeti"]);

const IZMJENA = {
  "": "2026-10-15",
  "/sto-je-lakat": "2026-10-15",
  "/press": "2026-10-15",
  "/privatnost": "2026-11-22",
  "/uvjeti": "2026-11-22",
};

export default function sitemap() {
  const base = process.env.SITE_URL || "https://lakat-web.vercel.app";
  return Object.entries(IZMJENA).map(([p, d]) => ({
    url: `${base}${p}`,
    lastModified: DAN_12 && PROMJENA_12.has(p) ? DAN_12 : p === "" && isLive() ? "2026-12-01" : d,
    changeFrequency: p === "" ? "daily" : "monthly",
    priority: p === "" ? 1 : p === "/sto-je-lakat" ? 0.6 : 0.3,
  }));
}
