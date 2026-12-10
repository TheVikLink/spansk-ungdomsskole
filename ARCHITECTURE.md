# ARCHITECTURE.md – Spansk på 1-2-3

Énsides teknisk arkitektur- og modulkart for utviklere og AI-kodeagenter.
For operativ prosjektstatus, se [`docs/STATUS.md`](docs/STATUS.md). For ufravikelige regler og personvern, se [`AGENTS.md`](AGENTS.md).

---

## 1. Produktflater og Katalogstruktur

| Flate / Mappe | Formål | Kilde / Bygg |
| --- | --- | --- |
| **`/` (`index.html` + `sw.js`)** | **Produkt B — Spansk for ungdomsskolen (8.–10. trinn, A0–A1):** Lokal-først klasseromsapp uten innlogging med varm skandinavisk-spansk palett, 3-delt toppmeny (`Spansk på 1-2-3`, `Øv` / `Min fremgang`, `Innstillinger`), navneløs 2-spors velkomstskjerm (`8. trinn (nybegynner)` og `9.–10. trinn`), 1-klikks Google Drive / OneDrive-sikkerhetskopi (`CloudBackup` med File System Access API + lokal IndexedDB-håndtak og JSON-fallback), anbefalt læringsfeed og 4 snarveikort på `Øv` (**Gloser** A0–A1 med SM-2, ferievern og godkjent enkeltordlyd, **Verb** over 3 tider `presente`/`futuro`/`perfecto`, **Grammatikk** A0–A1 med **Preposisjonsjakt**, **Lytting** med 5 A0–A1-historier), enhetlig ukemål (3 øvingsdager), samlet `Min fremgang`, direkte hash-ruting og `/?demo=laerer`. | `npm run build:app` bygger 46 leksjoner, synkroniserer 591 ungdomsskolegloser, 78 3-tids verb og 604 godkjente enkeltordopptak til `index.html`, minimerer ren CSS `src/styles/app.css` -> `dist/app.css` (med klammebalanse-kontroll) og stempler `APP_BUILD`-hash i `index.html` og `sw.js`. |
| **`https://www.spanskeksamen.no/` (`eksamen/` + `eksamen-site/`)** | **Produkt A — Frittstående Spanskeksamen.no (eget domene):** 100 % statisk klientapp på eget Vercel-prosjekt (`spanskeksamen-www`, `rootDirectory: "eksamen-site"`) med enhetlig 6-lenkers toppmeny (`Eksamensverksted`, `10. trinn`, `Verbbøyer`, `FSP6219`, `FSP6222`, `PSP5830`) uten kryssnavigasjon til ungdomsskoleappen. Gamle `www.spansk123.no/eksamen/`, `/fsp6219`, `/fsp6222`, `/psp5830` og `/verbboyer` videresender `301` hit. Dekker 10. trinn muntlig (`/10-trinn`, 3 stegfaner, 6 oppgaver, 26 innspilte sensorspørsmål, samtalestrategier, Svarløft), VGS Spansk I/II/III (17 sett), Utvidede tider, åpen spansk verbbøyer (`/verbboyer`, 78 verb × 13 tider) og egen B2B-side (`/skole`, EHF). | Bygges med `npm run build:eksamen` (`scripts/build-eksamen-site.mjs` -> `eksamen-site/dist/`). |
| **`/laerer/`** | Lærerside rendyrket for ungdomsskolen (8.–10. trinn): elevapp-først budskap, 1-klikks elevforhåndsvisning, oversikt over de 46 undervisningstimene, EHF-budsjettgrunnlag (`uten mva.`) og lokal Kapittel-QR-bygger med forhåndsvisningskort (`/#kapittel=<token>`). | Statisk klientapp (`laerer/index.html`, `laerer/chapter-qr.js`, `laerer/qr-svg.js`, `laerer/laerer.css`). |
| **`/undervisning/`** | 46 ferdige 45-minutters undervisningstimer for 8.–10. trinn (4 gratis prøvetimer og 42 timer låst opp med tilstandsløs skolekode, helt uten kontoer eller database) med separat lærerside (`index.html`), elevside (`elev.html`), 3 lydhastigheter og utskrivbare `@media print` HTML-ark (`arbeidsark.html`, `partnerkort*.html`). | Genereres av `scripts/build-lesson-plans.mjs` fra `data/lesson-themes.json`, `data/lesson-culture.json` og `data/vocabulary-canonical-review.json`. Tilgang styres uten database av `api/license.js` og `api/undervisning.js`. |
| **`api/` + `vercel.json` (2 filer, 0 runtime-avhengigheter)** | Statisk Vercel Edge CDN (`public/` bygget med `npm run build:vercel`) + 2 avhengighetsfrie Web API Vercel Node Functions (`api/license.js`, `api/undervisning.js`) for tilstandsløs skolekode (`SP123.*`) og betalte timer, pluss native redirects/rewrites/headers i `vercel.json`. Lokal utviklingsserver: `scripts/local-dev-server.mjs` (`node:http`). | `api/license.js`, `api/undervisning.js`, `scripts/build-vercel-public.mjs`. *(Arkiver: `archive/feide-backend-2026-12` og `archive/pre-jobs-musk-2026-12`.)* |

