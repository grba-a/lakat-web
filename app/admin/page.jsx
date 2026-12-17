// LAKAT /admin (Petar 11. 11.): App Store stanje i brojke aplikacije na jednom mjestu, pod šifrom.
// SAMO ZBROJEVI: nijedno ime, slika ni lokacija (pravilo 3.0 vrijedi i za admina).
import { notFound } from "next/navigation";
import { adminUkljucen, androidTest, baza as bazaZdravlje, dnevno, glavni, gradovi, igSnimka, izvori, jesamLiAdmin, platforme, poredakNiz, pregled, zadnjePrijave, znacajke13 } from "@/lib/admin";
import { instagram } from "@/lib/instagram";
import { brevoKrediti, mailovi } from "@/lib/brevo-statistika";
import { dvaFaktora } from "@/lib/totp";
import { povijestUzbuna } from "@/lib/uzbune-isporuka";
import { provjere } from "@/lib/upozorenja";
import { cronovi } from "@/lib/cronovi";
import { ascPregled, ascReady } from "@/lib/asc";
import { appleAnalitika } from "@/lib/apple-analitika";
import { odjava } from "./actions";
import { Prijava } from "./prijava";
import { Kartica, Naslov, Plocica, Plocice, Stupci, Trake, Upozorenje, broj, datum, vrijeme } from "./ui";
import { Osvjezi } from "./zivo";
import { poredak } from "@/lib/poredak";
import { supabaseMetrike } from "@/lib/supabase-metrike";
import { supabasePromet } from "@/lib/supabase-promet";
import { metaOglasi } from "@/lib/meta-oglasi";
import { Danas, Detalj, Rast as RastKratko, STANJA, StoRade, SustavRed, TrebaTebe, VaniONama, androidTestRedak } from "./jednostavno";
import { Angazman, Baza, Cronovi, Glavni, Gradovi, Igre, Instagram, Kafici, Novo13, Pregled, Push, Rast, Sustav, odjeljak } from "./odjeljci";

export const metadata = {
  title: "Admin · LAKAT",
  robots: { index: false, follow: false },
};

const WEB = [
  ["posjet", "Posjet"],
  ["obrazac_start", "Počeo obrazac"],
  ["form_ok", "Poslao obrazac"],
  ["potvrda", "Potvrdio e-mail"],
];

// Razdoblja (Petar 2. 12.: „Danas, 7 dana, 30 dana i ALL TIME“). „Sve“ = 180 dana, što SQL reže na 20. 10. (iOS app).
const RAZDOBLJA = [
  ["1", "Danas", 1],
  ["7", "7 d", 7],
  ["30", "30 d", 30],
  ["sve", "Sve", 180],
];
// Ratna soba 1. 12. ostaje do 8. 12. (Petar 1. 12. „Makni 8. 12.“).
const RATNA_SOBA_DO = "2026-12-08";

