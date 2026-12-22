// Lansiranje: 1. 12. 2026. u 9:00 po zagrebačkom vremenu (CET = UTC+1).
// Petar, 2026-10-04: nula je bila u podne. 22. 11. (artifact SUNFEC): App Store pušta prednarudžbu 2026-12-01T08:00Z,
// pa web prelazi u 9:00. 27. 11. Petar: u 9:00 idu i mail listi i push; samo Instagram oglas ostaje u 12:00.
// Tada timer nestaje i dolaze store gumbi.
export const LAUNCH = Date.UTC(2026, 11, 1, 8, 0, 0);

// Sat za provjeru prijelaza (lansiranje-store): LAKAT_NOW=2026-12-01T08:00:05Z glumi to vrijeme na serveru.
// Na produkciji se ignorira, pa ga nitko ne može slučajno ostaviti uključenog.
export function nowMs() {
  const fake = process.env.VERCEL_ENV !== "production" && process.env.LAKAT_NOW;
  const t = fake ? Date.parse(fake) : NaN;
  return Number.isFinite(t) ? t : Date.now();
}

// LAKAT_FORCE_LIVE=1 u .env.local prikaže stanje nakon lansiranja (samo za provjeru).
export function isLive(now = nowMs()) {
  if (process.env.LAKAT_FORCE_LIVE === "1") return true;
  return now >= LAUNCH;
}

export function remaining(now = nowMs()) {
  const s = Math.max(0, Math.floor((LAUNCH - now) / 1000));
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

export const INSTAGRAM = "https://www.instagram.com/lakat_app";

// Link na App Store dolazi tek kad listing postoji (Petar ga upiše u Vercel env, pa redeploy).
export const APP_STORE = process.env.NEXT_PUBLIC_APP_STORE_URL || "";
// Za Appleov Smart App Banner (w23): broj iz App Store linka (…/id1234567890).
// Prednarudžba (Petar, 5. 11. 2026.): 1.0 je na App Storeu kao pre-order do 1. 12. Kad je link upisan, a lansiranje još nije,
// gumbi vode na App Store („Prednaruči"), odbrojavanje ostaje, lista čekanja ostaje za Android.
export function isPreorder(now = nowMs()) {
  return !isLive(now) && Boolean(APP_STORE);
}
export const APP_STORE_ID = (APP_STORE.match(/id(\d+)/) || [])[1] || "";

// Android na Google Playu (Petar 22. 12., prijedlozi /linkovi „android-play“: Da). Pali se kad je Android javan:
// NEXT_PUBLIC_ANDROID_PLAY=1 u Vercelu i novi deploy, kao LAKAT_12. referrer nosi UTM, pa Play Console pokazuje
// instalacije po izvoru (Acquisition → UTM).
export const ANDROID_PLAY = process.env.NEXT_PUBLIC_ANDROID_PLAY === "1";
export function playLink(izvor, sadrzaj) {
  const ref = `utm_source=${izvor}&utm_medium=web&utm_content=${sadrzaj}`;
  return `https://play.google.com/store/apps/details?id=com.grbaa.lakat&referrer=${encodeURIComponent(ref)}`;
}
// App Store kampanjski link (w23): pt je Appleov token davatelja iz App Store Connecta.
export function storeLink(ct) {
  if (!APP_STORE) return "";
  const u = new URL(APP_STORE);
  if (process.env.NEXT_PUBLIC_APP_STORE_PT) u.searchParams.set("pt", process.env.NEXT_PUBLIC_APP_STORE_PT);
  u.searchParams.set("ct", ct);
  return u.toString();
}

// 1.1 (Petar, 5. 11. 2026., kartica „kad"): sve o funkcijama iz 1.1 je napravljeno, ali se crta tek kad Apple odobri 1.1.
// Lokalno ga pali NEXT_PUBLIC_LAKAT_11=1 u .env.local; na produkciju ide s istom varijablom i novim deployem.
export const LAKAT_11 = process.env.NEXT_PUBLIC_LAKAT_11 === "1";

// 1.2 (Petar 2. 12. „da“): novosti iz 1.2 na webu tek kad Petar pusti 1.2 u App Storeu. Isto kao 1.1:
// NEXT_PUBLIC_LAKAT_12=1 u Vercel i novi deploy istog dana. Tekst je Petrov odobreni „Što je novo“ (lakat-ios-1-2,
// docs/predaja-1-2/tekstovi-odobreni.json), ništa preko toga.
export const LAKAT_12 = process.env.NEXT_PUBLIC_LAKAT_12 === "1";

// 1.3 (pušten 15. 12. 2026. u 21:41, postupno): „Novo u 1.3“ iz Petrovog odobrenog „Što je novo“ (lakat-ios-1-3,
// docs/predaja-1-3/tekstovi-odobreni-1-3.json). Upaljeno bez Vercel varijable jer je 1.3 već vani;
// NEXT_PUBLIC_LAKAT_13=0 ga gasi.
export const LAKAT_13 = process.env.NEXT_PUBLIC_LAKAT_13 !== "0";

// Prvo zvono (prvi „Sad ili nikad“, petak 4. 12.): traka stoji do kraja tog dana po zagrebačkom vremenu (CET).
export const PRVO_ZVONO_KRAJ = Date.UTC(2026, 11, 4, 23, 0, 0);
export function prvoZvonoDolazi(now = nowMs()) {
  return now < PRVO_ZVONO_KRAJ;
}

// Doček s Kriglom (In-App Event 6841909674, Apple odobrio 2. 12.; Petar: „staviti nakon Prvog zvona“): traka na početnoj
// od kraja Prvog zvona do kraja eventa, 1. 1. 2027. u 03:00 po Zagrebu (02:00Z, kao event u App Storeu).
export const DOCEK_KRAJ = Date.UTC(2027, 0, 1, 2, 0, 0);
export function docekDolazi(now = nowMs()) {
  return now >= PRVO_ZVONO_KRAJ && now < DOCEK_KRAJ;
}

// Veliki red na ulaznici (/potvrdeno i /api/ulaznica): prije lansiranja datum, poslije što ulaznica znači (Codex 17. 12.).
export function naslovUlaznice(platforma, now = nowMs()) {
  if (!isLive(now)) return "1. 12. · 9:00";
  return platforma === "android" ? "Android lista" : "LAKAT je vani";
}
