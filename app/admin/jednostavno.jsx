// Jednostavna ploča (Petar 2. 12., artifact 8qTFggceK9UAEXcuh2THWa „raspored“ Da): šest blokova redom kojim se odlučuje,
// sve ostalo je u zatvorenim Detaljima. SAMO ZBROJEVI, bez testnih i demo računa (docs/supabase-admin17.sql).
import { Kartica, Plocica, Plocice, Trake, broj, datum } from "./ui";
import { GrafPoDanu, IGRE, Promjena, Uzbune } from "./odjeljci";
import { Tablica } from "./tablica";
import { LinkoviKartica } from "./linkovi";

export const STANJA = {
  PREORDER_READY_FOR_SALE: "Prednarudžba",
  READY_FOR_SALE: "U trgovini",
  WAITING_FOR_REVIEW: "Čeka pregled",
  IN_REVIEW: "U pregledu",
  PENDING_DEVELOPER_RELEASE: "Čeka tvoje puštanje",
  REJECTED: "Odbijeno",
  PREPARE_FOR_SUBMISSION: "Priprema",
};

const zarez = (n) => String(n).replace(".", ",");
// „iOS 18 · Android 3“ (admin19); manje od 3 ljudi dolazi kao null i piše se „< 3“. Bez admin19 → null (stari tekst).
const poPlatformi = (d) => (d ? `iOS ${d.ios == null ? "< 3" : broj(d.ios)} · Android ${d.android == null ? "< 3" : broj(d.android)}` : null);
const sumaOd = (dani, od, polje) => (dani ?? []).filter((d) => d.dan >= od).reduce((s, d) => s + (Number(d[polje]) || 0), 0);

function Blok({ id, rb, naslov, desno, children }) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-3" aria-labelledby={`${id}-n`}>
      <header className="flex items-baseline justify-between gap-3 border-b border-[color:var(--a-line)] pb-2">
        <h2 id={`${id}-n`} className="num text-[1.6rem] uppercase leading-none">
          <span className="mono mr-2 align-middle text-[11px] text-[color:var(--a-mute)]">{rb}</span>
          {naslov}
          <span className="up">.</span>
        </h2>
        {desno && <span className="mono text-right text-[10.5px] normal-case text-[color:var(--a-mute)]">{desno}</span>}
      </header>
      {children}
    </section>
  );
}

// Android zatvoreni test (docs/supabase-admin19.sql, Petar 11. 12. „test“ Da): jedan redak u „Treba tebe“.
// Google traži ≥ 12 prijavljenih 14 dana zaredom. Dan = koliko je zadnjih uzastopnih upisanih dana imalo ≥ 12 (procjena;
// presudna je Play konzola).
// Ide u popis na ploči, NE u provjere(), pa ga /admin/provjera nikad ne šalje. Upis stariji od 1 dana = upozorenje „nije upisano N dana“.
export const ANDROID_TEST_PRAG = 12;
export const ANDROID_TEST_DANA = 14;
export function androidTestRedak(niz, danas) {
  // Upis s budućim datumom (tipfeler) ne smije gurati brojanje (Codex r1 Low).
  const redovi = (niz ?? [])
    .filter((r) => r?.dan && r.dan <= (danas ?? "") && Number.isFinite(Number(r.prijavljeni)))
    .sort((a, b) => (a.dan < b.dan ? -1 : 1));
  const zadnji = redovi.at(-1);
  if (!zadnji || !danas) return null;
  const dana = (a, b) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 864e5);
  // Petar 17. 12. (ploča brenda, „admin-android“ Da): red više ne nestaje. Bez upisa > 1 dan kaže koliko dugo nije upisan,
  // jer je nestali red izgledao kao „test gotov“. Kad Android izađe u produkciju, red se makne u kodu.
  const bez = dana(zadnji.dan, danas);
  if (bez > 1) {
    return {
      kljuc: "android-test",
      razina: "vazno",
      naslov: `Android test: nije upisano ${bez} dana`,
      detalj: `zadnji upis ${datum(zadnji.dan)}: ${zadnji.prijavljeni} prijavljenih${zadnji.popis != null ? ` · popis ${zadnji.popis}` : ""} · upiši broj iz Play konzole`,
    };
  }
  let niz12 = 0;
  for (let i = redovi.length - 1; i >= 0; i--) {
    const r = redovi[i];
    if (Number(r.prijavljeni) < ANDROID_TEST_PRAG) break;
    if (i < redovi.length - 1 && dana(r.dan, redovi[i + 1].dan) !== 1) break;
    niz12++;
  }
  const n = Number(zadnji.prijavljeni);
  const popis = zadnji.popis != null ? ` · popis ${zadnji.popis}` : "";
  const upisano = ` · upisano ${datum(zadnji.dan)}`;
  if (n < ANDROID_TEST_PRAG) {
    return {
      kljuc: "android-test",
      razina: "vazno",
      naslov: `Android test: ${n}/${ANDROID_TEST_PRAG} prijavljenih`,
      detalj: `dan 0 od ${ANDROID_TEST_DANA}${popis}${upisano}`,
    };
  }
  // Ploča nikad ne kaže „gotovo“ (Codex r1 Medium): dnevni zbroj ne dokazuje da je istih 12 ostalo 14 dana,
  // pa o produkciji odlučuje Play konzola. Nakon 14 dana redak samo kaže da je vrijeme pogledati tamo.
  const dan = Math.min(niz12, ANDROID_TEST_DANA);
  return {
    kljuc: "android-test",
    razina: "info",
    naslov: `Android test: dan ${dan} od ${ANDROID_TEST_DANA}`,
    detalj: niz12 >= ANDROID_TEST_DANA ? `${n} prijavljenih · pogledaj u Play konzoli smiješ li prijaviti produkciju${upisano}` : `${n} prijavljenih${popis}${upisano}`,
  };
}

