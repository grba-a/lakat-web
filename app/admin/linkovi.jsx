// /linkovi (linktree u Instagram biu, Petar 22. 12.): koliko ih otvori stranicu i što dodirnu.
// Podaci su već u admin_pregled → web (zbroj po koraku iz web_koraci), pa ne treba novi SQL.
// Gdje su završili na webu vidi se u „Odakle dolaze“ kao linkovi-web, linkovi-docek, linkovi-press…
import { Kartica, Trake, broj } from "./ui";

const PLOCICE = [
  ["web", "Web"],
  ["app_store", "App Store"],
  ["android", "Google Play"],
  ["docek", "Doček"],
  ["sto_je_lakat", "Što je LAKAT"],
  ["press", "Press"],
  ["instagram", "Instagram"],
  ["tiktok", "TikTok"],
  ["youtube", "YouTube"],
  ["facebook", "Facebook"],
  ["dijeli", "Podijeli"],
];

// Odakle je otvoren /linkovi: Instagram šalje svoju oznaku, ostale mreže bio linkom s utm_source (Petar 22. 12.).
const MREZE = [
  ["instagram", "s Instagrama"],
  ["tiktok", "s TikToka"],
  ["youtube", "s YouTubea"],
  ["facebook", "s Facebooka"],
  ["ostalo", "drugo / direkt"],
];

export function LinkoviKartica({ web }) {
  const otvorili = web.linkovi ?? 0;
  const klikovi = PLOCICE.map(([id, k]) => ({ k, v: web[`linkovi_${id}`] ?? 0 }))
    .filter((r) => r.v > 0)
    .sort((a, b) => b.v - a.v);
  const odakle = MREZE.map(([id, k]) => ({ k, v: web[`linkovi_s_${id}`] ?? 0 }))
    .filter((r) => r.v > 0)
    .sort((a, b) => b.v - a.v);
  const ukupno = klikovi.reduce((s, r) => s + r.v, 0);
  return (
    <Kartica id="linkovi" naslov="Linkovi iz bija" pod="laktarenje.com/linkovi: otvaranja po mreži (jednom po posjetu) i dodiri po pločici u razdoblju.">
      {otvorili || ukupno ? (
        <>
          <Trake redovi={[{ k: "Otvorili /linkovi", v: otvorili }, ...odakle]} />
          {klikovi.length > 0 && (
            <>
              <p className="mono mt-3 mb-1 text-[10.5px] normal-case text-[color:var(--a-mute)]">Dodiri po pločici</p>
              <Trake redovi={klikovi} />
            </>
          )}
          <p className="mono mt-3 text-[10.5px] normal-case text-[color:var(--a-mute)]">
            {broj(ukupno)} dodira · izvor otvaranja i put dalje u „Odakle dolaze“ (linkovi-…).
          </p>
        </>
      ) : (
        <p className="mono text-[11px] normal-case text-[color:var(--a-mute)]">Još nitko nije otvorio /linkovi u ovom razdoblju.</p>
      )}
    </Kartica>
  );
}