export default async function AdminPage({ searchParams }) {
  if (!adminUkljucen()) notFound();

  if (!(await jesamLiAdmin())) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-4 py-12">
        <p className="lbl">[ LKT / ADMIN ] {"///"} PRISTUP</p>
        <h1 className="macro mt-3">Admin</h1>
        <Prijava dvaFaktora={dvaFaktora()} />
      </main>
    );
  }

  const sp = (await searchParams) ?? {};
  const raz = RAZDOBLJA.find(([k]) => k === sp.d) ?? RAZDOBLJA[1];
  const [rkljuc, , dana] = raz;
  const mjera = typeof sp.m === "string" ? sp.m : "aktivni";
  // Današnji dan u Zagrebu (kao u SQL-u); niz 2n dana daje i duh prethodnog razdoblja.
  const danas = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zagreb" }).format(new Date());
  const dan = (n) => new Date(Date.parse(`${danas}T12:00:00Z`) - n * 864e5).toISOString().slice(0, 10);
  const od2 = dan(Math.min(2 * dana - 1, 370));
  // Početak tekućeg razdoblja; izvori i preuzimanja nikad prije izlaska 1. 12. (UTM i klik na App Store broje se od tada).
  const od1 = dan(dana - 1);
  const odIzvora = od1 > "2026-12-01" ? od1 : "2026-12-01";
  const [pr, asc, bz, nz, ig, mail, prijave, incidenti, cr, gl, aa, gr, bk, iz, por, sm, pn, prom, mo, plat, at, z13] = await Promise.all([
    pregled(dana), ascPregled(), bazaZdravlje(), dnevno(od2, danas), instagram(), mailovi(Math.min(dana, 90)), zadnjePrijave(), povijestUzbuna(),
    cronovi(), glavni(8), appleAnalitika(), gradovi(), brevoKrediti(), izvori(odIzvora), poredak(), supabaseMetrike(), poredakNiz(14),
    supabasePromet(dana), metaOglasi(odIzvora), platforme(), androidTest(), znacajke13(Math.min(dana, 90)),
  ]);
  // Instagram ne daje povijest pratitelja: svako otvaranje upiše današnju snimku i vrati niz.
  const igNiz = ig?.profil ? await igSnimka(ig.profil.pratitelji, ig.profil.objave) : [];
  const uzbune = provjere({ pregled: pr, asc, baza: bz, cronovi: cr, brevo: bk, stroj: sm, oglasi: mo, promet: prom });
  const p = pr.podaci;
  const oznaka = dana === 180 ? `sve, od ${datum(p?.od ?? "2026-10-20")}` : dana === 1 ? "danas prema jučer" : `${dana} dana prema ${dana} prije`;
  // App Store odjeljak čita web korake i listu čekanja u starom obliku.
  const s = p
    ? {
        web: p.web,
        web_od: p.od,
        lista: {
          ukupno: p.seg_lista?.ukupno,
          potvrdeno: p.seg_lista?.potvrdeno,
          iphone: p.seg_lista?.platforma?.iphone ?? 0,
          android: p.seg_lista?.platforma?.android ?? 0,
        },
      }
    : null;
  const ratnaSoba = danas < RATNA_SOBA_DO;

  return (
    <main
      className="mx-auto flex max-w-[1200px] flex-col gap-10 pb-24 pt-4"
      style={{ paddingLeft: "max(16px, env(safe-area-inset-left))", paddingRight: "max(16px, env(safe-area-inset-right))" }}
    >
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <h1 className="num text-[2.2rem] uppercase leading-none md:text-[3rem]">
            LAKAT<span className="up">.</span>
          </h1>
          <div className="flex gap-2">
            <a href="/admin/plan" className="chip mono flex h-11 items-center border border-[color:var(--a-line)] px-3 text-[11px] text-[color:var(--a-mute)]">
              PLAN
            </a>
            {ratnaSoba && (
              <a href="/admin/izlazak" className="chip mono flex h-11 items-center border border-[color:var(--a-line)] px-3 text-[11px] text-[color:var(--a-mute)]">
                1. 12.
              </a>
            )}
            <form action={odjava}>
              <button type="submit" className="chip mono h-11 border border-[color:var(--a-line)] px-3 text-[11px] text-[color:var(--a-mute)]">
                ODJAVA
              </button>
            </form>
          </div>
        </div>
        <nav aria-label="Razdoblje" className="sticky z-20 -mx-4 flex items-center gap-2 border-b border-[color:var(--a-line)] bg-[color:var(--a-bg)] px-4 py-2" style={{ top: "env(safe-area-inset-top, 0px)" }}>
          <div className="flex flex-1">
            {RAZDOBLJA.map(([k, ime]) => (
              <a
                key={k}
                href={`?d=${k}&m=${mjera}`}
                aria-current={k === rkljuc ? "page" : undefined}
                className="chip mono -ml-px flex h-11 flex-1 items-center justify-center whitespace-nowrap border border-[color:var(--a-line)] px-2 text-[11px] text-[color:var(--a-mute)] first:ml-0 md:flex-none md:px-5"
              >
                {ime}
              </a>
            ))}
          </div>
          <Osvjezi sekundi={60} />
        </nav>
        <p className="mono text-[10.5px] normal-case leading-relaxed text-[color:var(--a-mute)]">
          {p ? `Stanje ${vrijeme(p.generirano)}. Samo zbrojevi, bez testnih i demo računa.` : " "}
        </p>
      </header>

      <TrebaTebe uzbune={[androidTestRedak(at?.podaci, danas), ...uzbune].filter(Boolean)} />
      {p ? (
        <>
          <Danas p={p} gl={gl} por={por} niz={pn} danas={danas} plat={plat} />
          <RastKratko p={p} nz={nz.podaci} mjera={mjera} asc={asc} izvori={iz} od={odIzvora} oznaka={oznaka} />
          <StoRade p={p} oznaka={oznaka} />
        </>
      ) : (
        <Upozorenje>{pr.greska}</Upozorenje>
      )}
      <VaniONama ig={ig} asc={asc} mo={mo} oznaka={dana === 180 ? `razdoblje od ${datum(odIzvora)}` : null} />
      <SustavRed cr={cr} bz={bz} bk={bk} sm={sm} sp={prom} />

      <section aria-label="Detalji" className="flex flex-col">
        <h2 className="lbl border-b border-[color:var(--a-line)] pb-2">Detalji</h2>
        {p && (
          <>
            <Detalj naslov="Izlasci s ekipom po tjednu">
              <Glavni g={gl} />
            </Detalj>
            <Detalj naslov="Sve brojke razdoblja">
              <Pregled p={p} mjera={mjera} niz={nz.podaci} />
            </Detalj>
            <Detalj naslov="Gradovi">
              <Gradovi g={gr} />
            </Detalj>
            <Detalj naslov="Kohorte, viralnost, lijevci">
              <Rast p={p} izvori={iz} odIzvora={odIzvora} />
            </Detalj>
            <Detalj naslov="Kad je LAKAT živ, značajke, pića, kvartovi">
              <Angazman p={p} />
            </Detalj>
            <Detalj naslov="Igre">
              <Igre p={p} />
            </Detalj>
            <Detalj naslov="Push">
              <Push p={p} />
            </Detalj>
            <Detalj naslov="Iz 1.3: Imenik, blizu, Faca, izazovi, misije">
              <Novo13 z={z13} />
            </Detalj>
            <Detalj naslov="Kafići">
              <Kafici p={p} />
            </Detalj>
            <Detalj naslov="Instagram">
              <Instagram ig={ig} niz={igNiz} />
            </Detalj>
            <Detalj naslov="Sustav, prijave, bodovi, limiti">
              <Sustav p={p} baza={bz.podaci} prijave={prijave} dvaFaktora={dvaFaktora()} incidenti={incidenti} />
            </Detalj>
            <Detalj naslov="Baza">
              <Baza b={bz.podaci} greska={bz.greska} />
            </Detalj>
          </>
        )}
        <Detalj naslov="Cronovi">
          <Cronovi c={cr} />
        </Detalj>
        <Detalj naslov="App Store, mailovi, Android lista">
          <AppStore asc={asc} s={s} mail={mail} dana={Math.min(dana, 90)} aa={aa} bk={bk} />
        </Detalj>
      </section>
    </main>
  );
}

