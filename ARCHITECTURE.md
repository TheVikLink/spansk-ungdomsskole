# ARCHITECTURE.md – Spansk på 1-2-3

Énsides teknisk arkitektur- og modulkart for utviklere og AI-kodeagenter.  
For operativ prosjektstatus, se [`docs/STATUS.md`](docs/STATUS.md). For ufravikelige regler og personvern, se [`AGENTS.md`](AGENTS.md).

---

## 1. Produktflater og Katalogstruktur

| Flate / Mappe | Formål | Kilde / Bygg |
| --- | --- | --- |
| **`/` (`index.html` + `sw.js`)** | **Produkt B — Spansk for ungdomsskolen (8.–10. trinn, A0–A1):** Lokal-først klasseromsapp uten innlogging med 2-faners toppmeny (`Øv`, `Min fremgang` + `For lærere` og `Innstillinger`), 2-spors velkomstskjerm (`8. trinn` A0 og `9.–10. trinn` A1), 1-klikks Google Drive / OneDrive-sikkerhetskopi (`CloudBackup` med File System Access API + lokal IndexedDB-håndtak og JSON-fallback), anbefalt læringsfeed og 5 snarveikort på `Øv` (**Gloser** A0–A1 med SM-2 og godkjent enkeltordlyd, **Verb** over 3 tider `presente`/`futuro`/`perfecto`, **Grammatikk** A0–A1, **Lytting** A0–A1 og **Preposisjonsjakt**), samlet `Min fremgang` (Drive/OneDrive-kort, ukens øving, utskrivbart mestringskort og 4 områdeoversikter), direkte hash-ruting og `/?demo=laerer`. Kanoniske datakataloger beholdes intakte i repoet. | `npm run build:app` synkroniserer `data/*`, `src/data/*`, `src/pronunciation-*.js`, kompilerer `dist/tailwind.css` og stempler `APP_BUILD`-hash i `index.html` og `sw.js`. |
| **`https://www.spanskeksamen.no/` (`eksamen/` + `eksamen-site/`)** | **Produkt A — Frittstående Eksamensverkstedet (eget domene):** 100 % statisk klientapp på eget Vercel-prosjekt (`spanskeksamen-www`, `rootDirectory: "eksamen-site"`, null Express-server) uten kryssnavigasjon til ungdomsskoleappen eller Feide/DBA. Gamle `www.spansk123.no/eksamen/` videresender `301` hit med bevart `?spor=`. Dekker 10. trinn muntlig (6 oppgaver, 26 innspilte sensorspørsmål, Svarløft), VGS Spansk I/II/III (11 sett med lesing, 4 regionale lydopptak og skriveverksted) og Utvidede tider (5 kategorier). | Bygges med `npm run build:eksamen` (`scripts/build-eksamen-site.mjs` -> `eksamen-site/dist/` inkl. `/about`, `/contact`, `/privacy`, `/llms.txt`, `/sitemap.xml`, `/og-image.png` og `audio/eksamen/`). |
| **`/laerer/`** | Lærerside rendyrket for ungdomsskolen (8.–10. trinn): 1-klikks elevforhåndsvisning, oversikt over de 46 undervisningstimene, budsjettgrunnlag for tilstandsløs skolekode og lokal Kapittel-QR-bygger (`/#kapittel=<token>`). Uten Feide/DBA- eller VGS-støy. | Statisk klientapp (`laerer/index.html`, `laerer/chapter-qr.js`, `laerer/qr-svg.js`, `laerer/laerer.css`). |
| **`/undervisning/`** | 46 ferdige 45-minutters undervisningstimer for 8.–10. trinn (4 gratis prøvetimer og 42 timer låst opp med tilstandsløs skolekode, helt uten konto eller DBA) med separat lærerside (`index.html`), elevside (`elev.html`), 3 lydhastigheter, elevark (PDF) og A/B-partnerkort (PDF). | Genereres av `scripts/build-lesson-plans.mjs` fra `data/lesson-themes.json`, `data/lesson-culture.json` og `data/vocabulary-canonical-review.json`; PDF-er bygges med `scripts/print-lesson-cards.mjs`. Tilgang styres uten database av `server/undervisning-access.js`. |
| **`docs/kultur/`** | 7 kulturopplegg (Jul i Spania og Chile + 6 Mundo AM-land) med glosekobling til hovedappen. | Genereres av `scripts/build-culture-preview.mjs` fra `data/culture-packages.json`. |
| **`/school` (`server/`)** | Frosset Feide/OIDC-skolebackend (klasseinvitasjon, lærergodkjenning, leksetildeling og minimert læreroversikt). Frikoblet fra offentlige ungdomsskole- og eksamensflater, beholdt intakt og testet for eventuelt senere behov. | Express 5 + PostgreSQL (RLS + separat `journalPool` for revokering/sletting). Frontend i `server/public/school.{html,js,css}`. Øvelseskatalog bygges av `scripts/build-school-content.mjs`. |
| **Offentlige tillits- og søkeruter** | `/about`, `/contact`, `/privacy`, `/besoksstatistikk.html`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `Accept: text/markdown`-innholdsforhandling og omdirigeringer (`/for-laerere`, `/skole`, `/personvern`, `/besoksstatistikk`). | `server/agent-readiness.js` og `server/vercel-app.js`; Vercel-staging bygges med `npm run build:vercel` (`public/`). |

