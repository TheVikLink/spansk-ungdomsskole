# ARCHITECTURE.md – Spansk på 1-2-3

Énsides teknisk arkitektur- og modulkart for utviklere og AI-kodeagenter.
For operativ prosjektstatus, se [`docs/STATUS.md`](docs/STATUS.md). For ufravikelige regler og personvern, se [`AGENTS.md`](AGENTS.md).

---

## 1. Produktflater og Katalogstruktur

| Flate / Mappe | Formål | Kilde / Bygg |
| --- | --- | --- |
| **`/` (`index.html` + `sw.js`)** | **Produkt B — Spansk for ungdomsskolen (8.–10. trinn, A0–A1):** Lokal-først klasseromsapp uten innlogging med 2-faners toppmeny (`Øv`, `Min fremgang` + `For lærere` og `Innstillinger`), 2-spors velkomstskjerm (`8. trinn` A0 og `9.–10. trinn` A1), 1-klikks Google Drive / OneDrive-sikkerhetskopi (`CloudBackup` med File System Access API + lokal IndexedDB-håndtak og JSON-fallback), anbefalt læringsfeed og 5 snarveikort på `Øv` (**Gloser** A0–A1 med SM-2, ferievern og godkjent enkeltordlyd, **Verb** over 3 tider `presente`/`futuro`/`perfecto`, **Grammatikk** A0–A1, **Lytting** A0–A1 og **Preposisjonsjakt**), samlet `Min fremgang` (Drive/OneDrive-kort, ukens øving, utskrivbart mestringskort og 4 områdeoversikter), direkte hash-ruting og `/?demo=laerer`. | `npm run build:app` synkroniserer `data/*`, `src/data/*`, `src/pronunciation-*.js`, kompilerer `dist/tailwind.css` og stempler `APP_BUILD`-hash i `index.html` og `sw.js`. |
| **`https://www.spanskeksamen.no/` (`eksamen/` + `eksamen-site/`)** | **Produkt A — Frittstående Spanskeksamen.no (eget domene):** 100 % statisk klientapp på eget Vercel-prosjekt (`spanskeksamen-www`, `rootDirectory: "eksamen-site"`, null Express-server) uten kryssnavigasjon til ungdomsskoleappen. Gamle `www.spansk123.no/eksamen/`, `/fsp6219`, `/fsp6222`, `/psp5830` og `/verbboyer` videresender `301` hit. Dekker 10. trinn muntlig (6 oppgaver, 26 innspilte sensorspørsmål, samtalestrategier med 4 kategorier og 6 situasjonsøvinger, Svarløft), VGS Spansk I/II/III (11 sett med lesing, sammenhengende Del 1B-luketekst med Udir-notis, skriveverksted, tre-nivås Svarløft og 4 regionale lydopptak), Utvidede tider (5 kategorier), åpne fagkodesider (`/fsp6219`, `/fsp6222`, `/psp5830`) og åpen spansk verbbøyer (`/verbboyer`, 78 verb × 13 tider). | Bygges med `npm run build:eksamen` (`scripts/build-eksamen-site.mjs` -> `eksamen-site/dist/` inkl. `/fsp6219`, `/fsp6222`, `/psp5830`, `/verbboyer`, `/about`, `/contact`, `/privacy`, `/llms.txt`, `/sitemap.xml`, `/og-image.png` og `audio/eksamen/`). |
| **`/laerer/`** | Lærerside rendyrket for ungdomsskolen (8.–10. trinn): 1-klikks elevforhåndsvisning, oversikt over de 46 undervisningstimene, budsjettgrunnlag for tilstandsløs skolekode og lokal Kapittel-QR-bygger (`/#kapittel=<token>`). | Statisk klientapp (`laerer/index.html`, `laerer/chapter-qr.js`, `laerer/qr-svg.js`, `laerer/laerer.css`). |
| **`/undervisning/`** | 46 ferdige 45-minutters undervisningstimer for 8.–10. trinn (4 gratis prøvetimer og 42 timer låst opp med tilstandsløs skolekode, helt uten kontoer eller database) med separat lærerside (`index.html`), elevside (`elev.html`), 3 lydhastigheter, elevark (PDF) og A/B-partnerkort (PDF). | Genereres av `scripts/build-lesson-plans.mjs` fra `data/lesson-themes.json`, `data/lesson-culture.json` og `data/vocabulary-canonical-review.json`; PDF-er bygges med `scripts/print-lesson-cards.mjs`. Tilgang styres uten database av `server/undervisning-access.js`. |
| **`docs/kultur/`** | 7 kulturopplegg (Jul i Spania og Chile + 6 Mundo AM-land) med glosekobling til hovedappen. | Genereres av `scripts/build-culture-preview.mjs` fra `data/culture-packages.json`. |
| **`server/` (5 filer, null database)** | Minimal Express 5-app for `www.spansk123.no`: offentlig ruting, sikkerhetsheadere, tilstandsløs skolekode (`SP123.*`), tillits- og søkeruter (`/about`, `/contact`, `/privacy`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `/og-image.png`, `Accept: text/markdown`) samt `301`-viderekoblinger (`/eksamen/` -> `www.spanskeksamen.no`, `/school` og `/skole` -> `/laerer/`). | `server/vercel-app.js`, `server/agent-readiness.js`, `server/undervisning-access.js`, `server/rate-limit.js`, `server/local-static-assets.js`. Staging bygges med `npm run build:vercel` (`public/`). *(Arkivert Feide/PostgreSQL-backend ligger i git-taggen `archive/feide-backend-2026-12`.)* |