function AppStore({ asc, s, mail, dana, aa, bk }) {
  const web = Object.fromEntries((s?.web ?? []).map((w) => [w.korak, w.broj]));
  const lista = s?.lista;
  const v = asc?.verzija, b = asc?.build, t = asc?.testeri, r = asc?.recenzije;
  const pz = asc?.preuzimanja;
  return (
    <section id="app-store" className="flex scroll-mt-36 flex-col gap-3 lg:scroll-mt-6" style={{ "--odj": odjeljak("app-store").boja }}>
      <Naslov pod="U trgovini od 1. 12. 2026." broj={odjeljak("app-store").rb} znak={odjeljak("app-store").znak}>
        App Store.
      </Naslov>
      {!ascReady() && <Upozorenje>Appleov ključ nije spojen (ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8_B64).</Upozorenje>}
      {asc?.greska && <Upozorenje>{asc.greska}</Upozorenje>}
      {asc && !asc.greska && (
        <Plocice>
          {pz?.ok && !pz.nijePocelo && (
            <Plocica oznaka="Preuzimanja" vrijednost={broj(pz.ukupno)} ton="up" ispod="prva preuzimanja, do jučer" />
          )}
          <Plocica
            oznaka={`Verzija ${v?.verzija ?? ""}`}
            vrijednost={v?.ok ? STANJA[v.stanje] ?? v.stanje ?? "—" : "—"}
            ton="up"
            mala
            ispod={v?.ok ? null : v?.greska}
          />
          {b?.ok && <Plocica oznaka="Zadnji build" vrijednost={b.broj ?? "—"} mala ispod={b.datum ? `predan ${datum(b.datum)}` : null} />}
          {(t?.ok ? t.grupe : []).map((g) => (
            <Plocica
              key={g.ime}
              oznaka={`TestFlight · ${g.ime}`}
              vrijednost={broj(g.ukupno)}
              ispod={`${broj(g.instalirali)} instaliralo${g.limit ? ` · link do ${g.limit}` : ""}`}
            />
          ))}
          <Plocica
            oznaka="Recenzije"
            vrijednost={r?.ok ? broj(r.ukupno) : "—"}
            ispod={r?.ok ? (r.prosjek ? `prosjek ${String(Math.round(r.prosjek * 10) / 10).replace(".", ",")} ★` : "stižu nakon izlaska") : r?.greska}
          />
        </Plocice>
      )}
      {pz?.ok && pz.dani.length > 0 && (
        <Kartica naslov="Preuzimanja po danu" pod="Prva preuzimanja, bez nadogradnji. Zadnjih 30 dana.">
          <Stupci redovi={pz.dani} polje="narudzbe" oznaka="Preuzimanja" />
        </Kartica>
      )}
      <div className="grid gap-3 md:grid-cols-2">
        <Kartica
          naslov="laktarenje.com, lista čekanja"
          pod={lista ? `Na listi ${broj(lista.ukupno)} (iPhone ${broj(lista.iphone)}, Android ${broj(lista.android)}), potvrdilo ${broj(lista.potvrdeno)}.` : null}
        >
          {s ? (
            <Trake redovi={WEB.map(([k, ime]) => ({ k: ime, v: web[k] ?? 0 }))} />
          ) : (
            <p className="mono text-[11px] text-[color:var(--a-mute)]">—</p>
          )}
          {s?.web_od && <p className="lbl mt-3">Koraci od {datum(s.web_od)}</p>}
          <a href="/admin/lista" className="chip mono mt-3 flex h-11 items-center justify-between rounded-[var(--r-sm)] border border-[color:var(--a-line)] px-3.5 text-[11px] text-[color:var(--a-mute)]">
            <span>[ POPIS I IZVOZ ]</span>
            <span aria-hidden="true">→</span>
          </a>
        </Kartica>
        <Kartica
          id="mailovi"
          naslov="Mailovi (Brevo)"
          pod={`${bk?.ostalo != null ? `Ostalo ${broj(bk.ostalo)} od 5.000 do ${datum(bk.do)}. ` : ""}Zadnjih ${dana} dana, samo zbrojevi.`}
        >
          {mail && !mail.greska ? (
            <Trake
              redovi={[
                { k: "Poslano", v: mail.poslano },
                { k: "Isporučeno", v: mail.isporuceno },
                { k: "Otvoreno", v: mail.otvoreno },
                { k: "Klik", v: mail.klikova },
                { k: "Odbijeno", v: mail.odbijeno },
                { k: "Spam", v: mail.spam },
              ]}
            />
          ) : (
            <p className="mono text-[11px] normal-case text-[color:var(--a-mute)]">{mail?.greska ?? "Brevo ključ nije spojen."}</p>
          )}
        </Kartica>
      </div>
      <AppleAnalitika a={aa} />
    </section>
  );
}

