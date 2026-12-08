# Plan for Steg 2: Målrettet VGS II- og B1-løft (Alternativ A)

**Dato:** 8. desember 2026  
**Godkjent veivalg:** Alternativ A (Målrettet B1-løft med ærlig posisjonering, og ren datastruktur klar for evt. Alternativ B senere)  
**Bygger på:**
- Steg 1A (Eksamensverkstedet VGS I–III): [`2026-12-08_eksamensverksted-vgs-oppgradering.md`](2026-12-08_eksamensverksted-vgs-oppgradering.md) (Beads `spansk-ungdomsskole-cayf`, fullført)
- Steg 1B (Nivåkonflikten og `/laerer/`-posisjonering, pågående hos annen agent): Beads `spansk-ungdomsskole-oc1z` (samkjøring av 4 LK20-nivåer i `/`, `/laerer/` og `/eksamen/` + ærlig posisjonering på `/laerer/`)

**Beads-saker for Steg 2 (kilde for ansvar, status og rekkefølge):**
- Fase 1: `spansk-ungdomsskole-bb74` (aktiv – delt verbbøying i `src/domain/verb-conjugation.js` og komplett Feide-katalog for alle verbtider + A0–B1-lytting)
- Fase 2: `spansk-ungdomsskole-cpmw` (avhenger av `oc1z` og `bb74`)
- Fase 3: `spansk-ungdomsskole-9x7s` (avhenger av `oc1z`)
- Fase 4: `spansk-ungdomsskole-0e9z` (avhenger av `oc1z`)

---

## 1. Mål, vedtatte beslutninger og avgrensning

### Vedtatte eierbeslutninger
1. **Strategisk veivalg (Alternativ A):** Prioriter et fokusert, helhetlig løft for VGS I–II (A1–A2) og B1-kjerne for VGS III fremfor et komplett B2-læreverk nå. Hold datastrukturene modulære slik at et eventuelt Alternativ B (lengre B1/B2-lytte- og lesetekster, skriveøkt i hovedappen, nye VGS II/III-undervisningstimer og utvidet B2-ordforråd) kan bygges videre uten omskriving.
2. **4-nivås LK20-synkronisering (1:1 med `/eksamen/`):**
   - `ungdomsskole` – **Ungdomsskole (A0–A1)**
   - `vgs1` – **VGS Spansk I (A1–A2)** (`FSP6219`)
   - `vgs2` – **VGS Spansk II (A2)** (`FSP6222`, ren A2 uten *subjuntivo* og *pluscuamperfecto*, i samsvar med `/eksamen/?spor=vgs-2`)
   - `vgs3` – **VGS Spansk III (B1)** (`PSP5830`, full B1-kjerne inkludert *subjuntivo*, *imperfecto de subjuntivo*, *pluscuamperfecto* og eksamenstrening)
3. **Ordforråd og ordlyd i inkrementelle bølger:** Utvid standardordforrådet med 300–500 høyfrekvente A2/B1-ord og kollokasjoner i bølger på ca. 100 ord. Hver bølge leveres med eiergodkjente, pregenererte enkeltordopptak fra **Google AI Studio (`google-ai-studio-es-es`)** splittet med `ffmpeg` og registrert i `data/approved-word-audio.json`, slik at lyddekningen holdes rundt 99 % hele veien.

### Hva som bevisst holdes utenfor Steg 2 (utsatt til evt. Alternativ B)
- Komplett B2-ordforråd på 800–1 500+ nye ord (lærere dekker lærebokspesifikke B2-ord med Kapittel-QR og egne ordlister).
- Nye lange, autentiske B1/B2-lyttehistorier og lesetekster utover de 9 eksisterende lyttehistoriene og de 9 VGS-settene i `/eksamen/`.
- Fritekst-skriveverksted inne i hovedappen `/` (skriving forblir i `/eksamen/` og `/undervisning/`).
- Nye 45-minutters VGS II/III-undervisningstimer under `/undervisning/`.

