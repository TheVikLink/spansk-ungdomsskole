# Oppgraderingsplan: Eksamensverkstedet for VGS Spansk I, II og III (LK20)

**Beads-sak:** `spansk-ungdomsskole-cayf` (oppfølging for hovedappens nivåvelger: `spansk-ungdomsskole-oc1z`)  
**Dato:** 8. desember 2026  
**Bakgrunn:** Tilbakemelding fra spansklærer (Spansk I, II og III ved Akademiet VGS Drammen) koblet mot UDIR/LK20 (`FSP6219`, `FSP6222`, `PSP5830`).

## Mål og avgrensning

1. Skille **VGS Spansk II** (`vgs-2`, `FSP6222`, ren A2, langsvar 150–200 ord, uten *subjuntivo* og *pluscuamperfecto*) fra **VGS Spansk III** (`vgs-3`, `PSP5830`, B1–B2, langsvar 220–320 ord inkl. formell/uformell e-post, blogginnlegg, sitatrefleksjon og drøftende tekst).
2. Bytte Del 1B-grammatikk i VGS II og III fra enkeltsetninger til **sammenhengende luketekster** (`clozeText`) med live utfylling og tilgjengelighet uten spoiler (`grammarTag` vises først etter svar).
3. Innføre **3-stegs ordteller** (inkludert `over-range` advarsel) og enhetlig **4-kriteriers UDIR-sjekkliste** uten karaktertall på alle 9 VGS-sett.
4. Flytte eksisterende 4 VGS-lydfiler ned som **Ekstra lytteøving (underveisvurdering)** under `vgs-1` (2 filer) og `vgs-3` (de 2 tidligere `vgs2-*.mp3`-filene, med uendrede filnavn på disk).
5. Utvide *Utvidede tider* med 5. kategori for **Pluskvamperfektum og konjunktiv i nåtid**.
6. Hovedappen (`index.html`) beholder sin 3-nivåsmodell i denne runden (`spansk-ungdomsskole-oc1z`).

## Berørte filer

- `eksamen/index.html`, `laerer/index.html`
- `eksamen/exam-data.js`, `eksamen/eksamen.js`, `eksamen/eksamen.css`
- `scripts/export-exam-audio-batches.mjs`
- `tests/audio-paths.test.mjs`, `tests/exam-workshop.test.mjs`, `tests/exam-and-teacher-pages.spec.js`
- `docs/STATUS.md`

## Verifisering

- `node --test tests/exam-workshop.test.mjs tests/audio-paths.test.mjs`
- `npx playwright test tests/exam-and-teacher-pages.spec.js tests/a-plus-student-journeys.spec.js --browser chromium`
- `npm run build:app`
- `npm run test:all` og `git diff --check`
