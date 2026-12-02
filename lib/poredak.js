// Poredak na App Storeu iz Appleove javne ljestvice (Petar 1. 12. „poredak“ Da). Bez ključeva i bez osobnih podataka.
// Feed se osvježava otprilike svakih sat vremena, pa i mi čuvamo rezultat 30 min u memoriji (no-store + vlastiti cache:
// Next 16 fetch s revalidate gubi abort signal, zamka iz 1. 12.).
const APP = "6823792924";
const ZEMLJE = [
  ["hr", "Hrvatska"],
  ["ba", "BiH"],
  ["rs", "Srbija"],
  ["si", "Slovenija"],
  ["me", "Crna Gora"],
];
let spremljeno = null;

async function mjesto(zemlja, zanr) {
  const url = `https://itunes.apple.com/${zemlja}/rss/topfreeapplications/limit=200${zanr ? `/genre=${zanr}` : ""}/json`;
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(4000), headers: { "User-Agent": "lakat-web/1.0" } });
  if (!res.ok) throw new Error(`App Store ${res.status}`);
  const e = (await res.json())?.feed?.entry ?? [];
  const i = e.findIndex((x) => x?.id?.attributes?.["im:id"] === APP);
  return { mjesto: i < 0 ? null : i + 1, od: e.length };
}

export async function poredak() {
  if (spremljeno && Date.now() - spremljeno.t < 30 * 60e3) return spremljeno.v;
  try {
    const [hr, ...drustvene] = await Promise.all([mjesto("hr", null), ...ZEMLJE.map(([z]) => mjesto(z, 6005))]);
    const v = {
      svePlatformeHr: hr,
      drustvene: ZEMLJE.map(([z, ime], i) => ({ zemlja: z, ime, ...drustvene[i] })),
      vrijeme: new Date().toISOString(),
    };
    spremljeno = { t: Date.now(), v };
    return v;
  } catch (e) {
    // Neuspjelo osvježavanje: zadnje mjerenje smije se pokazati još 3 h, označeno kao staro, i nikad se ne upisuje
    // u povijest kao novo (Codex 2. 12. r2). Starije od toga je greška.
    if (spremljeno && Date.now() - spremljeno.t < 3 * 3600e3) return { ...spremljeno.v, staro: true };
    return { greska: String(e.message || e).slice(0, 100) };
  }
}