export function TrebaTebe({ uzbune }) {
  return (
    <Blok id="treba-tebe" rb="01" naslov="Treba tebe" desno={uzbune.length ? `${uzbune.length} ${uzbune.length === 1 ? "stvar" : "stvari"}` : null}>
      <Uzbune popis={uzbune} />
    </Blok>
  );
}

export function Danas({ p, gl, por, niz, danas, plat }) {
  const g = gl?.podaci;
  const hr = por?.drustvene?.find((x) => x.zemlja === "hr");
  const ostale = (por?.drustvene ?? []).filter((x) => x.zemlja !== "hr" && x.mjesto);
  // Najbolje mjesto u zadnjih 7 kalendarskih dana (Zagreb) iz admin_poredak; stariji dani ne ulaze (Codex 2. 12. r2).
  const prije7 = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zagreb" }).format(new Date(Date.parse(`${danas}T12:00:00Z`) - 6 * 864e5));
  const tjedan = (niz?.podaci ?? []).filter((x) => x.zemlja === "hr" && x.ljestvica === "drustvene" && x.najbolje != null && x.dan >= prije7 && x.dan <= danas);
  const najbolje = tjedan.length ? Math.min(...tjedan.map((x) => x.najbolje)) : null;
  return (
    <Blok id="danas" rb="02" naslov="Danas">
      <Plocice>
        <Plocica i={0} oznaka="Aktivni danas" vrijednost={broj(p.ukupno?.aktivni_danas)} ton="up" ispod={poPlatformi(plat?.podaci?.danas) ?? "otvorili app, rundu, igru ili reakciju"} />
        <Plocica i={1} oznaka="Vani sad" vrijednost={broj(p.ukupno?.vani_sad)} ispod="upaljen „Vani sam“" />
        <Plocica
          i={2}
          oznaka="S ekipom, tjedan"
          vrijednost={broj(g?.do_danas)}
          ispod={g ? <span>izlazaka · <Promjena sad={g.do_danas} prije={g.do_danas_prije} /></span> : "—"}
        />
        <Plocica
          i={3}
          oznaka="App Store HR"
          vrijednost={hr?.mjesto ? `#${hr.mjesto}` : por?.greska ? "—" : `> ${hr?.od ?? 200}`}
          ton={hr?.mjesto && hr.mjesto <= 10 ? "up" : undefined}
          ispod={
            por?.greska
              ? por.greska
              : ["Društvene mreže", por?.staro ? "zadnje mjerenje" : null, najbolje ? `najbolje 7 d #${najbolje}` : null, por?.svePlatformeHr?.mjesto ? `sve aplikacije #${por.svePlatformeHr.mjesto}` : null, ...ostale.map((x) => `${x.ime} #${x.mjesto}`)]
                  .filter(Boolean)
                  .join(" · ")
          }
        />
      </Plocice>
    </Blok>
  );
}

