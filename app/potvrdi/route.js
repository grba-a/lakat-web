import { isLive } from "@/lib/launch";
import { korak, potvrdi, uListu } from "@/lib/lista";

// Kolačić s tokenom iz maila: samo onaj tko je kliknuo potvrdu smije poslije upisati svoj kvart (/api/lista/kvart).
// Nakon lansiranja kvarta više nema (KvartRat je skriven), pa se kolačić ne postavlja (privatnost §9, 17. 12.).
const UPIS_COOKIE = "lakat_upis";

// Link iz maila za potvrdu: označi upis potvrđenim, doda kontakt u Brevo listu i vodi na ulaznicu.
export async function GET(request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("t");
  const row = await potvrdi(token).catch(() => null);
  if (!row) return Response.redirect(new URL("/potvrdeno?greska=1", url), 302);
  await uListu(row).catch((e) => console.error("brevo lista", String(e).slice(0, 200)));
  // Kraj lijevka (web_koraci): broji se samo prva potvrda, ne svaki ponovni klik na isti link.
  if (row.novo) await korak("potvrda", row.izvor).catch((e) => console.error("korak", String(e).slice(0, 200)));
  const secure = url.protocol === "https:" ? "; Secure" : "";
  const headers = { Location: new URL(`/potvrdeno?r=${row.ref_kod}`, url).toString() };
  if (!isLive()) headers["Set-Cookie"] = `${UPIS_COOKIE}=${row.token}; Path=/; Max-Age=2592000; HttpOnly; SameSite=Lax${secure}`;
  return new Response(null, { status: 302, headers });
}
