// Zdravlje Supabase poslužitelja (Petar 2. 12. „što kvalitetnije i detaljnije podatke“): Supabaseov Prometheus endpoint
// s istim tajnim ključem koji web već ima, bez novog ključa. Čitamo samo brojke stroja: opterećenje, RAM, disk, spajanja.
// Promet (zahtjevi po danu) i savjetnik sigurnosti su u lib/supabase-promet.js (pristupni token, samo čitanje).
let spremljeno = null;

function vrijednosti(tekst, ime, uvjet = () => true) {
  const out = [];
  for (const red of tekst.split("\n")) {
    if (!red.startsWith(ime + "{") && !red.startsWith(ime + " ")) continue;
    const oznake = red.slice(ime.length, red.lastIndexOf(" "));
    if (!uvjet(oznake)) continue;
    out.push(Number(red.slice(red.lastIndexOf(" ") + 1)));
  }
  return out;
}

export async function supabaseMetrike() {
  if (spremljeno && Date.now() - spremljeno.t < 60e3) return spremljeno.v;
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  try {
    const res = await fetch(`${url}/customer/v1/privileged/metrics`, {
      headers: { Authorization: `Basic ${Buffer.from(`service_role:${key}`).toString("base64")}` },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return { greska: `Supabase metrike ${res.status}` };
    const t = await res.text();
    const jezgre = vrijednosti(t, "node_cpu_seconds_total", (o) => o.includes('mode="idle"')).length || 1;
    const [opterecenje] = vrijednosti(t, "node_load5");
    const [ramUkupno] = vrijednosti(t, "node_memory_MemTotal_bytes");
    const [ramSlobodno] = vrijednosti(t, "node_memory_MemAvailable_bytes");
    const [diskUkupno] = vrijednosti(t, "node_filesystem_size_bytes", (o) => o.includes('mountpoint="/data"'));
    const [diskSlobodno] = vrijednosti(t, "node_filesystem_avail_bytes", (o) => o.includes('mountpoint="/data"'));
    // Spajanja: zbroj po svim bazama osim predložaka; prvi red ovisi o redoslijedu (Codex 2. 12. r2).
    const poBazama = vrijednosti(t, "pg_stat_database_num_backends", (o) => !/datname="template/.test(o));
    const spajanja = poBazama.length ? poBazama.reduce((a, b) => a + b, 0) : NaN;
    const pct = (a, b) => (Number.isFinite(a) && b ? Math.round((a / b) * 100) : null);
    const v = {
      cpu: pct(opterecenje, jezgre),
      jezgre,
      ram: pct(ramUkupno - ramSlobodno, ramUkupno),
      ramUkupno,
      disk: pct(diskUkupno - diskSlobodno, diskUkupno),
      diskUkupno,
      spajanja: Number.isFinite(spajanja) ? spajanja : null,
    };
    spremljeno = { t: Date.now(), v };
    return v;
  } catch (e) {
    return { greska: String(e.message || e).slice(0, 100) };
  }
}
