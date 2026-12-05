# Agent workflow reference

Detailed project instructions linked from [AGENTS.md](../AGENTS.md). Read the relevant section before changing the affected flow. This document holds workflow details and owner context; Beads remains the source of live task status. Moving instructions here does not relax them.

## Klasseromserfaring og salg — presisering 9. november 2026

Produkteieren opplyser at produktet ble utviklet med en egen 9. klasse hen underviste året før, med elevtilbakemeldinger og løpende tilpasning. Registrer dette som faktisk lærerledet klasseromsutvikling opplyst av produkteieren. En ny pilotskole, gratispilot, fem lærerprøver eller representasjon fra begge skoleslag er ikke krav før salg. Kundegjennomgang og frivillig utprøving kan fortsatt brukes ved behov.

Ikke utled at dagens Feide, sentrale lekser, læreroversikt, nye innholdspakker eller produksjonsdrift ble prøvd i den tidligere klassen; omfanget er ikke oppgitt. Behold konkrete feilrettinger, faglig kontroll av nytt/ukontrollert innhold, teknisk stagingverifikasjon og avtaler/godkjenning før den enkelte skole aktiveres. Ikke krev en ny pedagogisk pilot som erstatning for disse konkrete kontrollene. Eldre planer med obligatoriske pilotkrav overstyres av denne presiseringen.

## Google Drive Document Workflow

