// Meta oglasi na ploči (Petar 2. 12. „Meta potrošnja na ploči … odobri ads_read“). Samo čitanje: koliko je potrošeno,
// koliki je limit računa, je li kampanja upaljena, prikazi i klikovi na link. Token s ads_read (Business login, ne istječe)
// je u Vercelu META_ADS_TOKEN, lokalno ~/.config/lakat/meta.env. Oglase pali i gasi samo Petar, ova ploča ništa ne mijenja.
const RACUN = "act_786590556850595";
const API = "https://graph.facebook.com/v27.0";
const STANJE = { ACTIVE: "upaljena", PAUSED: "pauzirana", CAMPAIGN_PAUSED: "pauzirana", IN_PROCESS: "u obradi", WITH_ISSUES: "ima problem", ARCHIVED: "arhivirana", DELETED: "obrisana" };
const cache = new Map();

async function dohvati(put, polja, token) {
  const q = new URLSearchParams(polja);
  const res = await fetch(`${API}/${put}?${q}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok || j.error) throw new Error(`Meta ${res.status}${j.error?.code ? ` #${j.error.code}` : ""}`);
  return j;
}

const danas = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zagreb" }).format(new Date());

// od = YYYY-MM-DD (početak razdoblja na ploči); bez njega samo račun i kampanje.
export async function metaOglasi(od) {
  const token = process.env.META_ADS_TOKEN;
  if (!token) return null;
  const kljuc = od ?? "-";
  const c = cache.get(kljuc);
  if (c && Date.now() - c.t < 5 * 60e3) return c.v;
  try {
    const [racun, kampanje, uvid] = await Promise.all([
      dohvati(RACUN, { fields: "amount_spent,spend_cap,currency,account_status" }, token),
      dohvati(`${RACUN}/campaigns`, { fields: "name,effective_status,start_time,stop_time", limit: "10" }, token),
      od
        ? dohvati(`${RACUN}/insights`, { fields: "spend,impressions,reach,inline_link_clicks", time_range: JSON.stringify({ since: od, until: danas() }) }, token)
        : Promise.resolve(null),
    ]);
    // amount_spent i spend_cap su u centima (Metin format računa); spend iz uvida je u eurima.
    const centi = (x) => (x == null || x === "" ? null : Number(x) / 100);
    const u = uvid?.data?.[0] ?? {};
    const v = {
      potroseno: centi(racun.amount_spent),
      limit: Number(racun.spend_cap) ? centi(racun.spend_cap) : null,
      valuta: racun.currency ?? "EUR",
      kampanje: (kampanje.data ?? []).map((k) => ({ ime: k.name, stanje: STANJE[k.effective_status] ?? k.effective_status?.toLowerCase(), upaljena: k.effective_status === "ACTIVE", do: k.stop_time ?? null })),
      razdoblje: od ? { potroseno: Number(u.spend) || 0, prikazi: Number(u.impressions) || 0, doseg: Number(u.reach) || 0, klikovi: Number(u.inline_link_clicks) || 0 } : null,
    };
    if (cache.size > 20) cache.clear();
    cache.set(kljuc, { t: Date.now(), v });
    return v;
  } catch (e) {
    return { greska: String(e.message || e).slice(0, 100) };
  }
}