---

## 2. Kildeautoritet (`data/` og `src/data/`) og Domenelogikk (`src/domain/`)

### Redigerbare datakilder
- [`data/vocabulary-canonical-review.json`](data/vocabulary-canonical-review.json) — **Eneste redigerbare kilde for standardgloser og godkjente svar (`es-no` / `no-es`).** Behold stabile `id`-er. `npm run sync:vocabulary` filtrerer til de 591 ungdomsskoleglosene og 3-tids verb og oppdaterer `index.html`.
- [`data/approved-word-audio.json`](data/approved-word-audio.json) — 1 231 godkjente enkeltordopptak (604 aktive ungdomsskoleopptak synkronisert til `index.html`, inkludert 19 i `audio/uttale/refold-v1/`). Synkroniseres med `npm run sync:word-audio` / `npm run check:word-audio`.
- [`data/vocabulary-recognition-theme.json`](data/vocabulary-recognition-theme.json) — «Spansk du kjenner igjen» (87 ord, startutvalg på 18, setningsbygging og ordfamilier).
- [`data/culture-packages.json`](data/culture-packages.json), [`data/lesson-themes.json`](data/lesson-themes.json), [`data/lesson-culture.json`](data/lesson-culture.json) — Kulturpakker og 45-minutters undervisningstimer.
- [`eksamen/exam-data.js`](eksamen/exam-data.js) + [`eksamen/exam-audio-manifest.json`](eksamen/exam-audio-manifest.json) — Eksamensoppgaver og 30 godkjente eksamensopptak (26 sensorspørsmål for 10. trinn og 4 VGS-lyttetekster).
- [`src/data/verbs.json`](src/data/verbs.json) og [`src/data/listening-stories.json`](src/data/listening-stories.json) — 78 verb × 13 tider (driver `Spanskeksamen.no/verbboyer` og 3-tidsuttrekk i `index.html`) og lyttehistorier.

### Delte, DOM-frie domenemoduler (`src/domain/`)
- [`src/domain/answer-grading.js`](src/domain/answer-grading.js) — `normalizeAnswerText`, `normalizeAccentVariant`, `evaluateTypedAnswer`, `evaluateAcceptedTextAnswer`, `compareDictationAnswer`.
- [`src/domain/sm2.js`](src/domain/sm2.js) — Ren SM-2-repetisjonsalgoritme med ferievern (`calculateNextReview`, `getIntervalText`, `buildDueQueueWithVacationShield`).
- [`src/domain/verb-conjugation.js`](src/domain/verb-conjugation.js) — Ren verbbøying for samtlige 13 verbtider (inkludert refleksive enklitika og `-ra`/`-se`-varianter for `imperfectoSubjuntivo`), enhetstestet i `tests/verb-conjugation.test.mjs`.
- [`src/domain/cloze.js`](src/domain/cloze.js) — Ren luketekst-parsing (`[[1]]`-markører) og validering, enhetstestet i `tests/cloze.test.mjs`.
- [`src/domain/audio-paths.js`](src/domain/audio-paths.js) — URL-byggere for lyttehistorier (`listeningAudioUrl`).
- [`src/domain/school-license.js`](src/domain/school-license.js) — Tilstandsløs HMAC-SHA256 skolekode (`SP123.*`) og tidssatt elevtokengenerering (`SP123E.*`) for de 46 undervisningstimene (null personopplysninger, null databaseavhengighet), inkludert de 4 gratis prøvetimene (`wordkeys-recognizable`, `hilsener`, `tall`, `jul-spania-chile`). Skolekoder og skolespesifikke 14-dagers prøvekoder genereres med `npm run license:create -- --school="..." --expires=YYYY-MM-DD [--id=demo-skole]`.

