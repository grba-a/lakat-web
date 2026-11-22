# laktarenje.com prije 1. 12. — pregled (22. 11. 2026.)

Grana `web-1-12` (od `linkovi-1-1` = `origin/main`, to je ono što je live). Ništa nije pushano ni deployano.
Live stranica (curl, TLS Let's Encrypt, bez Fortineta) odgovara repou: prednarudžba, `NEXT_PUBLIC_LAKAT_11` ugašen, privatnost v8.

## Stranice i što je promijenjeno

| Stranica | Stanje prije | Promjena (commit) |
|---|---|---|
| `/privatnost` | v8: web push („ako ih dopustiš na webu“), ekipe, nema Googlea, osobne/QR-a, priče, Live Activityja ni maila dobrodošlice | v9 (`5f2de8c`): Google prijava, Appleova oznaka kafića, osobna i QR, priča i spremanje slike, Live Activity token, mail dobrodošlice (Brevo), Google kao pružatelj, tko vidi pozivni link i priču ranga; ekipe i web push van |
| `/uvjeti` | v1 | 1.1 (`5f2de8c`): Apple/Google račun, dijeljenje van appa (samo svoje) |
| `/` | „Stiže 1. 12. u podne“, timer na 12:00; nakon lansiranja hero ima lažni App Store gumb (TODO u `store.jsx`) | 9:00 svugdje gdje piše kad app izlazi (`a0b2340`); službeni badge (`21700f3`) |
| `/sto-je-lakat` | Ekipe u funkcijama, „Igra dana“ bez osam igara | Ekipe van, „Igre“ s osam imena; „Novo u 1.1“ dobilo 5 novosti od 17.–22. 11. (`21700f3`) |
| `/press` | stari ekrani iz simulatora (cvitan, DEV podaci), Ekipe | s 1.1 flagom: 7 slika s App Storea iz `out-2211` (`public/img/appstore/`); bez flaga ostaje kako je (`21700f3`) |
| `/potvrdeno`, `/i/[r]`, `/z/...`, 404 | u redu | samo TODO uz „Javim ti 1. 12. u podne“ |
| `/f/...` | u **lakat-pwa**, nije dirano | vidi otvorena pitanja |
| `sitemap`, `llms.txt`, OG, kalendar, ulaznica, story | 12:00 | 9:00; sitemap datumi pravnih stranica 22. 11. |
| `vercel.json` | bez regije (lakat-web radi u iad1, SAD) | `regions: ["fra1"]`, da tvrdnja „funkcije u Frankfurtu“ vrijedi |

Gemini/roast: na webu ga nikad nije bilo; „Fotke se ne šalju nikakvoj umjetnoj inteligenciji“ ostaje točno (roast maknut, AI filter `ukljucen = false`).

## Što treba Petar (činjenice koje samo ti znaš)
1. **Voditelj obrade**: i dalje fizička osoba (Petar Grbić, Mlini). Ako LAKAT ide na obrt/d.o.o., naziv + OIB (TODO u `app/pravno.jsx`).
2. **Mail dobrodošlice**: pravna osnova (t. b ili t. f) i treba li link za odjavu.
3. **Google**: koja pravna osoba (Google Ireland?) — nije navedena.
4. **Live Activity tokeni**: brišu li se pri odjavi ili samo s računom.
5. **Uvjeti**: je li 1.1 „bitna promjena“ koja traži ponovno prihvaćanje u appu (onda v2).
6. **Mail listi**: ide u 9 ili u 12? `/potvrdeno` i sekcija liste i dalje obećavaju „1. 12. u podne“.
7. **Commit `a0b2340` (9:00)** je zaseban: ako web ipak ostaje na podnevu, samo ga izbaci.
8. **Slike u turi na početnoj** (scr-*.webp) su stari ekrani; nisu zamijenjene jer živi slojevi (pinovi, kotač, sjaj gumba) stoje na koordinatama starih slika. Treba nova snimka u 640×1317 ili artifact za provjeru.
9. **`/f` pozivnica (lakat-pwa)**: piše „tko časti“ (Apple 1.4.3), „Stiže 1. 12. u podne“, a prijavljeni vide web gumb „dodaj“ iz ugašenog web appa.

## Provjera prije deploya
- [ ] `next build` prolazi (prošao 22. 11.), eslint bez grešaka.
- [ ] WebKit 360/390/430: `/press` (s `NEXT_PUBLIC_LAKAT_11=1`), `/privatnost`, `/uvjeti`, `/sto-je-lakat` bez vodoravnog skrola (provjereno 22. 11.).
- [ ] `LAKAT_NOW=2026-12-01T08:00:05Z` na previewu: timer nestaje, badge vodi na App Store, OG „Na iPhoneu“.
- [ ] Vercel env: `NEXT_PUBLIC_APP_STORE_URL` postoji; `NEXT_PUBLIC_LAKAT_11=1` tek kad Apple odobri 1.1.
- [ ] Nakon deploya: `/privatnost` pokazuje „Verzija 9“, App Store Connect privacy URL i dalje `laktarenje.com/privatnost`.
- [ ] Vercel → Functions region fra1 nakon deploya.
