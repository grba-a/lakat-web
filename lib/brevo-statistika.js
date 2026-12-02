// Brevo statistika transakcijskih mailova za /admin (Petar 11. 11., faza 2): samo zbrojevi, ništa o primateljima.
// Isti ključ kao lista čekanja (BREVO_API_KEY, Vercel + .env.local, nikad u repo). Bez ključa vraća null.
export async function mailovi(dana = 30) {
  if (!process.env.BREVO_API_KEY) return null;
  try {
    const res = await fetch(`https://api.brevo.com/v3/smtp/statistics/aggregatedReport?days=${Math.min(90, Math.max(1, dana))}`, {
      headers: { "api-key": process.env.BREVO_API_KEY, accept: "application/json", "User-Agent": "lakat-web/1.0" },
      cache: "no-store",
    });
    if (!res.ok) return { greska: `Brevo ${res.status}` };
    const j = await res.json();
    const n = (k) => Number(j[k] ?? 0);
    return {
      poslano: n("requests"),
      isporuceno: n("delivered"),
      otvoreno: n("uniqueOpens"),
      klikova: n("uniqueClicks"),
      odbijeno: n("hardBounces") + n("softBounces") + n("blocked") + n("invalid"),
      spam: n("spamReports"),
    };
  } catch (e) {
    return { greska: String(e.message || e).slice(0, 100) };
  }
}

// Preostali krediti plana (Petar 2. 12.: Starter 5.000 mailova mjesečno; uzbuna ispod 1.000).
// /v3/account vraća plan[] s credits i endDate; čitamo samo brojke, ništa o primateljima.
export async function brevoKrediti() {
  if (!process.env.BREVO_API_KEY) return null;
  try {
    const res = await fetch("https://api.brevo.com/v3/account", {
      headers: { "api-key": process.env.BREVO_API_KEY, accept: "application/json", "User-Agent": "lakat-web/1.0" },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return { greska: `Brevo ${res.status}` };
    // Mail plan, ne SMS (Codex 2. 12.: i SMS ima sendLimit). endDate zna biti ISO datum ili Unix sekunde.
    const planovi = (await res.json()).plan ?? [];
    const plan = planovi.find((x) => x.type === "subscription" && x.creditsType === "sendLimit") ?? planovi.find((x) => x.type !== "sms" && x.creditsType === "sendLimit");
    const ostalo = Number(plan?.credits);
    if (!plan || !Number.isFinite(ostalo)) return { greska: "Brevo bez mail plana" };
    const kraj = plan.endDate;
    const iso = typeof kraj === "number" || /^\d+$/.test(String(kraj ?? "")) ? new Date(Number(kraj) * 1000).toISOString().slice(0, 10) : /^\d{4}-\d{2}-\d{2}/.test(String(kraj ?? "")) ? String(kraj).slice(0, 10) : null;
    return { ostalo, do: iso };
  } catch (e) {
    return { greska: String(e.message || e).slice(0, 100) };
  }
}