- Deliver documents directly as native Google Docs in the existing project folder structure. The verified [Spansk nettside folder](https://drive.google.com/drive/folders/1k3tAOUgt22FRmUhf3fINiYQWLg6pFtkY) contains the listening and dictation materials.
- Check the destination and existing documents first. Update the intended document in place when one exists. Preserve unrelated content and sharing settings.
- Verify the native document, destination and content after saving. Return the Google Docs link.

## Content audits and student feedback

### Content audit infrastructure

- `npm run extract:items` — extracts every curriculum item to `output/audit-items.json` (glossary, diagnosis, grammar, verbs, puzzles, prepositions, answer alternatives, definite forms).
- `npm run check:content-accuracy` — runs 13 mechanical invariant checks on the extracted catalog, including a targeted Norwegian-context n-for-ñ check (not a general spellchecker). With `scripts/reference-corpus.json`, three additional consistency checks run: synonym coverage in each direction and corpus orphans. This corpus is largely derived from the app and is not independent validation. Translation idiomaticity and distractor validity still require expert review; the command always discloses that these do not run.
- `tests/content-accuracy.test.mjs` — mutation-tests the real audit command and checks known ñ mistakes, correct Unicode forms, legitimate n-words, and honest audit coverage reporting. Included in `test:all`.
- `tests/answer-acceptance-fuzz.spec.js` — fuzz-tests every glossary pair, diagnosis answer, and verb conjugation for correct acceptance, accent/ñ classification, and definite-form acceptance.
- `tests/student-feedback.spec.js` — regression tests for the student feedback channel (storage, export, delete, anonymity, reset).

### Student feedback channel privacy model

Students can flag items they believe were unfairly marked wrong via a «Jeg mener svaret mitt er riktig» button after wrong answers in vocabulary, mixed quiz, verb, and grammar sessions.

**Data collected:** item reference, prompt shown, student answer, expected answer, student explanation (free-text), student label (anonymous by default), timestamp.

**Storage:** `localStorage` key `spansk123_studentFeedback_v1`, schema v1. No automatic transmission. Teacher exports JSON manually from Settings → Tilbakemeldinger. `resetAllData()` clears feedback.

**Guardrail compliance:** Not silent (student actively writes and saves). No backend. No third-party services. Anonymous by default. Export is manual. Documented in README.md.

## Feature-specific checks

- Local vocabulary/import/export/progress: read the storage and migration code in `index.html`; test old and new JSON payloads and recovery. Teacher vocabulary remains independent of the canonical vocabulary source. `eksempel-gloser-laerer.json` is an import example.
- Word audio & exam audio workflows: approved word audio (`data/approved-word-audio.json`, 596 entries in `audio/ord/` and Refold) syncs via `npm run sync:word-audio` and verifies via `npm run check:word-audio`. Export prioritized Luvvoice batches with `npm run export:word-audio-batches` and split/normalize with `scripts/split-word-audio-batch.mjs`. Exam Workshop audio (`eksamen/exam-audio-manifest.json`, 30 tracks in `audio/eksamen/`) exports via `npm run export:exam-audio-batches` and processes via `npm run process:exam-audio`. See project skills `spansk123-word-audio` and `spansk123-salg`.
- Fast local verification: run `npm run doctor -- --json` for a quick health/sync check and `npm run check:fast` for all static checks plus Node unit tests (`tests/*.test.mjs`).
- Eksamensverkstedet (`/eksamen/`) and `/laerer/` Kapittel-QR: both store zero data on the server (`spansk123_exam_drafts_v1` in `localStorage` for exam drafts; `#kapittel=<token>` URL hash for QR chapter sessions) and use only pre-recorded `audio/eksamen/` tracks.
- Homework page (`#homeworkPage`) and Settings backup UI: preserve 100% of local JSON assignment import (`#assignmentImportDisclosure`) and progress export/import (`#progressBackupDisclosure` + collapsible backup section in `showSettings()`), but keep those JSON dropzones collapsed by default so pupils see a clean weekly homework view while Feide school mode lives separately at `/school`.
- Grammar exercises and feed depth: when adding or editing items in `grammarTopics`, keep `grammarExerciseContextNo` aligned (or guard with `?? exercise.no`) so `.grammar-norwegian-context` never becomes `undefined`, verify every `skillId` stays at >= 5 exercises via `tests/grammar-microskill-depth.test.mjs`, and run `tests/all-grammar-journey.spec.js` and `tests/home-learning-feed.spec.js`.
- Local homework/Google Forms: read `README.md` and the relevant code in `index.html`; verify the existing Forms assumptions before changing IDs or submission shape. The server-backed school assignment flow is a separate path; inspect `server/` and `docs/feide/` for that work.
- School accounts, teacher views, homework or cloud progress: start from the existing written data/privacy model and document any change in data, purpose, retention, access, deletion and export. Prefer pseudonymous student identifiers; separate teacher/admin data from learning events. Design account recovery and classroom handoff before replacing local-only progress.
- Reading/pronunciation: microphone permission must be explicit and contextual. Transient self-recording permission does not authorize speech recognition, transcription or scoring, even on-device. Any new reading-feedback processing requires separate owner authorization and a documented privacy model; if authorized, prefer on-device processing where practical and formative feedback rather than grading. Never persist raw audio under the current permission.
- Dictation: provide predictable replay controls. Accept punctuation/accent variants only when pedagogically intended; keep exact-match modes available for word-for-word listening.

## Adversarial QA og regelen «Bug til klasse»

Testsystemet for Spansk på 1-2-3 er delt i fire lag for å fange både tekniske kontraktsbrudd, UX-glipper, miljødrift og langtidstilstand:

1. **Lag 1 (Kontrakt- og kaos-E2E):** `npm run test:chaos` (`tests/adversarial-contracts-and-chaos.spec.js` + `tests/helpers/chaos-harness.js`) kjører over ekte HTTP med CSP uten `showMainApp()`-snarveier, og sjekker tastatur-, repeat-key-, fokus-, autolyd-av-, dirty-storage-, `visibilitychange`-, reload- og `goBack()`-invarianter samt seeded tilfeldig nivåsjekk. Kjøres i `npm run test:all` og nattlig med `SPANSK123_CHAOS_SEED=random` i `.github/workflows/nightly-chaos.yml`.
2. **Lag 2 (Uavhengig Adversarial QA):** Før sammenslåing av større brukerflyt-PR-er og før produksjonsendringer kjøres en uavhengig nettleseragent med målene i [`docs/qa/adversarial-qa-playbook.md`](qa/adversarial-qa-playbook.md) uten tilgang til kildekoden.
3. **Lag 3 (Syntetisk produksjonspuls):** `npm run test:prod-pulse` (`tests/live-prod-pulse.spec.js`) kjøres hver 6. time mot `https://www.spansk123.no` via `.github/workflows/prod-pulse.yml` med streng analyse-hygiene (`DNT: 1`, `Sec-GPC: 1`, null kall til `/_vercel/insights/`), og sjekker `sw.js`/`dist/tailwind.css`-versjonsmatch, kjerneflyt, godkjent ordlyd og offentlige ruter.
4. **Lag 4 (Akselerert Kanari-elev):** `npm run test:canary` (`tests/canary-student-lifecycle.spec.js`) simulerer 14 dager i samme nettleserprofil via ekte UI, `page.clock` og full JSON eksport/nullstilling/import.

**Regel ved manuelt funnede feil (2-minutters post-mortem før rettelsen slås sammen):**

1. **Hvorfor slapp feilen gjennom?** (Ble den bare testet over `file://`, med `page.evaluate`-snarveier, med ren `localStorage`, med museklikk i stedet for `Enter`/holdt tast, eller bare som punkttest?)
2. **Hvilken generell invariant eller kaos-regel fanger hele feilklassen?** Legg regelen inn i `tests/adversarial-contracts-and-chaos.spec.js` eller [`docs/qa/adversarial-qa-playbook.md`](qa/adversarial-qa-playbook.md) i samme endring som feilrettingen.

## Beads command reference

```bash
bd --no-daemon ready --json
bd --no-daemon list --status=in_progress --json
bd --no-daemon create --title="..." --type=task --priority=2
bd --no-daemon update <id> --claim --status=in_progress
bd --no-daemon dep add <child> <parent>
bd --no-daemon close <id>
bd --no-daemon sync
```

Use `--type=bug` or `--type=feature` when appropriate. Never use `bd edit` in agent sessions; it opens an interactive editor.