---

## 2. Kildeautoritet (`data/` og `src/data/`) og Domenelogikk (`src/domain/`)

### Redigerbare datakilder
- [`data/vocabulary-canonical-review.json`](data/vocabulary-canonical-review.json) — **Eneste redigerbare kilde for standardgloser og godkjente svar (`es-no` / `no-es`).** Behold stabile `id`-er. `npm run sync:vocabulary` genererer `data/vocabulary-canonical.json` og oppdaterer `index.html`.
- [`data/approved-word-audio.json`](data/approved-word-audio.json) — 1 231 godkjente enkeltordopptak (577 `luvvoice-es-es`, 635 `google-ai-studio-es-es` i `audio/ord/` og 19 `refold-v1`) som dekker 1 226 av 1 227 standardgloser i `vocabulary-canonical-review.json` (inkl. alle 404 nye A2/B1-gloser og kollokasjoner i Fase 4 Bølge 1–4). Synkroniseres mot `index.html` med `npm run sync:word-audio` / `npm run check:word-audio`. Nye ordbolker eksporteres med `npm run export:word-audio-batches`, genereres via Gemini TTS (`scripts/generate-word-audio-gemini.mjs` med lagret `Spansk123-ES`-stemme) og klippes med `scripts/split-word-audio-batch.mjs`.
- [`data/vocabulary-recognition-theme.json`](data/vocabulary-recognition-theme.json) — «Spansk du kjenner igjen» (87 ord, startutvalg på 18, setningsbygging og ordfamilier).
- [`data/pronunciation-refold.json`](data/pronunciation-refold.json) + `src/pronunciation-*.js` — Uttaleskolen (10 temaer, 31 lydkort, 62 Refold-opptak). Synkroniseres med `npm run sync:pronunciation`.
- [`data/culture-packages.json`](data/culture-packages.json), [`data/lesson-themes.json`](data/lesson-themes.json), [`data/lesson-culture.json`](data/lesson-culture.json) — Kulturpakker og 45-minutters undervisningstimer.
- [`eksamen/exam-data.js`](eksamen/exam-data.js) + [`eksamen/exam-audio-manifest.json`](eksamen/exam-audio-manifest.json) — Eksamensoppgaver og 30 godkjente eksamensopptak (26 sensorspørsmål for 10. trinn og 4 VGS-lyttetekster). Manus og lyd prosesseres med `npm run export:exam-audio-batches` og `npm run process:exam-audio`.
- **`src/data/*.json`** — Strukturerte JSON-uttrekk for [`listening-stories.json`](src/data/listening-stories.json), [`dictation-stories.json`](src/data/dictation-stories.json), [`diagnosis-catalog.json`](src/data/diagnosis-catalog.json), [`grammar-lessons.json`](src/data/grammar-lessons.json), [`learning-catalog.json`](src/data/learning-catalog.json) og [`verbs.json`](src/data/verbs.json). Kontrolleres/synkroniseres med `npm run check:catalogs` / `npm run sync:catalogs`.

### Delte, DOM-frie domenemoduler (`src/domain/`)
- [`src/domain/answer-grading.js`](src/domain/answer-grading.js) — `normalizeAnswerText`, `normalizeAccentVariant`, `evaluateTypedAnswer`, `evaluateAcceptedTextAnswer`, `compareDictationAnswer`. Deles mellom lokal enhetstesting og serverens in-memory svarvurdering i `server/activity-catalog.js`.
- [`src/domain/sm2.js`](src/domain/sm2.js) — Ren SM-2-repetisjonsalgoritme (`calculateNextReview`, `getIntervalText`).
- [`src/domain/verb-conjugation.js`](src/domain/verb-conjugation.js) — Ren verbbøying for samtlige 13 verbtider (inkludert refleksive enklitika og `-ra`/`-se`-varianter for `imperfectoSubjuntivo`), brukt av `server/activity-catalog.js` og enhetstestet i `tests/verb-conjugation.test.mjs`.
- [`src/domain/cloze.js`](src/domain/cloze.js) — Ren luketekst-parsing (`[[1]]`-markører) og validering, enhetstestet i `tests/cloze.test.mjs`.
- [`src/domain/audio-paths.js`](src/domain/audio-paths.js) — URL-byggere for lyttehistorier og diktat (`listeningAudioUrl`, `dictationAudioUrl`, `getDictationAudioUrls`).
- [`src/domain/school-license.js`](src/domain/school-license.js) — Tilstandsløs HMAC-SHA256 skolekode (`SP123.*`) og tidssatt elevtokengenerering (`SP123E.*`) for de 46 undervisningstimene (null personopplysninger, null databaseavhengighet), inkludert de 4 gratis prøvetimene (`wordkeys-recognizable`, `hilsener`, `tall`, `jul-spania-chile`) og demokoden `SPANSK2026`. Genereres med `npm run license:create -- --school="..." --expires=YYYY-MM-DD`.