export function Rast({ p, nz, mjera, asc, izvori, od, oznaka }) {
  const k = p.kpi ?? {};
  const web = Object.fromEntries((p.web ?? []).map((w) => [w.korak, w.broj]));
  const l = p.lijevak ?? {};
  const pz = asc?.preuzimanja;
  const preuzeli = pz?.ok ? sumaOd(pz.dani, od, "narudzbe") : null;
  // Apple daje najviše 30 dana unatrag (lib/asc.js); kad razdoblje počinje ranije, broj je samo za zadnjih 30 d.
  const odreziano = pz?.ok && (pz.dani?.length ?? 0) >= 30 && pz.dani[0].dan > od;
  return (
    <Blok id="rast" rb="03" naslov="Rast" desno={oznaka}>
      <Plocice>
        <Plocica i={0} oznaka="Novi profili" vrijednost={broj(k.novi?.sad)} ton="up" ispod={<Promjena sad={k.novi?.sad} prije={k.novi?.prije} />} />
        <Plocica i={1} oznaka="Aktivni ljudi" vrijednost={broj(k.aktivni?.sad)} ispod={<Promjena sad={k.aktivni?.sad} prije={k.aktivni?.prije} />} />
        <Plocica i={2} oznaka="Preuzeli (Apple)" vrijednost={broj(preuzeli)} ispod={odreziano ? "samo zadnjih 30 d, Apple kasni dan" : "prva preuzimanja, Apple kasni dan"} />
        <Plocica i={3} oznaka="Nova pajdaštva" vrijednost={broj(k.pajdastva?.sad)} ispod={<Promjena sad={k.pajdastva?.sad} prije={k.pajdastva?.prije} />} />
      </Plocice>
      {p.dana > 1 && (
        <Kartica id="graf-po-danu" naslov="Po danu" pod="Puna linija = sad, isprekidana = isto razdoblje prije. Dodirni dan za detalje.">
          <GrafPoDanu p={p} niz={nz} mjera={mjera} />
        </Kartica>
      )}
      <div className="grid gap-3 md:grid-cols-2">
        <Kartica id="put" naslov="Put do prve runde" pod="Svaki korak iz svog izvora (web, Apple, app), pa nisu ista skupina ljudi.">
          <Trake
            redovi={[
              { k: "Posjet webu", v: web.posjet ?? 0 },
              { k: "Klik na App Store", v: web.app_store ?? 0 },
              ...(preuzeli == null ? [] : [{ k: "Preuzeli (Apple)", v: preuzeli }]),
              { k: "Registracija", v: l.registracija ?? 0 },
              { k: "Prva runda", v: l.prva_runda ?? 0 },
              { k: "Prvi pajdaš", v: l.prvi_pajdas ?? 0 },
            ]}
          />
        </Kartica>
        <Kartica id="izvori" naslov="Odakle dolaze" pod={`Web od ${datum(od)}: src ili utm_source (+ utm_content). Manje od 3 ide u „ostalo“.`}>
          {izvori?.greska ? (
            <p className="mono text-[11px] normal-case text-[color:var(--a-mute)]">{izvori.greska}</p>
          ) : (izvori?.podaci ?? []).length ? (
            <Tablica naziv="izvori" stupci={["Izvor", "Posjet", "App Store"]} redovi={izvori.podaci.map((x) => [x.izvor, broj(x.posjet), broj(x.app_store)])} />
          ) : (
            <p className="mono text-[11px] normal-case text-[color:var(--a-mute)]">Još nema posjeta s oznakom izvora.</p>
          )}
        </Kartica>
        <LinkoviKartica web={web} />
      </div>
    </Blok>
  );
}

