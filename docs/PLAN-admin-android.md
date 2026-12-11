# /admin: iOS and Android on one board (plan, 11 Dec 2026)

Petar's decisions (artifact XTqfcAriXREgPUKwj2RgWh, db `odgovori/`): platforma Da, play Da, test Da,
podjela unanswered → no split bars. His rule: "/admin keeps the simplicity it has". No new blocks.

## Phase 1: now, web + SQL only (no app update)
1. `docs/supabase-admin19.sql` (additive, idempotent, service_role only):
   - `admin_platforme()`: users per platform, excluding `admin_testni`, under-3 → null.
     Android = row in `fcm_tokens` OR an `auth.sessions` row with user_agent `ktor%` (supabase-kt).
     iOS = row in `apns_tokens` OR session user_agent `LAKAT/%` / `%CFNetwork%`.
     (`node` sessions = email login via /api/native, platform unknown → not counted.)
     Returns profili {ios, android} and danas {ios, android} (active today, same sources as admin_pregled `_akt`).
   - `admin_android_test` table (dan, prijavljeni, popis) + `admin_android_test_niz()` read, `admin_android_test_upisi()` write.
     Claude writes the opted-in count once a day from Play Console (Petar approved in the „test“ decision).
2. UI, existing pieces only:
   - 01 „Treba tebe“: one line in the existing list: „Android test: 7/12 prijavljenih · dan 0 od 14 · popis 24“,
     VAŽNO while < 12, INFO once ≥ 12. Built in page.jsx, NOT in `provjere()`, so /admin/provjera never sends it.
     Hidden when the newest row is older than 3 days (= production approved, rows stop).
   - 02 „Danas“ › „Aktivni danas“: `ispod` = „iOS X · Android Y“.
   - Code works before the SQL runs (404 → old text).
3. Codex gate → DEV? (admin reads PROD only) → SQL on PROD on Petar's word → deploy on Petar's word.

## Phase 2: Play numbers (needs Petar's one click)
- Play Console › Users and permissions › invite `lakat-play-upload@lakat-e9b6c.iam.gserviceaccount.com`, read-only
  (app access: view app information, view financial data not needed).
- Then Play Developer Reporting API (crash rate, ANR) + installs from the GCS stats bucket → „Preuzeli“ tile shows
  Apple + Play, rating tile shows App Store + Play. New Vercel env var (service account key) → deploy on his word.

## Phase 3: with 1.3 (iOS + Android)
- Both apps send their platform on open (one field, e.g. `native_dogadaji.platforma` or a `kljuc`), so users
  without push and with email login are counted too. Then admin_platforme switches to that source.