---

## 2. Kildeautoritet (`data/` og `src/data/`) og Domenelogikk (`src/domain/`)

### Redigerbare datakilder
- [`data/vocabulary-canonical-review.json`](data/vocabulary-canonical-review.json) — **Eneste redigerbare kilde for standardgloser og godkjente svar (`es-no` / `no-es`).** Behold stabile `id`-er. `npm run sync:vocabulary` genererer `data/vocabulary-canonical.json` og oppdaterer `index.html`.
- [`data/approved-word-audio.json`](data/approved-word-audio.json) — 1 231 godkjente enkeltordopptak (577 `luvvoice-es-es`, 635 `google-ai-studio-es-es` i `audio/ord/` og 19 `refold-v1`) som dekker 1 226 av 1 227 standardgloser i `vocabulary-canonical-review.json`. Synkroniseres mot `index.html` med `npm run sync:word-audio` / `npm run check:word-audio`.
- [`data/vocabulary-recognition-theme.json`](data/vocabulary-recognition-theme.json) — «Spansk du kjenner igjen» (87 ord, startutvalg på 18, setningsbygging og ordfamilier).
- [`data/pronunciation-refold.json`](data/pronunciation-refold.json) + `src/pronunciation-*.js` — Uttaleskolen (10 temaer, 31 lydkort, 62 Refold-opptak). Synkroniseres med `npm run sync:pronunciation`.
- [`data/culture-packages.json`](data/culture-packages.json), [`data/lesson-themes.json`](data/lesson-themes.json), [`data/lesson-culture.json`](data/lesson-culture.json) — Kulturpakker og 45-minutters undervisningstimer.
- [`eksamen/exam-data.js`](eksamen/exam-data.js) + [`eksamen/exam-audio-manifest.json`](eksamen/exam-audio-manifest.json) — Eksamensoppgaver og 30 godkjente eksamensopptak (26 sensorspørsmål for 10. trinn og 4 VGS-lyttetekster).
- **`src/data/*.json`** — Strukturerte JSON-uttrekk for [`listening-stories.json`](src/data/listening-stories.json), [`dictation-stories.json`](src/data/dictation-stories.json), [`diagnosis-catalog.json`](src/data/diagnosis-catalog.json), [`grammar-lessons.json`](src/data/grammar-lessons.json), [`learning-catalog.json`](src/data/learning-catalog.json) og [`verbs.json`](src/data/verbs.json). Kontrolleres/synkroniseres med `npm run check:catalogs` / `npm run sync:catalogs`.

### Delte, DOM-frie domenemoduler (`src/domain/`)
- [`src/domain/answer-grading.js`](src/domain/answer-grading.js) — `normalizeAnswerText`, `normalizeAccentVariant`, `evaluateTypedAnswer`, `evaluateAcceptedTextAnswer`, `compareDictationAnswer`.
- [`src/domain/sm2.js`](src/domain/sm2.js) — Ren SM-2-repetisjonsalgoritme med ferievern (`calculateNextReview`, `getIntervalText`, `buildDueQueueWithVacationShield`).
- [`src/domain/verb-conjugation.js`](src/domain/verb-conjugation.js) — Ren verbbøying for samtlige 13 verbtider (inkludert refleksive enklitika og `-ra`/`-se`-varianter for `imperfectoSubjuntivo`), enhetstestet i `tests/verb-conjugation.test.mjs`.
- [`src/domain/cloze.js`](src/domain/cloze.js) — Ren luketekst-parsing (`[[1]]`-markører) og validering, enhetstestet i `tests/cloze.test.mjs`.
- [`src/domain/audio-paths.js`](src/domain/audio-paths.js) — URL-byggere for lyttehistorier og diktat (`listeningAudioUrl`, `dictationAudioUrl`, `getDictationAudioUrls`).
- [`src/domain/school-license.js`](src/domain/school-license.js) — Tilstandsløs HMAC-SHA256 skolekode (`SP123.*`) og tidssatt elevtokengenerering (`SP123E.*`) for de 46 undervisningstimene (null personopplysninger, null databaseavhengighet), inkludert de 4 gratis prøvetimene (`wordkeys-recognizable`, `hilsener`, `tall`, `jul-spania-chile`) og demokoden `SPANSK2026`. Genereres med `npm run license:create -- --school="..." --expires=YYYY-MM-DD`.