export function StoRade({ p, oznaka }) {
  const k = p.kpi ?? {};
  const z = p.znacajke ?? {};
  const b = p.bodovi ?? {};
  const kupnje = (b.kupnje ?? []).reduce((s, x) => s + (Number(x.broj) || 0), 0);
  const igra = (p.igre ?? []).find((g) => g.partije != null);
  // Odaziv na zvono (Petar 1. 12. „zvono“ Da): runde „Sad ili nikad“ prema poslanim zvonima u razdoblju.
  const zvona = (p.puls ?? []).find((x) => x.kljuc === "push.poslano.sad_ili_nikad")?.broj ?? null;
  const odaziv = z.sad_ili_nikad != null && zvona ? Math.round((z.sad_ili_nikad / zvona) * 100) : null;
  const radnje = { app: "Otvorio app", runda: "Objavio rundu", igra: "Igrao", reakcija: "Reagirao", komentar: "Komentirao" };
  return (
    <Blok id="sto-rade" rb="04" naslov="Što rade" desno={oznaka}>
      <Plocice>
        <Plocica i={0} oznaka="Runde" vrijednost={broj(k.runde?.sad)} ton="up" mala ispod={<Promjena sad={k.runde?.sad} prije={k.runde?.prije} />} />
        <Plocica i={1} oznaka="Sad ili nikad" vrijednost={z.sad_ili_nikad == null ? "< 3" : broj(z.sad_ili_nikad)} mala ispod={odaziv != null ? `rundi · ${odaziv} % od ${broj(zvona)} zvona` : "rundi na zvono"} />
        <Plocica i={2} oznaka="Partije" vrijednost={broj(k.partije?.sad)} mala ispod={igra ? `najviše ${IGRE[igra.igra] ?? igra.igra} (${broj(igra.partije)})` : "—"} />
        <Plocica i={3} oznaka="Dućan" vrijednost={broj(kupnje)} mala ispod={`kupnji · ${broj(b.potroseno)} aura potrošeno`} />
      </Plocice>
      <Kartica id="radnje" naslov="Koliko ljudi što radi" pod="Različiti ljudi koji su to barem jednom napravili u razdoblju.">
        <Trake
          redovi={Object.entries(p.aktivni_po_radnji ?? {})
            .map(([key, v]) => ({ k: radnje[key] ?? key, v }))
            .sort((a, c) => c.v - a.v)}
        />
      </Kartica>
    </Blok>
  );
}

export function VaniONama({ ig, asc, mo, oznaka }) {
  const t = ig?.uvidi?.tjedan;
  const zadnji = ig?.uvidi?.dani?.at(-1);
  const r = asc?.recenzije;
  const v = asc?.verzija;
  return (
    <Blok id="vani" rb="05" naslov="Vani o nama" desno={v?.ok ? `App Store ${v.verzija}: ${STANJA[v.stanje] ?? v.stanje ?? "—"}` : null}>
      <Plocice>
        <Plocica i={0} oznaka="IG pratitelji" vrijednost={ig?.profil ? broj(ig.profil.pratitelji) : "—"} mala ispod={ig?.greska ? "Instagram se ne javlja" : `${broj(ig?.profil?.objave)} objava`} />
        <Plocica i={1} oznaka="IG pregledi, 7 d" vrijednost={broj(t?.pregledi)} mala ispod={zadnji ? `doseg jučer ${broj(zadnji.doseg)}` : "—"} />
        <Plocica i={2} oznaka="IG klik, 7 d" vrijednost={broj(t?.klikovi)} mala ispod="Instagramov broj" />
        <Plocica
          i={3}
          oznaka="App Store ocjena"
          vrijednost={r?.ok && r.prosjek ? `${zarez(Math.round(r.prosjek * 10) / 10)} ★` : "—"}
          mala
          ispod={r?.ok ? `${broj(r.ukupno)} recenzija` : r?.greska ?? "—"}
        />
      </Plocice>
      {mo && <MetaOglasi mo={mo} oznaka={oznaka} />}
      {(r?.zadnje ?? []).length > 0 && (
        <Kartica id="recenzije" naslov="Zadnje recenzije" pod="App Store, bez imena autora. 1–2★ u zadnjih 48 h diže uzbunu.">
          <ul className="mono flex flex-col text-[11.5px] normal-case">
            {r.zadnje.slice(0, 5).map((x) => (
              <li key={x.id} className="flex flex-wrap items-baseline gap-x-3 border-b border-[color:var(--a-line)] py-2 last:border-0">
                <b style={{ color: x.ocjena <= 2 ? "var(--a-alarm)" : x.ocjena === 3 ? "var(--a-warn)" : "var(--a-live)" }}>{"★".repeat(x.ocjena ?? 0)}</b>
                <span className="min-w-0 flex-1">{x.naslov || "bez naslova"}</span>
                <span className="text-[color:var(--a-mute)]">
                  {x.zemlja ?? ""} {x.kad ? datum(x.kad) : ""}
                </span>
              </li>
            ))}
          </ul>
        </Kartica>
      )}
    </Blok>
  );
}