---

## 3. Lokal Lagringskontrakt (`localStorage`), Besøksstatistikk og Skole-Dataminimering

- **Lokal modus (`/` og `/eksamen/`):** Ingen serveroverføring fra Spansk på 1-2-3. Eleven kan i tillegg lagre og hente sin egen JSON-sikkerhetskopi i egen Google Drive eller OneDrive med 1 klikk via nettleserens lokale filvelger (File System Access API + lagret `FileSystemFileHandle` i lokal IndexedDB `spansk123_cloud_backup_v1`, med trygg fallback til vanlig JSON-nedlasting / `navigator.share`). Nøkler i `localStorage`:
  - `spanskSRData` / `spansk123_export_v1` (kortfremgang og eksportert JSON-sikkerhetskopi)
  - `spansk123_cloudBackupMeta_v1` (kun lokalt filnavn og tidspunkt for siste Drive/OneDrive-lagring; tømmes ved `clearAllLocalAppData()`)
  - `spansk123_practiceHistory` (30 dagers rullerende økthistorikk med `sessionId`, `assignmentId`, `xp`)
  - `spansk123_learningProgress_v1` (ferdighetsprogresjon, `placementBaseline`, `starResults` maks 20 boolske verdier, `verbForms`)
  - `spansk123_practiceLevel` (normalisert til `ungdomsskole`), `spansk123_starterBand` (`A0` for 8. trinn eller `A1` for 9.–10. trinn; eldre VGS-sikkerhetskopier migreres ikke-destruktivt til `A1`), `spansk123_teacherFocus_v1` (lokalt QR-lærerfokus med 7 dagers TTL) og `spansk123_dismissedLevelUpgrade`
  - `spansk123_quizStats_v1`, `spansk123_diagnosis_v2`, `spansk123_dictation_v1`, `spansk123_pronunciation_v1`, `spansk123_audioOnCorrect` (standard av), `spansk123_studentFeedback_v1`, `spansk123_exam_drafts_v1`
- **Besøksstatistikk:** Offentlige sider på `/` og `/undervisning/` (`undervisning/analytics.js`) bruker personvernsikret Vercel Web Analytics uten cookies, uten queryparametere og med streng allowlist (`pdf_download`, `audio_play`, `license_activate`). `/eksamen/`, `/laerer/`, `/school`, `/auth/`, `/api/`, `localhost`, preview-domener og `file://` er utelukket. Se [`docs/besoksstatistikk.md`](docs/besoksstatistikk.md).
- **Skolemodus (`/school`):** Lagrer **aldri** elevens rå fritekstsvar eller lydopptak i PostgreSQL eller logger. Kun minimert utfall (`outcome: 'correct' | 'incorrect'`, `attempt`, `hints_used`, `practice_session`) lagres i tabellen `learning_event` under RLS.

---

## 4. Verifikasjonsstige for Utviklere og AI-Agenter

1. **Rask helse- og enhetssjekk (< 5 sekunder):**
   - `npm run doctor` (eller `npm run doctor -- --json`)
   - `npm run check:fast` (kjører alle leksjons-, lyd-, glose-, katalog-, Tailwind- og offline-kontroller + `node --test tests/*.test.mjs`)
2. **Skolebackend (< 35 sekunder):**
   - `npm run test:school` (21 testfiler med PGlite/OIDC/RLS/recovery-tester i `tests/server/*.test.mjs`)
3. **Lokal forhåndsvisning av undervisningstimene:**
   - `npm run preview:undervisning`
4. **Målrettede nettlesertester:**
   - `npx playwright test tests/<spec>.spec.js --browser chromium`
   - `npm run test:elevreiser`
5. **Full leveranseport før commit/release:**
   - `npm run build:app && npm run test:all`