---

## 2. Kildeautoritet og ufravikelige rammer

- **Synk-retning for kataloger (viktig):**
  - `verbDatabase`, `grammarTopics`, `learningCatalog`, `LISTENING_STORIES` og `diagnosis-catalog` har levende kilde i `index.html` og eksporteres *ut* til `src/data/*.json` via `npm run sync:catalogs` (`scripts/sync-catalogs.mjs`). Rediger alltid `index.html` først og kjør `npm run sync:catalogs` (eller `npm run build:app`).
  - Standardgloser redigeres **kun** i `data/vocabulary-canonical-review.json` med stabile `vocab-XXXX`-ID-er, og synkroniseres *inn* i `index.html` og `data/vocabulary-canonical.json` via `npm run sync:vocabulary`.
- **Lyd og TTS:** All modellyd må være pregenerert og eiergodkjent (**Google AI Studio `google-ai-studio-es-es`** for nye glosebølger; eksisterende `refold-v1`, `luvvoice-es-es` og `google-ai-studio-es-es` beholdes urørt). Aldri bruk nettleser-, OS- eller sky-TTS som fallback. `spansk123_audioOnCorrect` forblir **av som standard** med ett-klikks bryter og tastaturfokus på «Neste».
- **Grammatikkdybde:** Hver publisert `skillId` i `grammarTopics` må ha minst 5 fullstendige oppgaver med norsk kontekst (`tests/grammar-microskill-depth.test.mjs`).
- **Personvern og dataminimering:** Lokal modus (`/`, `/eksamen/`, `/laerer/`) sender ingen elevdata ut av enheten. Skolemodus (`/school`, `server/`) lagrer fortsatt kun minimert utfall (`correct` / `incorrect`), aldri rå elevtekst eller lyd, og beholder eksisterende RLS- og snapshot-kontrakter.
- **Typografi og språk:** Klar bokmål uten midtpunkt (U+00B7) i UI, tekster, utskrifter og dokumentasjon.

---

## 3. Faseplan (4 selvstendige, leverbare faser)

Hver fase utvikles på egen `codex/`-gren fra `main`, verifiseres med `npm run build:app && npm run test:all` og leveres som én avgrenset PR før neste fase starter (eller med tydelig filgrense der Fase 2–4 følger etter Fase 1).

---

### Forutsetning (Steg 1B, annen agent): 4-nivås LK20-nivåvelger og `/laerer/`-posisjonering
**Beads:** `spansk-ungdomsskole-oc1z` (eies og leveres av annen økt i `/`, `/laerer/` og `/eksamen/` – røres ikke samtidig for å unngå filkonflikter i `index.html`)

### Fase 1: Delt verbbøying og komplett Feide-katalog (alle verbtider + A0–B1-lytting)
**Beads:** `spansk-ungdomsskole-bb74` (fil-disjunkt med `oc1z`, kan leveres umiddelbart uten å redigere `index.html`)

#### 1A. Nivåmodell (leveres av `oc1z` og legges til grunn for Fase 2–4)
| Nivå-ID | Kortnavn | Visningsnavn | CEFR-tak (`rank`) | Standard `starterBand` | Lag 3 Eksamenskort og `/eksamen/`-arv |
| --- | --- | --- | --- | --- | --- |
| `ungdomsskole` | `Ungdomsskole` | `Ungdomsskole (A0–A1)` | `1` (A1) | `A0` (eller `A1` for 9.–10. trinn) | Omitted i Lag 3 (`10-trinn` i Utforsk) |
| `vgs1` | `VGS I` | `VGS Spansk I (A1–A2)` | `2` (A2) | `A1` (A1-start med A2 tilgjengelig) | `eksamen/index.html?spor=vgs-1` |
| `vgs2` | `VGS II` | `VGS Spansk II (A2)` | `2` (A2) | `A2` (A2-frontlinje, uten B1) | `eksamen/index.html?spor=vgs-2` |
| `vgs3` | `VGS III` | `VGS Spansk III (B1)` | `3` (B1) | `B1` (B1-frontlinje og B1-kjerne) | `eksamen/index.html?spor=vgs-3` |

