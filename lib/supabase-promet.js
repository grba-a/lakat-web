// Promet prema bazi i savjetnik sigurnosti (Petar 2. 12. „Supabase … i još nešto ako ti je potrebno“).
// Supabase Management API s tokenom samo za PROD projekt i samo čitanje (Usage analytics + Advisors), u Vercelu
// SUPABASE_MGMT_TOKEN, lokalno ~/.config/lakat/supabase-mgmt.env. Bajtovi egressa nisu dostupni ovim tokenom;
// broj zahtjeva po usluzi jest, i to najviše 7 dana unatrag (API ne nudi dulje).
const API = "https://api.supabase.com/v1/projects";
const USLUGE = [
  ["rest", "total_rest_requests", "Baza (REST)"],
  ["auth", "total_auth_requests", "Prijave"],
  ["storage", "total_storage_requests", "Slike"],
  ["realtime", "total_realtime_requests", "Uživo"],
];
const cache = new Map();

function projekt() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const m = url.match(/^https:\/\/([a-z0-9]{20})\.supabase\.co/);
  return m ? m[1] : null;
}

async function dohvati(put, token) {
  const res = await fetch(`${API}/${projekt()}/${put}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Supabase API ${res.status}`);
  return res.json();
}

async function spremljeno(kljuc, ms, fn) {
  const c = cache.get(kljuc);
  if (c && Date.now() - c.t < ms) return c.v;
  const v = await fn();
  cache.set(kljuc, { t: Date.now(), v });
  return v;
}

// dana = 1 → zadnja 24 h (po satu); inače zadnjih 7 dana (po danu, zadnji dan još traje).
export async function supabasePromet(dana = 7) {
  const token = process.env.SUPABASE_MGMT_TOKEN;
  if (!token || !projekt()) return null;
  const interval = dana <= 1 ? "1day" : "7day";
  try {
    const [promet, savjetnik] = await Promise.all([
      spremljeno(`promet-${interval}`, 5 * 60e3, async () => {
        // Supabase javlja grešku analitike unutar odgovora 200 ({ result: [], error }); to nije nula prometa (Codex r3).
        const j = await dohvati(`analytics/endpoints/usage.api-counts?interval=${interval}`, token);
        if (j?.error) throw new Error("Supabase analitika ne radi");
        if (!Array.isArray(j?.result)) throw new Error("Supabase analitika: neočekivan odgovor");
        const r = j.result;
        const ukupno = Object.fromEntries(USLUGE.map(([k, polje]) => [k, r.reduce((s, x) => s + (Number(x[polje]) || 0), 0)]));
        return { ukupno, zbroj: Object.values(ukupno).reduce((a, b) => a + b, 0), raspon: interval === "1day" ? "24 h" : "7 d" };
      }),
      spremljeno("savjetnik", 30 * 60e3, async () => {
        const j = await dohvati("advisors/security", token);
        if (!Array.isArray(j?.lints)) throw new Error("Supabase savjetnik: neočekivan odgovor");
        const l = j.lints;
        const greske = l.filter((x) => x.level === "ERROR");
        return { greske: greske.length, upozorenja: l.filter((x) => x.level === "WARN").length, nazivi: [...new Set(greske.map((x) => x.title || x.name))].slice(0, 3) };
      }),
    ]);
    return { ...promet, savjetnik, usluge: USLUGE.map(([k, , ime]) => ({ k, ime, v: promet.ukupno[k] })) };
  } catch (e) {
    return { greska: String(e.message || e).slice(0, 100) };
  }
}
