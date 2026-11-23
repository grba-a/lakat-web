# Hotfix H2 — /admin, 23. 11. 2026.

Grana: `admin-hotfix-2311`. Početni commit: `f2ce751e06b62603f295cfe19df1529542350bbb`.
Izvor nalaza: `lakat-ios/docs/pregled-1-12/sigurnost.md`, H2.

## Točke 1–7

`CONFIRMED` označava provjeren kod i ciljane lokalne provjere; produkcijski deploy i puni build nisu potvrđeni.

| # | Status | Promjena i provjera |
|---|---|---|
| 1 | CONFIRMED | `potpis()` izvodi ključ samo iz `ADMIN_SESSION_TAJNA`. Format ostaje `rok.sig`. Bez tajne ili s manje od 32 znaka `adminUkljucen()` vraća `false`; kolačić potpisan lozinkom više ne prolazi. |
| 2 | CONFIRMED | `jesamLiAdmin()` odbija istekle rokove i rokove iznad `Date.now() + TRAJANJE_S * 1000 + 60_000`. Točna gornja granica prolazi; dodatna 1 ms i desetogodišnji rok padaju i s ispravnim potpisom. |
| 3 | CONFIRMED | `adminUkljucen()` ponovno koristi postojeći `dvaFaktora()` iz `lib/totp.js`. Nedostajući/neispravan TOTP zatvara admin i postojeće sesije; uklonjena je grana prijave samo lozinkom. Prijava uvijek traži kod i `oznaciUspjeh2()` zaštitu od ponovne uporabe. Dodan je isti prekidač u `/admin/provjera`, prije provjere cron tajne ili slanja. |
| 4 | CONFIRMED | Minimalna duljina `LAKAT_ADMIN_LOZINKA` je 16 znakova: 15 ne prolazi, 16 prolazi uz ostalu ispravnu konfiguraciju. |
| 5 | CONFIRMED | `otisak()` koristi `ADMIN_SESSION_TAJNA`; prefiks, algoritam, obrada praznog IP-a i skraćivanje ostaju isti. Promjena lozinke zadržava otisak; promjena sesijske tajne mijenja ga. |
| 6 | CONFIRMED | `vercel.json` sadrži `"regions": ["fra1"]`; postojeći cron `/admin/tjedni` i raspored `0 6 * * 1` ostaju isti. |
| 7 | CONFIRMED | Zaglavlje `lib/admin.js` navodi sve tri env varijable i pragove 16/32; opis potpisa sada odgovara sesijskoj tajni. |

## Datoteke

- `lib/admin.js`: zajednička konfiguracijska provjera, potpis, gornja granica roka, IP otisak i komentar.
- `app/admin/actions.js`: obvezan TOTP bez prijave samo lozinkom.
- `app/admin/provjera/route.js`: zatvaranje cron rute kada admin konfiguracija nije ispravna.
- `vercel.json`: regija.
- `docs/HOTFIX-H2.md`: ovaj izvještaj.

`git grep` i `rg --hidden --no-ignore` provjerili su sve upotrebe `LAKAT_ADMIN_LOZINKA`/`adminUkljucen` u repozitoriju, bez ovisnosti, build izlaza, Git metapodataka i tajnih `.env*` datoteka. Lozinka ostaje samo u provjeri duljine i usporedbi unosa; nema drugih ključeva izvedenih iz nje. Pregledani su `provjera`, `tjedni`, `tv`, ostale admin stranice/akcije i API rute.

## Env koje Petar mora postaviti u Vercelu

- `LAKAT_ADMIN_LOZINKA`: najmanje 16 znakova.
- **`ADMIN_SESSION_TAJNA`**: nova, neovisna nasumična tajna, najmanje 32 znaka; preporuka 32 nasumična bajta kodirana kao hex/base64. Postaviti kao Sensitive, samo na serveru.
- `ADMIN_TOTP`: postojeća Base32 tajna usklađena s Passwords aplikacijom. Zadržana je postojeća validacija: barem 16 znakova iz abecede `A–Z`, `a–z`, `2–7` nakon uklanjanja ostalih znakova (`dvaFaktora()`).

Postaviti sve tri prije budućeg deploya; inače su admin i oba njegova crona zatvoreni. Prijelaz poništava stare kolačiće i mijenja IP otiske. Kasnija promjena samo lozinke ne odjavljuje sesije niti mijenja otiske; za odjavu svih sesija rotirati `ADMIN_SESSION_TAJNA`.

## Testovi i ograničenja

- Izvorni H2 reproduciran prije izmjena: prihvaćen je kolačić potpisan samo lozinkom s rokom deset godina; admin ostaje uključen bez TOTP-a.
- Node/VM regresijske provjere: **40/40 PASS, exit 0**, nad stvarnim kodom helpera, prijave i rute provjere, uz zamjene za Next request API-je/vanjske servise i izmišljene tajne. Pokriveni su konfiguracija, krivotvoreni kolačići, rokovi, rotacija ključeva, uspješna prijava, obvezan TOTP, ponovljen kod, nedostupna baza i cron prekidač. Bez produkcijskih poziva, slanja ili browser/E2E provjere.
- `npx eslint app lib`: **PASS, exit 0**, 0 grešaka, 6 postojećih `@next/next/no-img-element` upozorenja u neizmijenjenim datotekama.
- `npx next build`: **NOT — exit 1**, Turbopack: `Symlink [project]/node_modules is invalid, it points out of the filesystem root`. `node_modules` pokazuje na `../lakat-web-zavrsni/node_modules`.
- `npx next build --webpack`: **NOT — exit 1**, `getaddrinfo ENOTFOUND fonts.googleapis.com` (Anton, Archivo, JetBrains Mono). Buildovi nisu pali zbog nedostajućih env varijabli. Puni build ostaje nepotvrđen.
- `git diff --check`: **PASS, exit 0**.

## Lokalni commit

**NOT — blokiran dozvolama okruženja.** `git add` završio je s exit 128: ne može napraviti `/Users/grbaa/Projects/lakat-web/.git/worktrees/lakat-web-hotfix/index.lock` (`Operation not permitted`). Metapodaci worktreeja izvan su dopuštenih putanja za pisanje. Nije nastao commit; izmjene ostaju lokalne i nisu stageane.

Predviđena poruka za jedan commit svih pet datoteka:

```text
Zatvori H2 propuste admin sesije i zahtijevaj TOTP

Codex hotfix H2 (23. 11.)
```

Nema novih ovisnosti, pusha, deploya ni izmjena na Vercelu.