---

## 3. Lokal Lagringskontrakt (`localStorage`) og Besøksstatistikk

- **Lokal modus (`www.spansk123.no/` og `www.spanskeksamen.no/`):** Null lagring av elevdata på våre servere og ingen elevkontoer. Eleven kan lagre og hente sin egen JSON-sikkerhetskopi i egen Google Drive eller OneDrive med 1 klikk via Chromebook File System Access API (`id: 'spansk123-backup'` + lagret `FileSystemFileHandle` i lokal IndexedDB `spansk123_cloud_backup_v1`), iPadOS Web Share-filstøtte (også med tilkoblet tastatur), 7-dagers Safari/iPadOS ITP-varsel når appen ikke er installert på Hjem-skjerm, og trygg fallback til JSON-nedlasting. Kjerne-lagring i `localStorage`, offline lydnedlasting og `sw.js` (`blob.slice()` for lyd-Range + trygg cache-opprydding) tåler `QuotaExceededError` uten krasj. Nøkler i `localStorage`:
  - `spanskSRData` / `spansk123_export_v1` (kortfremgang og eksportert JSON-sikkerhetskopi)
  - `spansk123_cloudBackupMeta_v1` (kun lokalt filnavn og tidspunkt for siste Drive/OneDrive-lagring; tømmes ved `clearAllLocalAppData()`)
  - `spansk123_practiceHistory` (30 dagers rullerende økthistorikk med `sessionId`, `assignmentId`, `xp`)
  - `spansk123_learningProgress_v1` (ferdighetsprogresjon, `placementBaseline`, `starResults` maks 20 boolske verdier, `verbForms`)
  - `spansk123_practiceLevel` (normalisert til `ungdomsskole`), `spansk123_starterBand` (`A0` for 8. trinn eller `A1` for 9.–10. trinn; eldre VGS-sikkerhetskopier migreres ikke-destruktivt til `A1`), `spansk123_teacherFocus_v1` (lokalt QR-lærerfokus med 7 dagers TTL) og `spansk123_dismissedLevelUpgrade`
  - `spansk123_quizStats_v1`, `spansk123_diagnosis_v2`, `spansk123_dictation_v1`, `spansk123_pronunciation_v1`, `spansk123_audioOnCorrect` (standard av), `spansk123_studentFeedback_v1`, `spansk123_exam_drafts_v1`
- **Besøksstatistikk:** Offentlige sider på `/` og `/undervisning/` (`undervisning/analytics.js`) bruker personvernsikret Vercel Web Analytics uten cookies, uten queryparametere og med streng allowlist (`pdf_download`, `audio_play`, `license_activate`). `www.spanskeksamen.no`, `/laerer/`, `/api/`, `localhost`, preview-domener og `file://` er utelukket. Se [`docs/besoksstatistikk.md`](docs/besoksstatistikk.md).

---

## 4. Verifikasjonsstige for Utviklere og AI-Agenter

1. **Rask helse- og enhetssjekk (< 5 sekunder):**
   - `npm run doctor` (eller `npm run doctor -- --json`)
   - `npm run check:fast` (kjører alle leksjons-, lyd-, glose-, katalog-, Tailwind- og offline-kontroller + `node --test tests/*.test.mjs`)
2. **Server- og lisensruter (< 3 sekunder):**
   - `npm run test:server` (`tests/server/undervisning-license.test.mjs` og `tests/server/vercel-runtime.test.mjs`)
3. **Lokal forhåndsvisning av undervisningstimene:**
   - `npm run preview:undervisning`
4. **Statisk eksamensbygg:**
   - `npm run build:eksamen` (bygger `eksamen-site/dist/` for `www.spanskeksamen.no`)
5. **Målrettede nettlesertester:**
   - `npx playwright test tests/<spec>.spec.js --browser chromium`
   - `npm run test:elevreiser`
6. **Full leveranseport før commit/release:**
   - `npm run build:app && npm run test:all`
