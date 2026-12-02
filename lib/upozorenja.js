// Uzbune /admin ploče: iz već dohvaćenih podataka izračuna što ne štima.
// Razine: kriticno (app ili baza ne radi), vazno (treba pogledati danas), info (zanimljivo).
// Isti popis kasnije koristi i cron koji šalje mail i push (docs/PLAN-ADMIN.md).
const MB = 1024 * 1024;

export function provjere({ pregled, asc, baza, cronovi, brevo, stroj, oglasi, promet }) {
  const u = [];
  const dodaj = (razina, kljuc, naslov, detalj) => u.push({ razina, kljuc, naslov, detalj });

  if (pregled?.greska) dodaj("kriticno", "baza-pregled", "Brojke aplikacije se ne učitavaju", pregled.greska);
  if (baza?.greska) dodaj("kriticno", "baza-zdravlje", "Baza ne odgovara", baza.greska);
  if (asc?.greska) dodaj("vazno", "apple-kljuc", "Apple ključ ne radi", asc.greska);

  const p = pregled?.podaci;
  const b = baza?.podaci;

  if (b) {
    const udio = b.spajanja_max ? b.spajanja / b.spajanja_max : 0;
    if (udio >= 0.8) dodaj("vazno", "baza-spajanja", "Baza blizu limita spajanja", `${b.spajanja} od ${b.spajanja_max}`);
    if (b.najduzi_upit_s >= 60) dodaj("vazno", "baza-spori-upit", "Spori upit u bazi", `traje ${b.najduzi_upit_s} s`);
    if (b.admin_promasaji_1h >= 5) dodaj("vazno", "admin-pogadanje", "Netko pogađa admin šifru", `${b.admin_promasaji_1h} promašaja u zadnjem satu`);
    if (b.cache_pct != null && Number(b.cache_pct) < 95) dodaj("info", "baza-cache", "Baza čita s diska", `cache ${String(b.cache_pct).replace(".", ",")} %`);
  }

  if (p) {
    const z = p.zdravlje ?? {};
    if (z.push_greske >= 10 && z.push_greske > 3 * (z.push_greske_prije || 0))
      dodaj("vazno", "push-greske", "Skok push grešaka", `${z.push_greske} u ${p.dana} d (prije ${z.push_greske_prije ?? 0})`);
    if (p.moderacija?.cekaju > 0) dodaj("vazno", "prijave", "Prijava čeka tvoju odluku", `${p.moderacija.cekaju} otvorenih`);
    const dau = p.kpi?.dau;
    // Samo za tjedan i dulje: „Danas“ uspoređuje dan koji još traje s cijelim jučer (2. 12.).
    if (dau && p.dana >= 7 && Number(dau.prije) >= 4 && Number(dau.sad) < 0.5 * Number(dau.prije))
      dodaj("vazno", "pad-aktivnih", "Nagli pad aktivnih", `${String(dau.sad).replace(".", ",")} / dan prema ${String(dau.prije).replace(".", ",")}`);
  }

  // Cronovi (lib/cronovi.js): posao koji pada ili kasni. „Čeka“ (još se nije javio, npr. prije deploya) nije uzbuna.
  for (const r of cronovi?.redovi ?? []) {
    if (r.stanje === "pada") dodaj("vazno", `cron-pada-${r.posao}`, `Posao pada: ${r.ime}`, r.greska || "zadnja vožnja nije uspjela");
    if (r.stanje === "kasni") dodaj("vazno", `cron-kasni-${r.posao}`, `Posao kasni: ${r.ime}`, r.svaki ? `trebao bi raditi ${r.svaki}` : "dugo se nije javio");
  }
  if (cronovi?.http?.greske >= 5) dodaj("info", "http-greske", "Pozivi iz baze padaju", `${cronovi.http.greske} u 24 h`);

  // Brevo Starter: 5.000 mailova mjesečno (Petar 2. 12.). Ispod 1.000 vrijeme je za veći plan ili čekanje novog mjeseca.
  if (brevo?.ostalo != null && brevo.ostalo < 1000)
    dodaj(brevo.ostalo < 200 ? "kriticno" : "vazno", "brevo-krediti", "Brevo ostaje bez mailova", `${brevo.ostalo} do ${brevo.do ?? "kraja mjeseca"}`);

  // Supabase stroj (lib/supabase-metrike.js): opterećenje 5 min prema broju jezgri, RAM, disk baze.
  if (stroj && !stroj.greska) {
    if (stroj.cpu >= 100) dodaj("vazno", "stroj-cpu", "Baza je preopterećena", `opterećenje ${stroj.cpu} % (${stroj.jezgre} jezgre)`);
    if (stroj.ram >= 92) dodaj("vazno", "stroj-ram", "Bazi ponestaje RAM-a", `${stroj.ram} % zauzeto`);
    if (stroj.disk >= 85) dodaj("vazno", "stroj-disk", "Disk baze se puni", `${stroj.disk} % zauzeto`);
  }

  // Meta oglasi (lib/meta-oglasi.js): račun blizu svog limita potrošnje (80 € za lansiranje, Petar 30. 11.).
  if (oglasi && !oglasi.greska && oglasi.limit && oglasi.potroseno >= 0.9 * oglasi.limit)
    dodaj("vazno", "meta-limit", "Meta oglasi blizu limita", `${oglasi.potroseno} od ${oglasi.limit} ${oglasi.valuta}`);

  // Supabase savjetnik sigurnosti (lib/supabase-promet.js): samo razina ERROR; upozorenja su na ploči, bez uzbune.
  if (promet?.savjetnik?.greske > 0)
    dodaj("vazno", "savjetnik-sigurnost", "Supabase javlja sigurnosnu grešku", `${promet.savjetnik.greske}: ${promet.savjetnik.nazivi.join(", ")}`);

  // Loša recenzija (1–2★) u zadnjih 48 h: jedna uzbuna po recenziji, sama se zatvori nakon 48 h.
  for (const r of asc?.recenzije?.zadnje ?? []) {
    if (r.ocjena <= 2 && r.kad && Date.now() - Date.parse(r.kad) < 48 * 3600e3)
      dodaj("vazno", `recenzija-${r.id}`, `Recenzija ${r.ocjena}★ · odgovori danas`, [r.zemlja, r.naslov].filter(Boolean).join(" · "));
  }

  const st = asc?.verzija?.stanje;
  if (st === "REJECTED" || st === "METADATA_REJECTED" || st === "INVALID_BINARY")
    dodaj("kriticno", "apple-odbijeno", "Apple je odbio verziju", `${asc.verzija.verzija}: ${st}`);
  if (st === "PENDING_DEVELOPER_RELEASE") dodaj("vazno", "apple-ceka", "Verzija čeka tvoje puštanje", asc.verzija.verzija);

  const red = { kriticno: 0, vazno: 1, info: 2 };
  return u.sort((a, c) => red[a.razina] - red[c.razina]);
}

export const mb = (b) => {
  if (b == null) return "—";
  if (b >= 1024 * MB) return `${(b / (1024 * MB)).toFixed(2).replace(".", ",")} GB`;
  if (b >= MB) return `${Math.round(b / MB)} MB`;
  return `${Math.max(1, Math.round(b / 1024))} kB`;
};