// Meta oglasi: samo čitanje (lib/meta-oglasi.js). Oglase pali i gasi Petar u Ads Manageru.
function MetaOglasi({ mo, oznaka }) {
  if (mo.greska) return <p className="mono text-[11px] normal-case text-[color:var(--a-mute)]">Meta oglasi se ne javljaju ({mo.greska}).</p>;
  const eur = (n) => (n == null ? "—" : `${zarez(Math.round(n * 100) / 100)} €`);
  const k = mo.kampanje?.[0];
  const r = mo.razdoblje;
  const stavke = [
    ["Potrošeno", mo.limit ? `${eur(mo.potroseno)} / ${eur(mo.limit)}` : eur(mo.potroseno)],
    [`U razdoblju`, eur(r?.potroseno)],
    ["Prikazi", broj(r?.prikazi)],
    ["Klik na link", broj(r?.klikovi)],
  ];
  return (
    <Kartica
      id="meta-oglasi"
      naslov="Meta oglasi"
      pod={k ? [`${k.ime}: ${k.stanje}${k.do ? `, do ${datum(k.do)}` : ""}`, oznaka].filter(Boolean).join(" · ") : "Nema kampanja."}
    >
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--r-md)] border border-[color:var(--a-line)] bg-[color:var(--a-line)] md:grid-cols-4">
        {stavke.map(([ime, v]) => (
          <li key={ime} className="flex flex-col gap-1 bg-[color:var(--a-bg)] px-3 py-2.5">
            <span className="lbl">{ime}</span>
            <span className="mono text-[15px] font-bold" style={{ color: ime === "Potrošeno" && k?.upaljena ? "var(--a-live)" : "var(--a-fg)" }}>
              {v}
            </span>
          </li>
        ))}
      </ul>
    </Kartica>
  );
}

const pctBoja = (n, zuto, crveno) => (n == null ? undefined : n >= crveno ? "var(--a-alarm)" : n >= zuto ? "var(--a-warn)" : "var(--a-live)");

export function SustavRed({ cr, bz, bk, sm, sp }) {
  const redovi = cr?.redovi ?? [];
  const okPoslova = redovi.filter((r) => r.stanje === "ok" || r.stanje === "ugasen").length;
  const b = bz?.podaci;
  const stavke = [
    ["Poslovi", redovi.length ? `${okPoslova}/${redovi.length}` : "—", okPoslova === redovi.length ? "var(--a-live)" : "var(--a-warn)"],
    ["CPU", sm?.cpu != null ? `${sm.cpu} %` : "—", pctBoja(sm?.cpu, 70, 100)],
    ["RAM", sm?.ram != null ? `${sm.ram} %` : "—", pctBoja(sm?.ram, 80, 92)],
    ["Disk baze", sm?.disk != null ? `${sm.disk} %` : "—", pctBoja(sm?.disk, 70, 85)],
    ["Spajanja", sm?.spajanja != null ? broj(sm.spajanja) : b ? broj(b.spajanja) : "—"],
    ["Brevo", bk?.ostalo != null ? `${broj(bk.ostalo)} mailova` : "—", bk?.ostalo != null ? pctBoja(5000 - bk.ostalo, 4000, 4800) : undefined],
    // Supabase Management API (lib/supabase-promet.js): zahtjevi prema bazi i greške savjetnika sigurnosti.
    ["Zahtjevi " + (sp?.raspon ?? "7 d"), sp?.zbroj != null ? broj(sp.zbroj) : "—"],
    [
      "Savjetnik",
      sp?.savjetnik ? (sp.savjetnik.greske ? `${sp.savjetnik.greske} greš.` : "bez grešaka") : "—",
      sp?.savjetnik ? (sp.savjetnik.greske ? "var(--a-alarm)" : "var(--a-live)") : undefined,
    ],
  ];
  return (
    <Blok id="sustav-kratko" rb="06" naslov="Sustav" desno={sm?.greska ?? (bk?.do ? `Brevo do ${datum(bk.do)}` : null)}>
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--r-md)] border border-[color:var(--a-line)] bg-[color:var(--a-line)] md:grid-cols-4">
        {stavke.map(([ime, v, boja]) => (
          <li key={ime} className="flex flex-col gap-1 bg-[color:var(--a-bg)] px-3 py-2.5">
            <span className="lbl">{ime}</span>
            <span className="mono text-[15px] font-bold" style={{ color: boja ?? "var(--a-fg)" }}>
              {v}
            </span>
          </li>
        ))}
      </ul>
    </Blok>
  );
}

// Detalji: stari odjeljci, svaki zatvoren u svom <details> (Petar 2. 12. „detalji“ Da).
export function Detalj({ naslov, children }) {
  return (
    <details className="group border-b border-[color:var(--a-line)]">
      <summary className="mono flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2 text-[12px] font-bold">
        <span>{naslov}</span>
        <span aria-hidden="true" className="text-[color:var(--a-mute)] transition-transform group-open:rotate-90">
          ›
        </span>
      </summary>
      <div className="pb-8 pt-2">{children}</div>
    </details>
  );
}
