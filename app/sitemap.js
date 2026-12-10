import { DOMENA } from "@/lib/opis";
// lastModified = dan zadnje stvarne promjene sadržaja, ne dan builda (SEO pregled sitemap-lastmod).
// Kad mijenjaš tekst stranice, promijeni i datum. 1. 12. početna dobiva datum lansiranja.
import { LAKAT_12, isLive } from "@/lib/launch";

// 1.2 mijenja početnu (traka + FAQ), /sto-je-lakat i /uvjeti. Pušten 2. 12. 2026. (19:17), datum zakucan (Codex f Low).
const DAN_12 = LAKAT_12 ? "2026-12-02" : null;
const PROMJENA_12 = new Set(["", "/sto-je-lakat", "/uvjeti"]);

const WEB_8_12 = "2026-12-08";

const IZMJENA = {
  "": "2026-10-15",
  "/sto-je-lakat": "2026-10-15",
  "/press": "2026-12-02",
  "/privatnost": "2026-12-10",
  "/obrisi-racun": "2026-12-09",
  "/sigurnost-djece": "2026-12-10",
  "/uvjeti": "2026-11-22",
};

export default function sitemap() {
  const base = process.env.SITE_URL || DOMENA;
  return Object.entries(IZMJENA).map(([p, d]) => ({
    url: `${base}${p}`,
    // 8. 12. 2026.: novo zaglavlje, navigacija, okvir i footer na svim stranicama (Krigla putuje).
    lastModified: d > WEB_8_12 ? d : WEB_8_12,
    changeFrequency: p === "" ? "daily" : "monthly",
    priority: p === "" ? 1 : p === "/sto-je-lakat" ? 0.6 : 0.3,
  }));
}
