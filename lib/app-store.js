// Verzija, ocjena i broj ocjena za JSON-LD početne, ravno s Appleova javnog iTunes Lookupa (Petar 9. 12.:
// zvjezdice u Googleu samo iz pravih podataka). Sprema se na 6 sati; ako Apple ne odgovori za 1,5 s
// ili vrati nešto čudno, vraća null i stranica ide bez tih polja. Ništa se ne upisuje ručno.
import { APP_STORE_ID } from "./launch";

export async function appStoreInfo() {
  if (!APP_STORE_ID) return null;
  try {
    const res = await fetch(`https://itunes.apple.com/lookup?id=${APP_STORE_ID}&country=hr`, {
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(1500),
    });
    if (!res.ok) return null;
    const app = (await res.json())?.results?.[0];
    if (!app) return null;
    const count = Number(app.userRatingCount);
    const rating = Number(app.averageUserRating);
    const ok = Number.isInteger(count) && count > 0 && rating >= 1 && rating <= 5;
    return {
      version: typeof app.version === "string" && /^[\d.]+$/.test(app.version) ? app.version : null,
      rating: ok ? Math.round(rating * 10) / 10 : null,
      ratingCount: ok ? count : 0,
    };
  } catch {
    return null;
  }
}