---

## 3. Lokal Lagringskontrakt (`localStorage`) og Besøksstatistikk

- **Lokal modus (`www.spansk123.no/` og `www.spanskeksamen.no/`):** Null lagring av elevdata på våre servere og ingen elevkontoer. Eleven kan lagre og hente sin egen JSON-sikkerhetskopi i egen Google Drive eller OneDrive med 1 klikk via Chromebook File System Access API (`id: 'spansk123-backup'` + lagret `FileSystemFileHandle` i lokal IndexedDB `spansk123_cloud_backup_v1`), iPadOS Web Share-filstøtte (også med tilkoblet tastatur), 7-dagers Safari/iPadOS ITP-varsel når appen ikke er installert på Hjem-skjerm, og trygg fallback til JSON-nedlasting. Kjerne-lagring i `localStorage`, offline lydnedlasting og `sw.js` (`blob.slice()` for lyd-Range + trygg cache-opprydding) tåler `QuotaExceededError` uten krasj. Nøkler i `localStorage`:
  - `spanskSRData` / `spansk123_export_v1` (kortfremgang og eksportert JSON-sikkerhetskopi)
  - `spansk123_cloudBackupMeta_v1` (kun lokalt filnavn og tidspunkt for siste Drive/OneDrive-lagring; tømmes ved `clearAllLocalAppData()`)
  - `spansk123_practiceHistory` (30 dagers rullerende økthistorikk med `sessionId`, `assignmentId`, `xp`)
  - `spansk123_learningProgress_v1` (ferdighetsprogresjon, `placementBaseline`, `starResults` maks 20 boolske verdier, `verbForms`)
  - `spansk123_practiceLevel` (normalisert til `ungdomsskole`), `spansk123_starterBand` (`A0` for 8. trinn eller `A1` for 9.–10. trinn; eldre VGS-sikkerhetskopier migreres ikke-destruktivt til `A1`), `spansk123_teacherFocus_v1` (lokalt QR-lærerfokus med 7 dagers TTL) og `spansk123_dismissedLevelUpgrade`
  - `spansk123_quizStats_v1`, `spansk123_diagnosis_v2`, `spansk123_dictation_v1`, `spansk123_pronunciation_v1`, `spansk123_audioOnCorrect` (standard av), `spansk123_studentFeedback_v1`, `spansk123_exam_drafts_v1`
- **Besøksstatistikk:** Offentlige sider på `/` og `/undervisning/` (`undervisning/analytics.js`) bruker personvernsikret Vercel Web Analytics uten cookies, uten queryparametere og med streng allowlist (`pdf_download`, `audio_play`, `license_activate`). `/laerer/`, `/api/`, `localhost`, preview-domener og `file://` er utelukket. Se [`docs/besoksstatistikk.md`](docs/besoksstatistikk.md).

---

## 4. Verifikasjonsstige for Utviklere og AI-Agenter

1. **Rask helse- og enhetssjekk (< 5 sekunder):**
   - `npm run doctor` (eller `npm run doctor -- --json`)
   - `npm run check:fast` (kjører alle leksjons-, lyd-, glose-, kvalitets-, CSS- og offline-kontroller + `node --test tests/*.test.mjs tests/server/*.test.mjs`)
2. **Server- og lisensruter (< 2 sekunder):**
   - `npm run test:server` (`tests/server/undervisning-license.test.mjs` og `tests/server/vercel-runtime.test.mjs`)
3. **Lokal forhåndsvisning av undervisningstimene:**
   - `npm run preview:undervisning`
4. **Statiske bygg:**
   - `npm run build:app` (synkroniserer app, leksjoner, CSS og offline-hash)
   - `npm run build:vercel` (bygger `public/` for `spansk123-www`)
   - `npm run build:eksamen` (bygger `eksamen-site/dist/` for `spanskeksamen-www`)
5. **Målrettede nettlesertester:**
   - `npx playwright test tests/<spec>.spec.js --browser chromium`
6. **Full leveranseport før commit/release:**
   - `npm run build:app && npm run build:eksamen && npm run build:vercel && npm run test:all`
