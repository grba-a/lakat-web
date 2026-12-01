// Instagram @lakat_app za /admin: profil i zadnje objave preko Graph API-ja (token Facebook stranice „LAKAT.").
// Env (Vercel Sensitive + .env.local, nikad u repo): META_PAGE_TOKEN, IG_USER_ID. Dozvole samo za čitanje
// (instagram_basic, pages_show_list, pages_read_engagement) + instagram_manage_insights (Petar 1. 12., token stranice bez isteka):
// doseg po danu, pregledi i klikovi na link za 7 dana, doseg i pregledi po objavi. Uvidi su neobavezni: ako padnu, panel ostaje.
const BASE = "https://graph.facebook.com/v23.0";

// Mala predmemorija po instanci: ključ → { do, podaci }. Greške se ne pamte, pa idući poziv pokuša ponovo.
const memorija = new Map();
async function iliIzMemorije(kljuc, ms, dohvati) {
  const m = memorija.get(kljuc);
  if (m && m.do > Date.now()) return m.podaci;
  const podaci = await dohvati();
  memorija.set(kljuc, { do: Date.now() + ms, podaci });
  return podaci;
}

export function igReady() {
  return Boolean(process.env.META_PAGE_TOKEN && process.env.IG_USER_ID);
}

async function get(path, polja) {
  const q = new URLSearchParams({ fields: polja, access_token: process.env.META_PAGE_TOKEN });
  // Codex 1. 12.: zaglavljen poziv ne smije držati cijeli /admin. Bez Next predmemorije (ona pri osvježavanju u pozadini
  // skida signal pa timeout ne vrijedi); predmemorija je vlastita, u memoriji, 60 s.
  return iliIzMemorije(`p:${path}:${polja}`, 60e3, async () => {
  const res = await fetch(`${BASE}/${path}?${q}`, { cache: "no-store", signal: AbortSignal.timeout(6000) });
  if (!res.ok) {
    const j = await res.json().catch(() => ({}));
    throw new Error(`Instagram ${res.status}: ${(j.error?.message ?? "").slice(0, 120)}`);
  }
  return res.json();
  });
}

async function uvid(path, upit) {
  const q = new URLSearchParams({ ...upit, access_token: process.env.META_PAGE_TOKEN });
  // Uvidi: najviše 4 s po pozivu, pamte se 15 min (16 poziva po učitavanju bez toga, Codex 1. 12.).
  return iliIzMemorije(`u:${path}:${JSON.stringify(upit)}`, 900e3, async () => {
    const res = await fetch(`${BASE}/${path}/insights?${q}`, { cache: "no-store", signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`Instagram uvidi ${res.status}`);
    return (await res.json()).data ?? [];
  });
}

// Vrijednost za dan s end_time = kraj razdoblja, pa je dan = end_time minus 1 dan (po UTC-u).
const danPrije = (t) => new Date(Date.parse(t) - 864e5).toISOString().slice(0, 10);

async function uvidiRacuna(id) {
  const sad = Math.floor(Date.now() / 3600e3) * 3600; // puni sat, da URL (i predmemorija) ostane isti unutar sata
  const [dnevno, tjedan] = await Promise.all([
    uvid(id, { metric: "reach,follower_count", period: "day", since: String(sad - 14 * 86400), until: String(sad) }),
    uvid(id, { metric: "views,accounts_engaged,total_interactions,profile_links_taps", metric_type: "total_value", period: "day", since: String(sad - 7 * 86400), until: String(sad) }).catch(() => []),
  ]);
  const niz = (ime) => (dnevno.find((m) => m.name === ime)?.values ?? []).map((v) => ({ dan: danPrije(v.end_time), v: Number(v.value) || 0 }));
  const zbroj = (ime) => tjedan.find((m) => m.name === ime)?.total_value?.value ?? null;
  const doseg = niz("reach").sort((a, b) => a.dan.localeCompare(b.dan)), novi = niz("follower_count");
  return {
    dani: doseg.map((d) => ({ dan: d.dan, doseg: d.v, novi: novi.find((n) => n.dan === d.dan)?.v ?? 0 })),
    tjedan: { pregledi: zbroj("views"), angazirani: zbroj("accounts_engaged"), interakcije: zbroj("total_interactions"), klikovi: zbroj("profile_links_taps") },
  };
}

async function uvidiObjave(mediji) {
  const parovi = await Promise.all(
    mediji.slice(0, 12).map((m) =>
      uvid(m.id, { metric: "reach,views" })
        .then((d) => [m.id, { doseg: d.find((x) => x.name === "reach")?.values?.[0]?.value ?? null, pregledi: d.find((x) => x.name === "views")?.values?.[0]?.value ?? null }])
        .catch(() => [m.id, null])
    )
  );
  return Object.fromEntries(parovi);
}

export async function instagram() {
  if (!igReady()) return null;
  try {
    const id = process.env.IG_USER_ID;
    const [profil, mediji] = await Promise.all([
      get(id, "username,followers_count,follows_count,media_count"),
      get(`${id}/media`, "caption,media_type,media_product_type,timestamp,like_count,comments_count,permalink").then((r) => r.data ?? []),
    ]);
    const [racun, poObjavi] = await Promise.all([uvidiRacuna(id).catch(() => null), uvidiObjave(mediji).catch(() => ({}))]);
    return {
      profil: { korisnik: profil.username, pratitelji: profil.followers_count, prati: profil.follows_count, objave: profil.media_count },
      objave: mediji.slice(0, 25).map((m) => ({
        id: m.id,
        dan: m.timestamp?.slice(0, 10),
        vrsta: m.media_product_type === "REELS" ? "Reel" : m.media_type === "CAROUSEL_ALBUM" ? "Karusel" : m.media_type === "VIDEO" ? "Video" : "Slika",
        opis: (m.caption ?? "").replace(/\s+/g, " ").slice(0, 70),
        lajkovi: m.like_count ?? 0,
        komentari: m.comments_count ?? 0,
        doseg: poObjavi[m.id]?.doseg ?? null,
        pregledi: poObjavi[m.id]?.pregledi ?? null,
        link: m.permalink,
      })),
      uvidi: racun,
    };
  } catch (e) {
    return { greska: String(e.message || e).slice(0, 160) };
  }
}
