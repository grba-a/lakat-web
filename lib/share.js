import { track } from "@/lib/korak";
import { isLive, isPreorder } from "@/lib/launch";

// Moj osobni kod (?ref=) za „Dovedi pajdaša“: dobijem ga kad se upišem, a /potvrdeno ga potvrdi.
// Svaki gumb „Pošalji ekipi“ ga nosi (Codex referral-kod). Kod pajdaša koji je mene doveo je drugo (referrer()).
const MOJ_REF = "lakat-moj-ref";
const KOD = /^[A-Z2-9]{6}$/;
export function mojRef() {
  try {
    const v = localStorage.getItem(MOJ_REF) || "";
    return KOD.test(v) ? v : "";
  } catch {
    return "";
  }
}
export function spremiMojRef(kod) {
  try {
    if (KOD.test(kod || "")) localStorage.setItem(MOJ_REF, kod);
  } catch {}
}

// „Pošalji ekipi“: sistemsko dijeljenje na mobitelu, inače kopiranje linka.
export async function shareLakat(refKod = mojRef()) {
  const url = refKod ? `${window.location.origin}/?ref=${refKod}` : `${window.location.origin}/?src=share`;
  // Ispravak 5. 11.: u prednarudžbi rezervacije imena na stranici nema, pa tekst zove na prednarudžbu.
  // Nakon lansiranja (1. 12. u 9:00, Codex 27. 11.): tekst više ne kaže „stiže“.
  const text = isLive()
    ? "LAKAT je aplikacija za druženje s ekipom. Sad je na App Storeu. Skini ga i zovi ekipu:"
    : isPreorder()
    ? "LAKAT, aplikacija za druženje s ekipom, stiže 1. 12. u 9 ujutro. Prednaruči ga na App Storeu:"
    : "LAKAT, aplikacija za druženje s ekipom, stiže 1. 12. u 9 ujutro. Rezerviraj svoje @ime:";
  track("share_tap");
  try {
    if (navigator.share) {
      await navigator.share({ title: "LAKAT.", text, url });
      return "shared";
    }
    await navigator.clipboard.writeText(`${text} ${url}`);
    return "copied";
  } catch {
    return "cancel";
  }
}

// Odakle je posjetitelj došao (?src=ig-bio, ig-story, share…), za Brevo atribut IZVOR.
// Osobni kod pajdaša iz linka (?ref=ABC123), za „Dovedi pajdaša“ (w06).
export function referrer() {
  try {
    const q = new URLSearchParams(window.location.search).get("ref");
    if (q && KOD.test(q) && q !== mojRef()) sessionStorage.setItem("lakat-ref", q);
    return sessionStorage.getItem("lakat-ref") || "";
  } catch {
    return "";
  }
}

export function source() {
  try {
    const p = new URLSearchParams(window.location.search);
    // Petar 2. 12.: Instagram bio i Meta oglasi nose utm_source (i utm_content za oglas), ne src.
    const utm = p.get("utm_source") ? [p.get("utm_source"), p.get("utm_content")].filter(Boolean).join("-") : "";
    // Čisti link u biu (Petar 2. 12.): Instagramov i Facebookov preglednik se predstavljaju u user agentu.
    const ua = navigator.userAgent || "";
    // Čisti linkovi u biu svih mreža (Petar 22. 12.: bez ?utm_source u biu): mreža iz ugrađenog preglednika, a ako
    // ga nema (YouTube otvara Safari), iz stranice s koje je došao. Samo kad izvor još nije spremljen.
    let s = "";
    try {
      s = new URL(document.referrer).hostname;
    } catch {}
    // Prvo preglednik aplikacije (točniji), tek onda referrer (Codex 22. 12.).
    const poUa = /Instagram/.test(ua) ? "instagram" : /FBAN|FBAV|FB_IAB/.test(ua) ? "facebook" : /musical_ly|BytedanceWebview|TikTok/i.test(ua) ? "tiktok" : "";
    const poRef = /(^|\.)instagram\.com$/.test(s)
      ? "instagram"
      : /(^|\.)(facebook\.com|fb\.com|fb\.me)$/.test(s)
        ? "facebook"
        : /(^|\.)tiktok\.com$/.test(s)
          ? "tiktok"
          : /(^|\.)(youtube\.com|youtu\.be)$/.test(s)
            ? "youtube"
            : "";
    const app = poUa || poRef;
    // ref (pajdašev kod) ostaje u adresi i nakon čišćenja: „pajdas“ samo za novi kod, ne za isti pročitan ponovno,
    // da ne prebriše izvor iz UTM-a s kojim je stigao (Codex 22. 12.). Novi kod u istoj sesiji je novi dolazak.
    const spremljen = sessionStorage.getItem("lakat-src");
    const ref = p.get("ref") || "";
    const noviRef = Boolean(ref) && sessionStorage.getItem("lakat-src-ref") !== ref;
    if (ref) sessionStorage.setItem("lakat-src-ref", ref.slice(0, 20));
    const q = p.get("src") || utm || (noviRef ? "pajdas" : "") || (spremljen ? "" : app);
    if (q) sessionStorage.setItem("lakat-src", q.slice(0, 40));
    return sessionStorage.getItem("lakat-src") || "direkt";
  } catch {
    return "direkt";
  }
}

// Čista adresa (Petar 22. 12., prijedlozi /linkovi „cista-adresa“: Da): kad je izvor spremljen u sesiju, oznake
// izvora (utm_*, src) maknu se iz adrese, pa link koji netko kopira i pošalje dalje ne nosi tuđi izvor.
// ref ostaje: obrazac ga čita kasnije (referrer()). Bez spremljenog izvora (sessionStorage blokiran) adresa ostaje.
const oznaka = (k) => k === "src" || k.startsWith("utm_");
export function zapamtiIzvor() {
  source();
  try {
    const u = new URL(window.location.href);
    const kljucevi = [...u.searchParams.keys()].filter(oznaka);
    if (!kljucevi.length || !sessionStorage.getItem("lakat-src")) return;
    kljucevi.forEach((k) => u.searchParams.delete(k));
    // null, ne history.state: tako Next.js router sinkronizira useSearchParams (docs linking-and-navigating, Codex 22. 12.).
    window.history.replaceState(null, "", u.pathname + u.search + u.hash);
  } catch {}
}
