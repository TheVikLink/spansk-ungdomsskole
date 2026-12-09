# ARCHITECTURE.md – Spansk på 1-2-3

Énsides teknisk arkitektur- og modulkart for utviklere og AI-kodeagenter.  
For operativ prosjektstatus, se [`docs/STATUS.md`](docs/STATUS.md). For ufravikelige regler og personvern, se [`AGENTS.md`](AGENTS.md).

---

## 1. Produktflater og Katalogstruktur

| Flate / Mappe | Formål | Kilde / Bygg |
| --- | --- | --- |
| **`/` (`index.html` + `sw.js`)** | Lokal-først klasseromsapp uten innlogging (3-faners elevmeny `Øv`, `Utforsk`, `Mitt nivå` + `Nivå`-pille og `For lærere`, 5-spors trinnstart, adaptiv nivåsjekk A0–B1 med ikke-destruktiv grunnlinje, trelags frontlinjerutet læringsfeed og Dagens quiz, nivåførst Kunnskapskart med båndvelger og `0–5` øktdelta, 1 227 SM-2-gloser og uttrykk med 1 231 godkjente enkeltordopptak, 78 verb over 13 verbtider, 24 grammatikktemaer med 15 sammenhengende A2/B1-luketekster, 8 leksjoner, Kunnskapskart med 91 ferdigheter, 9 lyttehistorier, 5 diktater, Uttaleskolen, spill, lokal ukeslekse, hash-ruting og `/?demo=laerer`). | `npm run build:app` synkroniserer `data/*`, `src/data/*`, `src/pronunciation-*.js`, kompilerer `dist/tailwind.css` og stempler `APP_BUILD`-hash i `index.html` og `sw.js`. |
| **`/eksamen/`** | Eksamensverkstedet for 10. trinn muntlig (6 oppgaver, 26 innspilte sensorspørsmål, Svarløft), VGS Spansk I/II (6 sett med lesing, 4 regionale lydopptak og skriveverksted) og Utvidede tider (4 kategorier). | Statisk klientapp (`eksamen/index.html`, `eksamen/eksamen.js`, `eksamen/exam-data.js`, `eksamen/eksamen.css`, `eksamen/exam-audio-manifest.json`, `audio/eksamen/`). |
| **`/laerer/`** | Lærerside med trinnvis inngang (8.–10. trinn og VGS), 1-klikks elevforhåndsvisning, budsjettgrunnlag og lokal Kapittel-QR-bygger (`/#kapittel=<token>`, v1-gloseliste og kompakt `@v2` innenfor 370 bytes med fokus på nivå, grammatikk, verbtid eller lytting, også uten gloser). | Statisk klientapp (`laerer/index.html`, `laerer/chapter-qr.js`, `laerer/qr-svg.js`, `laerer/laerer.css`). |
| **`/undervisning/`** | 46 ferdige 45-minutters undervisningstimer (4 gratis prøvetimer og 42 timer inkludert i Skolepakke med Feide, låst opp med tilstandsløs skolekode) med separat lærerside (`index.html`), elevside (`elev.html`), 3 lydhastigheter, elevark (PDF) og A/B-partnerkort (PDF). | Genereres av `scripts/build-lesson-plans.mjs` fra `data/lesson-themes.json`, `data/lesson-culture.json` og `data/vocabulary-canonical-review.json`; PDF-er bygges med `scripts/print-lesson-cards.mjs`. Tilgang styres uten database av `server/undervisning-access.js`. |
| **`docs/kultur/`** | 7 kulturopplegg (Jul i Spania og Chile + 6 Mundo AM-land) med glosekobling til hovedappen. | Genereres av `scripts/build-culture-preview.mjs` fra `data/culture-packages.json`. |
| **`/school` (`server/`)** | Feide/OIDC-skolemodus: klasseinvitasjon, lærergodkjenning, leksetildeling fra undervisningstimene, «Fra læreren»-prioritet i feeden og minimert læreroversikt. Viser offentlig informasjonsside når skoleruntime ikke er konfigurert. | Express 5 + PostgreSQL (RLS + separat `journalPool` for revokering/sletting). Frontend i `server/public/school.{html,js,css}`. Øvelseskatalog bygges av `scripts/build-school-content.mjs`. |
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

- **Lokal modus (`/` og `/eksamen/`):** Ingen skyoverføring. Nøkler i `localStorage`:
  - `spanskSRData` / `spansk123_export_v1` (kortfremgang og eksportert JSON-sikkerhetskopi)
  - `spansk123_practiceHistory` (30 dagers rullerende økthistorikk med `sessionId`, `assignmentId`, `xp`)
  - `spansk123_learningProgress_v1` (ferdighetsprogresjon, `placementBaseline` fra adaptiv nivåsjekk uten falske forsøk, `starResults` maks 20 boolske verdier, `verbForms`)
  - `spansk123_practiceLevel` (`ungdomsskole`, `vgs1`, `vgs2`), `spansk123_starterBand` (`A0`, `A1`, `A2`, `B1`), `spansk123_teacherFocus_v1` (lokalt QR-lærerfokus med 7 dagers TTL) og `spansk123_dismissedLevelUpgrade` (utsatt nivåoppgraderingsforslag)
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