**Kritiske kontrakts- og migrasjonspunkter i `index.html`, `laerer/` og `eksamen/`:**
1. **`PRACTICE_LEVELS` og `normalizePracticeLevel` (`index.html`):**
   - Legg til `vgs3` (`rank: 3`, `shortLabel: 'VGS III'`, `badge: 'B1'`, `label: 'VGS Spansk III (B1)'`).
   - Oppdater `vgs1` (`A1–A2`, `rank: 2`) og `vgs2` (`A2`, `rank: 2`, uten *subjuntivo*/*pluscuamperfecto* i beskrivelsen).
   - `normalizePracticeLevel`: `'vgs3' | 'vgs-3' | 'b1' -> 'vgs3'`, `'vgs2' | 'vgs-2' | 'a2' -> 'vgs2'`, `'vgs1' | 'vgs-1' -> 'vgs1'`, `'ungdomsskole' | 'a0-a1' | 'a0_a1' | 'a1' -> 'ungdomsskole'`.
   - Oppdater alle direkte `level === 'vgs2'`-sjekker for B1 (inkludert `getDefaultStarterBandForLevel`, `getStarterBand`, `resolveRequiredLevelForTeacherFocus`, `refreshPracticeLevelViews`, `WELCOME_TRACKS`, `getHomeRecommendationReason`, `getHomeFeedCards`, `startTeacherFocusActivity`, `getDefaultBrainmapBand`, `getBandLabel`, `getBandPracticeLevel`, nivåoppgraderingsforslag og innstillingsmodalen).
2. **Bakoverkompatibilitet og skånsom migrering av lokal lagring og eksport/import:**
   - All faglig progresjon i `spanskSRData` og `spansk123_learningProgress_v1` er nøklet per kort og `skillId`, ikke per nivå, så ingen elevdata går tapt.
   - Dersom eksisterende `localStorage` eller importert `spansk123_export_v1` har `practiceLevel === 'vgs2'` **samtidig** som `starterBand === 'B1'` (eller `placementBaseline` fra gammel B1-plassering), løftes aktivt nivå sømløst til `'vgs3'` ved lasting/import slik at tidligere B1-elever ikke mister tilgang til verbtider og B1-grammatikk. Ren `vgs2` uten B1-flagg beholdes som `vgs2` (A2).
   - Legg til eksplisitte regresjonstester for gammel eksport (`vgs2` + `B1` -> `vgs3`, `vgs2` uten `B1` -> `vgs2`) og ny eksport (`vgs3` -> `vgs3`).
3. **Velkomstskjerm (`WELCOME_TRACKS`) og Kunnskapskart (`Mitt nivå`):**
   - `WELCOME_TRACKS` beholder 4 tydelige trinnkort for rask 1-klikks start (`a0` -> `ungdomsskole/A0`, `a1` -> `ungdomsskole/A1`, `a2` -> `vgs2/A2` med tydelig støtte for VGS I/II i innstillinger, `b1` -> `vgs3/B1`) — eller 5 trinnkort dersom VGS I og VGS II vises separat. Verifiser lesbarhet på mobil (390 px) og desktop.
   - Kunnskapskartet beholder 3 CEFR-bånd (`A0–A1`, `A2`, `B1`), der `A2` er aktivt bånd for både `vgs1` og `vgs2` (etikett «VGS Spansk I og II (A2)») og `B1` peker til `vgs3` («VGS Spansk III (B1)»).
4. **`eksamen/eksamen.js` og `laerer/`:**
   - `eksamen/eksamen.js`: arver `vgs3` -> `vgs-3`, `vgs2` -> `vgs-2`, `vgs1` -> `vgs-1`.
   - `laerer/index.html`: oppdater `#chapterQrLevel` til alle 4 nivåer og oppdater lenke- og veiledningstekster.
   - `laerer/qr-svg.js` og dekoderen i `index.html`: legg til kompakt `@v2`-kode `'3' <-> 'vgs3'` (behold `'u'`, `'1'`, `'2'` bakoverkompatible).

#### 1B. Delt domenemodul `src/domain/verb-conjugation.js`
- Trekk ut den rene, DOM-frie bøyningslogikken (`REFLEXIVE_PRONOUNS`, `HABER_PRESENTE`, `HABER_IMPERFECTO`, `attachGerundioPronoun`, `getVerbConjugationForms`, `getVerbAcceptedForms`) til `src/domain/verb-conjugation.js`.
- Gjenbruk modulen direkte i `server/activity-catalog.js` og enhetstest den i `tests/verb-conjugation.test.mjs`, mens `index.html` speiler/bruker samme logikk og kontrakt (uten å kreve bundler i statisk offline-modus).

#### 1C. Komplett Feide-katalog (`scripts/build-school-content.mjs` og `server/activity-catalog.js`)
- **Lytting (alle 9 eksisterende lokale historier, 0 nye lydopptak):**
  - Utvid `scripts/build-school-content.mjs` til å hashe og kopiere lydfilene for samtlige 9 historier i `src/data/listening-stories.json` til `server/content-media/` og skrive `listeningStories: [...]` i `server/content-catalog.json` (behold `listening` for `leo-sevilla` for full bakoverkompatibilitet).
  - Eksponer alle 9 historier i `server/activity-catalog.js` med tydelige nivåetiketter (`A0`, `A1`, `A2`, `B1`) og stabile ID-er (`listening.leo-sevilla.v1` uendret; nye som `listening.sofia-bilbao-a2.v1`, `listening.tomas-buenos-aires-b1.v1`, `listening.clara-granada-b1.v1`, `listening.andres-guadalajara-b1.v1` mfl.).
- **Verbbøying (alle 12 eksisterende verbtider, forberedt for 13. tid i Fase 2):**
  - Behold eksisterende ID-er (`verbs.present.v1`, `verbs.vgs.present.v1`, `verbs.vgs.indefinido.v1`) uendret for bakoverkompatibilitet med lagrede oppgave-snapshots.
  - Legg til nivåinndelte aktiviteter for de resterende tidene via `src/domain/verb-conjugation.js`:
    - A1: `futuro` (ir a), `perfecto`, `gerundio`
    - A2: `imperfecto`, `reflexive` (presens/indefinido)
    - B1: `futuroSimple`, `condicional`, `imperativoAfirmativo`, `imperativoNegativo`, `subjuntivo`, `pluscuamperfecto`
  - Sørg for at `gradeQuestionResponse` i `server/activity-catalog.js` godtar refleksive og sammensatte varianter via `getVerbAcceptedForms` ved skrivesvar.

#### Berørte filer i Fase 1 (`spansk-ungdomsskole-bb74`)
- `src/domain/verb-conjugation.js` (ny)
- `scripts/lib/extract-all-items.mjs`, `scripts/build-school-content.mjs`
- `server/activity-catalog.js`, `server/content-catalog.json`, `server/content-media/`
- `tests/verb-conjugation.test.mjs` (ny), `tests/server/activity-catalog.test.mjs`

*(4-nivås filene `index.html`, `eksamen/eksamen.js`, `laerer/index.html`, `laerer/qr-svg.js`, `server/agent-readiness.js` og `tests/practice-level.spec.js` eies av Steg 1B / `spansk-ungdomsskole-oc1z`.)*

---

### Fase 2: Verbløft (`imperfectoSubjuntivo` + 25–30 høyfrekvente B1-verb)
**Beads:** `spansk-ungdomsskole-cpmw` (avhenger av `oc1z`)

#### 2A. Ny 13. verbtid: `imperfectoSubjuntivo` (Imperfektum konjunktiv)
- Legg til eksplisitt 6-personers array `imperfectoSubjuntivo` (`-ra`-former som kanonisk form: *hablara, hablaras, hablara, habláramos, hablarais, hablaran*, og uregelrette stammer som *fuera, tuviera, hiciera, pudiera, quisiera, dijera, viniera, supiera, pusiera, trajera, durmiera, pidiera, sintiera, eligiera, siguiera, consiguiera, diera, viera, hubiera*) på **alle** verb i `verbDatabase` i `index.html`.
- **Aksept av `-se`-former:** Utvid `getVerbAcceptedForms` i både `src/domain/verb-conjugation.js` og `index.html` slik at tilsvarende `-se`-form (*hablase, hablases, hablase, hablásemos, hablaseis, hablasen*; *tuviese*, *fuese* osv.) automatisk godtas som riktig når eleven skriver svaret (både i hovedappen og i Feide-leksene). Vis tydelig kort forklaring ved behov.
- **UI og koblinger:**
  - `VERB_TENSE_LABELS` og `#verbTenseSelector` (`data-tense="imperfectoSubjuntivo" data-min-level="B1"`).
  - Ny ferdighet `b1.verbs.imperfecto_subjuntivo` i `learningCatalog` (Kunnskapskartet + læringsfeed + Dagens quiz på VGS III).
  - Kontekstmal i Dagens quiz (f.eks. *Si yo ___ / Ojalá ___* for naturlig bruk i hypotetiske *si*-setninger).
  - Legg til `imperfectoSubjuntivo` i `laerer/index.html` (`#chapterQrVerbTense`), `resolveRequiredLevelForTeacherFocus` (-> `vgs3`) og `server/activity-catalog.js` (`verbs.vgs.imperfecto-subjuntivo.v1`).
  - Koble med eksisterende `diag.b1.*`-spørsmål (som allerede tester *tuviera* i diagnosekatalogen) og vurder ett dedikert B1-verbspørsmål i diagnosekatalogen.

#### 2B. 25–30 nye høyfrekvente B1-verb (fra 50 til ~75–80 verb totalt)
Foreslått kuratert utvalg med høy eksamens-, drøftings- og hverdagsfrekvens (dekker regelrette, stammeendrende, ortografiske skifter `-car/-gar/-zar/-ger/-guir`, `-uir` og refleksive):
- **Argumentasjon, samfunn og vurdering (10):** `proponer`, `suponer`, `lograr`, `evitar`, `reducir`, `fomentar`, `exigir`, `dudar`, `advertir`, `destacar`
- **Handling, endring og løsning (10):** `mantener`, `ofrecer`, `resolver`, `permitir`, `impedir`, `influir`, `depender`, `sustituir`, `abordar`, `reflejar`
- **Refleksive og hverdag/studier B1 (8):** `comprometerse`, `adaptarse`, `quejarse`, `arrepentirse`, `darse cuenta` (eller enkeltverb `esforzarse`), `atreverse`, `aprovechar`, `compartir`
*(Endelig liste på 25–30 enkeltverb kvalitetssikres mot eksisterende 50 verb og `check:content-accuracy` slik at samtlige 13 tider, partisipp, gerundium og imperativ er 100 % korrekte.)*
- Oppdater verbfokus-knappen `vgs-b1` i `getVerbFocusKeys()` slik at den dekker B1-verbene i håndterbare delmengder (evt. del B1-fokus i *B1 samfunn og meninger* og *B1 refleksive og stammeendrende*).
- Kjør `npm run sync:catalogs` for å oppdatere `src/data/verbs.json` og `src/data/learning-catalog.json`, og `npm run build:school-content` for Feide-katalogen.

#### Berørte filer i Fase 2
- `index.html`, `src/domain/verb-conjugation.js`, `src/data/verbs.json`, `src/data/learning-catalog.json`, `src/data/diagnosis-catalog.json`
- `laerer/index.html`, `server/activity-catalog.js`, `server/content-catalog.json`
- `tests/verb-conjugation.test.mjs`, `tests/practice-level.spec.js`, `tests/server/activity-catalog.test.mjs`

---

### Fase 3: A2/B1-grammatikkdybde og luketekst (`clozePassages`) i hovedappen
**Beads:** `spansk-ungdomsskole-9x7s` (avhenger av `oc1z`)

#### 3A. 3–4-doble dybden i eksisterende A2/B1-grammatikk (75 -> ~185 oppgaver)
Utvid samtlige 10 eksisterende A2/B1-temaer i `grammarTopics` til **18–20 varierte oppgaver per ferdighet** (slik at 10-oppgavers økter i `selectGrammarExercises` ikke gjentar samme sett hver gang):
- **A2-temaer (5 temaer, fra 39 til ~95 oppgaver):**
  - `porPara` (8 -> 18–20)
  - `objectPronouns` (12 -> 18–20, balansert mellom `a2.pronouns.direct_indirect` og `b1.pronouns.double_se_lo`)
  - `relativePronouns` (6 -> 18–20)
  - `comparatives` (6 -> 18–20)
  - `pastContrast` (7 -> 18–20)
- **B1-temaer (5 temaer, fra 36 til ~100 oppgaver):**
  - `subjuntivo` (6 -> 18–20)
  - `pluscuamperfecto` (6 -> 18–20)
  - `serEstarB1` (6 -> 18–20)
  - `siClausesIndirect` (12 -> 30–36: 15–18 på `b1.clauses.si_conditions` inkl. type 2 med *imperfecto de subjuntivo*, og 15–18 på `b1.clauses.indirect_speech`)
  - `discourseConnectors` (6 -> 18–20)

#### 3B. 3 nye B1-grammatikktemaer (+54–60 oppgaver -> totalt ~240–260 A2/B1-oppgaver)
Legg til tre nye temaer i `grammarTopics` (med kort teori, norsk oversettelse, 4 troverdige distraktorer og konkret regelhint på hvert spørsmål) + tilsvarende `skillId`-er i `learningCatalog`, `laerer/index.html` (Kapittel-QR) og `server/activity-catalog.js`:
1. **`indicativoVsSubjuntivo`** (`b1.verbs.indicativo_vs_subjuntivo`): Kontrast mellom visshet og tvil (*creo que* vs. *no creo que*), fremtid vs. vane etter *cuando*, faktum vs. hypotese etter *aunque*.
2. **`pasivaSeImpersonal`** (`b1.grammar.pasiva_se`): *Se pasiva refleja* (*se habla español*, *se venden entradas*), upersonlig *se* (*se vive bien aquí*) og enkel handlings-/tilstandspassiv (*fue construido* vs. *está cerrado*).
3. **`perifrasisVerbales`** (`b1.verbs.perifrasis`): Høyfrekvente B1-verbalperifraser (*llevar + gerundium*, *seguir + gerundium*, *dejar de + inf.*, *volver a + inf.*, *acabar de + inf.*, *ponerse a + inf.*, *tener que / deber + inf.*).

#### 3C. Gjenbruk av luketekst-formatet (`[[1]]`) fra `/eksamen/` i hovedappen
- **Datamodell (trygg mot eksisterende tester og Feide):**
  - Behold `exercises: [...]` som standardkilde for enkeltsetninger, `tests/grammar-microskill-depth.test.mjs` og `scripts/lib/extract-all-items.mjs` / Feide.
  - Legg til valgfritt felt `clozePassages: [...]` på alle 13 A2/B1-temaer (1–2 sammenhengende spanske tekster per tema, 5–6 luker per tekst, med `[[1]]`-markører, `title`, `clozeText`, `blanks: [{ number, skillId, answer, options, explanation }]`).
- **UI og elevflyt i hovedappen (`index.html`):**
  - På temasiden for A2/B1-grammatikk (og som valgfri fane/knapp ved siden av «Øv enkeltsetninger»): vis **«Luketekst i kontekst»** med samme interaktive mønster som `eksamen/eksamen.js` (klikkbar luke i teksten, live utfylling etter svar, ingen grammatikk-spoiler før svar, tydelig forklaring etter svar, og registrering av ferdighetsprogresjon i `spansk123_learningProgress_v1` på linje med vanlige grammatikkøvelser).
  - Full tilgjengelighet: tastaturnavigasjon, tydelig fokus og god lesbarhet på både 390 px mobil og desktop.
  - Vurder å trekke ut ren luketekst-parsing/splitting til `src/domain/cloze.js` slik at `/eksamen/` og `/` deler formatvalidering og tester.

#### Berørte filer i Fase 3
- `index.html`, `src/styles/tailwind.css` (og generert `dist/tailwind.css`), evt. `src/domain/cloze.js` (ny)
- `src/data/learning-catalog.json`, `laerer/index.html`, `server/content-catalog.json`
- `tests/grammar-microskill-depth.test.mjs`, `tests/grammar-cloze.spec.js` (ny), `tests/practice-level.spec.js`, `tests/server/activity-catalog.test.mjs`

---

### Fase 4: Inkrementelt A2/B1-ordforråd (300–500 ord/kollokasjoner) med Google AI Studio-lyd + ærlig VGS-posisjonering
**Beads:** `spansk-ungdomsskole-0e9z` (avhenger av `oc1z`)

#### 4A. 4 ordforrådsbølger à ~100 ord (totalt +360–420 ord -> ~1 200 gloser totalt)
Alle nye oppføringer legges i `data/vocabulary-canonical-review.json` med nye stabile `vocab-XXXX`-ID-er, flertydige godkjente `es-no`/`no-es`-svar og tydelig CEFR-tilknytning i `VGS_VOCAB_CATEGORY_LEVELS` (synket i både `index.html` og `scripts/build-school-content.mjs`):

| Bølge | Nivå | Foreslåtte kategorier (~100 ord per bølge) | Pedagogisk fokus |
| --- | --- | --- | --- |
| **Bølge 1** | A2 | `hverdagsliv-bolig` (~35), `reise-transport` (~35), `folelser-relasjoner` (~35) | Tette hull mellom ungdomsskole-A1 og VGS I/II-temaer |
| **Bølge 2** | B1 | `okonomi-forbruk` (~35), `medier-kildekritikk` (~35), `arbeidsliv-fremtid` (~35) | Kjerneordforråd for VGS II/III-lesing og skriving |
| **Bølge 3** | B1 | `kollokasjoner-verb` (~50), `kollokasjoner-preposisjoner` (~50) | Høyfrekvente uttrykk (*tomar una decisión*, *darse cuenta de*, *tener en cuenta*, *depender de*, *consistir en*, *ponerse de acuerdo*) |
| **Bølge 4** | B1 | `samfunn-historie` (~45), `drofting-nyansering` (~50) | Språk for argumentasjon, nyansering, sitatrefleksjon og formell/uformell e-post |

#### 4B. Lydproduksjon per bølge med Google AI Studio (`google-ai-studio-es-es`)
Hver bølge gjennomføres komplett før neste bølge påbegynnes:
1. Legg til bølgens ~100 ord i `data/vocabulary-canonical-review.json` og kjør `npm run sync:vocabulary && npm run check:vocabulary`.
2. Eksporter manglende ord til batch-manus med `npm run export:word-audio-batches` (juster utdata ved behov).
3. Generer eiergodkjente `es-ES`-opptak i **Google AI Studio** (tydelige pauser mellom hvert ord/uttrykk).
4. Splitt til enkelt-MP3 i `audio/ord/` med `scripts/split-word-audio-batch.mjs` og registrer med `source: "google-ai-studio-es-es"` i `data/approved-word-audio.json`.
5. Kjør `npm run sync:word-audio && npm run check:word-audio`, samt stikkprøve-lytting av eier på kritiske ord/kollokasjoner.
*(Bonus i Bølge 1: vurder å tette de 9 eksisterende enkeltordene som i dag mangler lydoppføring, så dekningen kommer helt opp mot 100 %.)*

#### 4C. Ærlig VGS-posisjonering på `/`, `/laerer/` og `/eksamen/`
- Gjennomgå og samstemme korttekster på `/`, `/laerer/`, `/eksamen/` og `docs/STATUS.md` (samt `ARCHITECTURE.md` der antall gloser/ordopptak/nivåer er omtalt):
  - **8.–10. trinn og VGS Spansk I–II:** Komplett, lokal-først mengdetrening og eksamensforberedelse (med valgfri Feide-skolepakke).
  - **VGS Spansk III:** Målrettet B1-kjerne (alle 13 verbtider inkl. imperfektum konjunktiv, dyptgående grammatikk med luketekster, kjerneordforråd og 3 eksamenssett) + **Kapittel-QR** for at læreren enkelt legger inn lærebokens egne B2-gloser.
- Ingen overdrivelser om «komplett B2-læreverk».

#### Berørte filer i Fase 4
- `data/vocabulary-canonical-review.json`, `data/vocabulary-canonical.json`, `data/approved-word-audio.json`, `audio/ord/*.mp3`
- `index.html`, `laerer/index.html`, `eksamen/index.html`, `scripts/build-school-content.mjs`, `server/content-catalog.json`
- `docs/STATUS.md`, `ARCHITECTURE.md`

---

## 4. Utvidelsespunkter for fremtidig Alternativ B (uten omarbeiding)

Ved å bygge Steg 2 som over er veien åpen dersom VGS III-skoler senere etterspør fullt B1–B2-løp:
- `PRACTICE_LEVELS` har allerede `vgs3` som egen spor-ID, så eventuelle fremtidige `B2`-ordkategorier, `B2`-lyttehistorier eller `B2`-luketekster kan knyttes til `vgs3` uten ny nivåmigrering.
- `clozePassages`-formatet på `grammarTopics` og delte domenemoduler i `src/domain/` kan utvides til lengre autentiske lesetekster og flere luketekster per nivå.
- `scripts/build-school-content.mjs` håndterer etter Fase 1 vilkårlig antall lyttehistorier og verbtider i Feide automatisk.

---

## 5. Verifikasjonsplan

### Under utvikling (rask sløyfe per fase)
- **Fase 1:** `node --test tests/verb-conjugation.test.mjs`, `npm run test:school`, `npx playwright test tests/practice-level.spec.js tests/exam-and-teacher-pages.spec.js tests/a-plus-student-journeys.spec.js --browser chromium`
- **Fase 2:** `npm run sync:catalogs`, `npm run check:fast`, `npm run test:school`, målrettet Playwright-test av verbtrener (`imperfectoSubjuntivo`, `-ra`/`-se`-aksept og nye B1-verb) på mobil og desktop.
- **Fase 3:** `node --test tests/grammar-microskill-depth.test.mjs`, `npm run check:fast`, `npx playwright test tests/grammar-cloze.spec.js tests/practice-level.spec.js --browser chromium` (mobil 390 px + desktop, happy path + feilsvar uten spoiler).
- **Fase 4:** `npm run check:vocabulary`, `npm run check:word-audio`, `npm run check:fast`, manuell kontroll av lydavspilling (autolyd av som standard, manuell avspilling fungerer, fokus forblir på «Neste»).

### Leveranseport før avslutning av hver fase
1. `npm run build:app`
2. `npm run test:all` (alle Node-tester, skoletester og Chromium-spesifikasjoner grønne)
3. `git diff --check` og gjennomgang av slutt-diff mot akseptansekriteriene
4. Oppdatering av tilhørende Beads-sak og `bd --no-daemon sync`