// Apple Analytics (lib/apple-analitika.js): App Store prikazi i posjeti, izvori, instalacije po kanalu. Apple kasni
// 1–2 dana i skriva vrlo male brojke, pa zadnji dani mogu biti nepotpuni.
const IZVOR = { "App Store search": "Pretraga u App Storeu", "App referrer": "Iz druge aplikacije", "App Store browse": "Pregledavanje App Storea", "Web referrer": "S weba", "Institutional purchase": "Ustanove", Unavailable: "Nepoznato" };
function AppleAnalitika({ a }) {
  if (!a) return null;
  if (a.greska) return <Upozorenje>Apple Analytics: {a.greska}</Upozorenje>;
  const zadnjih7 = (niz, polje) => niz.slice(-7).reduce((x, d) => x + (d[polje] || 0), 0);
  const ins = a.instalacije ?? [];
  return (
    <div className="flex flex-col gap-3">
      <Plocice>
        <Plocica i={0} oznaka="Prikazi u App Storeu, 7 d" vrijednost={zadnjih7(a.dani, "prikazi")} mala trend={a.dani.map((d) => d.prikazi)} ispod="koliko je puta LAKAT viđen u popisu" />
        <Plocica i={1} oznaka="Posjeti stranici, 7 d" vrijednost={zadnjih7(a.dani, "posjeti")} mala trend={a.dani.map((d) => d.posjeti)} ispod="otvorili stranicu aplikacije" />
        <Plocica i={2} oznaka="Instalacije TestFlight, 7 d" vrijednost={zadnjih7(ins, "testflight")} mala ispod="novi buildovi i testeri" />
        <Plocica i={3} oznaka="Instalacije App Store, 7 d" vrijednost={zadnjih7(ins, "trgovina")} mala ispod="stižu nakon izlaska 1. 12." />
      </Plocice>
      <div className="grid gap-3 md:grid-cols-2">
        <Kartica id="apple-posjeti" naslov="Posjeti stranici po danu" pod="Apple Analytics, kasni 1–2 dana; vrlo male brojke Apple skriva.">
          <Stupci redovi={a.dani} polje="posjeti" oznaka="Posjeti" />
        </Kartica>
        <Kartica id="apple-izvori" naslov="Odakle dolaze" pod="Posjeti stranici po izvoru, zadnjih 14 dana.">
          <Trake redovi={(a.izvori ?? []).map(([k, v]) => ({ k: IZVOR[k] ?? k, v }))} />
        </Kartica>
      </div>
    </div>
  );
}
