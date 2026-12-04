# Samordnet elevopplevelse og nivåtilpasset læringsfeed (UX- og feed-arkitektur)

- **Dato:** 4. desember 2026
- **Status:** Fullført og verifisert (Fase 1–4 lukket i Beads)
- **Låst eierbeslutning:** Behold 3 nivåer i toppmenyens `Nivå`-pille (`Ungdomsskole (A0–A1)`, `VGS I (A2)`, `VGS II (B1)`), og skill 8. trinn (`A0`) fra 9.–10. trinn (`A1`) via `spansk123_starterBand`.
- **Beads-epikk:** `spansk-ungdomsskole-anby` (lukket)
- **Deloppgaver:**
- `spansk-ungdomsskole-anby.1` — Fase 1: 10-sekunders nivåstart, A0/A1-prioritering og roligere velkomstskjerm (P1, lukket)
- `spansk-ungdomsskole-anby.2` — Fase 2: Adaptiv nivåsjekk (A0–B1) og myk grunnlinje i Mitt nivå (P1, lukket)
- `spansk-ungdomsskole-anby.3` — Fase 3: Felles «Fra læreren»-spor (kompakt QR-fokus + Feide) og Lag 3 i trelags læringsfeed (P1, lukket)
- `spansk-ungdomsskole-anby.4` — Fase 4: Nivåførst Mitt nivå (Kunnskapskart), synlig fremgangsdelta og nivåoppgraderingsforslag (P2, lukket)

---

## 1. Mål, målgrupper og hovedprinsipp («Én vei inn, to stille motorer, tre prioritetslag»)

### Utfordringen vi løser
**Spansk på 1-2-3** dekker nå både hele ungdomsskolen (8.–10. trinn, A0–A1) og videregående skole (VGS Spansk I A2 og VGS Spansk II B1), med SM-2-gloserepetisjon (823 ord), 50 verb på tvers av 12 tider, 20 grammatikktemaer, 86 ferdigheter i Kunnskapskart, 9 lyttehistorier, 5 diktater, Uttaleskolen, Eksamensverkstedet og 46 ferdige 45-minutters undervisningstimer.

Når alt innhold og alle verktøy vises samtidig med like stor vekt, blir opplevelsen tung å navigere for vanlige elever og lærere, selv om kraftbrukere (som kjenner Anki og Kwiziq) finner fram. Målet med denne planen er å samle hele elevreisen under ett enkelt prinsipp:

1. **Én vei inn (`Øv`):** 90 % av elevene skal kunne bruke 90 % av tiden på én rolig læringsfeed som velger riktig neste økt på riktig CEFR-frontlinje.
2. **To stille motorer bak kulissene:**
   - **Anki-motoren (SM-2 ordforråd):** Repeterer ord rett før de glemmes, uten å eksponere tallskruer (`Nye ord`, `Maks repetisjoner`, `Maks minutter`) i normal elevflyt.
   - **Kwiziq-motoren (CEFR-frontlinje + myk grunnlinje):** Holder quizer og øvingskort på elevens aktive nivå (`A0`, `A1`, `A2` eller `B1`), legger inn stikkprøver (~20 %) fra tidligere nivå og lapper automatisk hull hvis en grunnferdighet svikter.
3. **Tre prioritetslag på `Øv`:** Lærerens fokus øverst, elevens adaptive frontlinje i midten, og kontekstuell variasjon/eksamen nederst.

### Allerede gjennomført og verifisert grunnmur
- **`spansk-ungdomsskole-z366` (lukket):** `getHomeFeedCards()`, `getHomeVocabularyRecommendations()`, `getRecommendedFeedVerbPractice()`, `buildFrontierVerbQuizCandidates()` og `buildMixedQuiz()` ruter strengt til elevens aktive `practiceLevel`-frontlinje (`ungdomsskole`, `vgs1`, `vgs2`), med stikkprøver fra lavere bånd og automatisk `isGapPatch`-opprykk ved registrerte hull.
- **`spansk-ungdomsskole-4xly` (lukket og verifisert):** Elevnavigasjonen er redusert til tre faner (`Øv`, `Utforsk`, `Mitt nivå`), `Nivå`-pille og én dempet `For lærere`-inngang (`laerer/index.html`, mens `Undervisningstimer` er flyttet ut av elevmenyen). Avanserte valg i Gloser (`#vocabCustomizeDisclosure`) og Verb (`#verbCustomizeDisclosure` + `#verbIndividualDisclosure`) ligger skjult bak «Tilpass økt», og kun ett glosemoduskort viser «Anbefalt i dag».

---

## 2. Arkitektur for trelags læringsfeed (`Øv`)

Læringsfeeden på `#homePage` (`renderHomePage()` i `index.html`) organiseres strengt i tre lag med fast visuell rekkefølge:

1. **Lag 1 — «Fra læreren» (låst øverst når aktivt, eies av Fase 3 `anby.3`):**
   - Slår sammen Feide-lekser (`#homeSchoolPriority` via `mountSchoolFeedPriority` i `server/public/school.js`) og innloggingsfri lærerstyring via QR/lenke (`#homeTeacherFocus` fra `#kapittel=` v1/v2, lagret lokalt i `spansk123_teacherFocus_v1` med 7 dagers utløp og 1-klikks avvisning).
   - Dersom både Feide-lekse og lokal QR-økt finnes, har Feide-leksen prioritet i Lag 1, mens lokalt fokus dempes til en diskret sekundærhjelper uten å skape to konkurrerende bannere eller hopp i grensesnittet.
2. **Lag 2 — «Ditt neste steg» (adaptiv frontlinje, grunnmur i `z366` + A0/A1-finprioritering i `anby.1`):**
   - Én tydelig hovedhandling øverst (`home-primary-action`): **Dagens quiz** (10 oppgaver: ca. 80 % aktivt CEFR-nivå og ca. 20 % stikkprøver fra nivået under), eller **Repeter opptil 10 ord** når SM-2 har modne gloser.
   - 2–3 konkrete neste kort under (`home-next-practice`), alltid spredt over ulike ferdighetsområder (`getNextHomeFeedCard` unngår to kort fra samme `area` etter hverandre): eventuelle `isGapPatch`-kort fra tidligere nivå først, deretter aktiv frontlinje i verb, grammatikk, nye ord og lyttehistorier.
3. **Lag 3 — «Variasjon og eksamen» (kontekstuell, eies av Fase 3 `anby.3`):**
   - Uttale, fri skriving, spill og for VGS (`vgs1` og `vgs2`) et kontekstuelt feed-kort til `Eksamensverkstedet` (`eksamen/index.html?spor=vgs-1` / `vgs-2`). Ungdomsskoleelever (8.–10. trinn) får ikke VGS-eksamenskort i `Øv`, men 10. trinn når alltid `Eksamen` gjennom `Utforsk`.

### Faste feed-regler (invarianter)
- **Maks synlig støy:** Kun 1 hoved-CTA + 2–3 kort før «Vis flere».
- **Ingen bratt vegg for nye elever:** Første skjerm krever maksimalt ett klikk («Start øving» med forhåndsvalgt standardtrinn) før første oppgave.
- **Tydelig sløyfe etter økt:** `renderHomeFeedResult(activity)` viser opptjent XP, hvilke ferdigheter som rykket fram (`0–5`), og en én-klikks «Start neste økt»-knapp som kaller `continueHomeFeed(true)`.

---

## 3. Fase 1 — 10-sekunders nivåstart, A0/A1-prioritering og roligere velkomstskjerm (`spansk-ungdomsskole-anby.1`)

### Mål
Erstatte dagens blanding av navnefelt, sikkerhetskopi-tekst og lærerkort øverst på `#welcomeScreen` med en rask, forståelig start for elever på alle fire trinn, og sørge for at valget mellom 8. trinn (`A0`) og 9.–10. trinn (`A1`) gir merkbar forskjell i feed og quiz.

### Konkrete endringer
- **Filer:** `index.html` (`#welcomeScreen`, `#welcomeForm`, `#welcomeMadrigalPreview`, `startApp()`, `getFineCefrRank()`, `getHomeFeedCards()`, `buildMixedQuiz()`, `clearAllLocalAppData()`, `buildProgressExportData()`, `importProgressData()`), `src/styles/tailwind.css`.
- **Trinnvelger på velkomstskjermen:**
  - Fire tydelige valgknapper (`aria-pressed`) før «Start øving», **med forhåndsvalgt standardvalg** (gjeldende `practiceLevel` / `starterBand`, eller `8. trinn eller helt ny` på ren profil) slik at eksisterende flyt (og over 30 eksisterende Playwright-tester) fortsatt fungerer ved å fylle `#studentNameInput` og klikke «Start øving»:
    1. **8. trinn eller helt ny** -> setter `practiceLevel = 'ungdomsskole'` og `starterBand = 'A0'`
    2. **9.–10. trinn** -> setter `practiceLevel = 'ungdomsskole'` og `starterBand = 'A1'`
    3. **VGS Spansk I** -> setter `practiceLevel = 'vgs1'` og `starterBand = 'A2'`
    4. **VGS Spansk II** -> setter `practiceLevel = 'vgs2'` og `starterBand = 'B1'`
  - Valgfri sekundærknapp rett under: **«Ta 3-minutters nivåsjekk»** (merk ordlyd uten «Start», «Begynn» eller «Kom i gang» så eksisterende `audit-followups.spec.js`-selektor `/Start|Begynn|Kom i gang/` fortsatt treffer nøyaktig 1 knapp på `#welcomeScreen`).
  - `#welcomeMadrigalPreview` beholdes synlig på `#welcomeScreen` som en lett tilgjengelig smakebit (påkrevd av `audit-followups.spec.js`), mens lang sikkerhetskopi-tekst, «Importer fremgang fra fil», lærersnarveier (`For spansklærere`, `46 undervisningstimer`, `Eksamensverkstedet`) og tillitslenker flyttes til en rolig sekundær seksjon under folden (skjult når `#cultureWelcomeContext` fra QR-lenke er aktiv).
- **Konkret A0-vs-A1-prioritering når `practiceLevel === 'ungdomsskole'` og `starterBand === 'A1'`:**
  - I dag returnerer `getCefrRank('A0')` og `getCefrRank('A1')` begge `1`, og `getVocabCategoryLevel()` returnerer `'A1'` for alle ungdomsskolekategorier. Uten egen finrangering ville valg av 9.–10. trinn (`A1`) vært uten effekt i feed og quiz.
  - Innfør `getFineCefrRank(cefr)` (`A0 -> 0`, `A1 -> 1`, `A2 -> 2`, `B1 -> 3`) og les `getStarterBand()`:
    - Når `practiceLevel === 'ungdomsskole' && starterBand === 'A1'`:
      - **`getHomeFeedCards()`:** Sorter A1-ferdigheter i grammatikk (`articles`, `adjectives`, `serEstar`, `hayEstar`, `gustar`, `reflexive`, `demonstratives`, `possessives`), A1-lyttehistorier (`level === 'A1'`) og A1-verb foran rene `A0`-kort (`a0Foundation`, A0-lyttehistorier). A0 beholdes som tilgjengelig grunnlag og rykkes automatisk opp som `isGapPatch` hvis eleven registrerer feil/svakhet på en A0-ferdighet.
      - **`getHomeVocabularyRecommendations()`:** Når `starterBand === 'A1'`, prioriter vanlige A1-hverdagstemaer (`skole`, `mat-og-drikke`, `familie`, `verb`, `tidsuttrykk`, `rutiner`, `hjem`) foran de 20 enkleste A0-`starterIds` (`hola`, `gracias`).
      - **`buildMixedQuiz()`:** Når `starterBand === 'A1'` (og `level === 'ungdomsskole'`), vekt ca. 70–80 % mot `A1`-kandidater og ca. 20–30 % som stikkprøver fra `A0` (mens `starterBand === 'A0'` beholder nåværende deterministiske `ungdomsskole`-oppførsel uendret).
- **Lagringskontrakt (`localStorage`):**
  - Gjenbruk `spansk123_practiceLevel` (`'ungdomsskole' | 'vgs1' | 'vgs2'`).
  - Legg til `spansk123_starterBand` (`'A0' | 'A1' | 'A2' | 'B1'`).
  - Legg `STARTER_BAND_KEY` (`'spansk123_starterBand'`) inn i både `clearAllLocalAppData()` (brukes av `resetAllData()`) og `buildProgressExportData()` / `importProgressData()` (eldre sikkerhetskopier uten `starterBand` faller tilbake til `'A0'` for `ungdomsskole`, `'A2'` for `vgs1`, `'B1'` for `vgs2`).

---

## 4. Fase 2 — Adaptiv nivåsjekk (A0–B1) og myk grunnlinje i `Mitt nivå` (`spansk-ungdomsskole-anby.2`)

### Mål
Utvide dagens `A0–A1`-diagnosetest til en rask Kwiziq-inspirert adaptiv plasseringstest (`A0 -> A1 -> A2 -> B1`) som setter elevens nivå og oppretter en ikke-destruktiv myk grunnlinje i `spansk123_learningProgress_v1`.

### Konkrete endringer og tekniske sikringer
- **Filer:** `index.html` (`<script type="application/json" id="diagnosis-catalog-data">`, `calculateDiagnosisRouting()`, `completeDiagnosisResult()`, `renderDiagnosisPanel()`, `buildMixedQuizCandidates()`, `normalizeLearningProgress()`), `scripts/check-diagnosis-catalog.mjs`, `src/data/diagnosis-catalog.json` (generert).
- **Riktig kildeautoritet for diagnosekatalogen:**
  - `scripts/sync-catalogs.mjs` overskriver `src/data/diagnosis-catalog.json` fra inline-blokken `<script type="application/json" id="diagnosis-catalog-data">` i `index.html` ved `npm run build:app`. Alle nye A2/B1-spørsmål må derfor legges i inline-blokken i `index.html`, etterfulgt av `npm run sync:catalogs` (og oppdatering av `scripts/check-diagnosis-catalog.mjs`).
- **Trestegs adaptiv forgrening (16 katalogspørsmål; eleven ser 8–12 oppgaver på ca. 3 min):**
  - **Steg 1 (A1-inngang, 4 oppgaver):** Tester kjernepunkter fra A1 (`ser/estar`, `gustar`, presens regelmessige verb, grunnord).
    - `< 2` riktige: grener ned til **Steg 1B (A0-bekreftelse, 4 oppgaver)** og avslutter som `A0` eller `A0+` (`practiceLevel = 'ungdomsskole'`, `starterBand = 'A0'`).
    - `>= 2` riktige: går videre til **Steg 2 (A2-sjekk, 4 oppgaver)**.
  - **Steg 2 (A2-frontlinje, 4 oppgaver):** Tester `indefinido`, `imperfecto`, `por/para` og `objectPronouns` / A2-ordforråd.
    - `< 2` riktige: stopper etter 8 oppgaver og plasserer eleven på `ungdomsskole` med `starterBand = 'A1'`.
    - `>= 2` riktige: går videre til **Steg 3 (B1-sjekk, 4 oppgaver)**.
  - **Steg 3 (B1-frontlinje, 4 oppgaver):** Tester `subjuntivo`, `condicional` / `futuroSimple`, `siClauses` / `discourseConnectors` og B1-ordforråd.
    - `< 2` riktige: plasserer eleven på `vgs1` (`A2`).
    - `>= 2` riktige: plasserer eleven på `vgs2` (`B1`).
  - Oppdater `scripts/check-diagnosis-catalog.mjs` fra hardkodet `questions.length !== 12` til validering av de 16 forgrenede spørsmålene (4 bånd × 4 oppgaver) inkludert `cefrLevel`, `stage` og `ambiguityReview`.
  - Oppdater `calculateDiagnosisRouting()` i `index.html`: erstatt fast `answeredItems < 8` med adaptiv grense (`answeredItems < Math.min(8, Math.max(6, Math.ceil(askedCount * 0.75)))`) så en elev på 8-spørsmålsgrenen (A0 eller A1-stopp) som hopper over 1 spørsmål ikke feilaktig flagges som `insufficientEvidence`.
- **Hindre A2/B1-lekkasje inn i ungdomsskolens `Dagens quiz`:**
  - I dag leser `buildMixedQuizCandidates()` nivå via `const cefrLevel = skill?.level || 'A1'`. Nye diagnoseoppgaver av typen `targetType: 'word'` på A2/B1 har `skill === undefined` og ville derfor lekket inn i ungdomsskolens quiz.
  - Oppdater `buildMixedQuizCandidates()` til å hente nivå direkte fra `question.cefrLevel` (eller høyeste bånd i `question.informativeBands`), og filtrer `catalogQuestions` med `isCefrAllowedForLevel(cefrLevel, level)`.
- **Ikke-destruktiv myk grunnlinje (`placementBaseline`) og hvitlisting:**
  - Lagre `placementBaseline: { band: 'A2', assumedMasteredThroughRank: 1, completedAt }` i `spansk123_learningProgress_v1`.
  - **Kritisk fiks:** Legg `placementBaseline` til i hvitlisten som returneres av `normalizeLearningProgress()` i `index.html`, slik at feltet ikke strippes bort ved lagring, lasting eller backup-import.
  - **Viktig prinsipp:** Skriv aldri falske `attempts` eller `strength = 5` på ferdigheter eleven ikke har øvd på. Ferdigheter eleven derimot *bommet* på under nivåsjekken får reell svakhetsregistrering (`attempts: 1, strength: 1, lapses: 1, dueAt: now`), slik at `getHomeFeedCards()` og `buildMixedQuiz()` umiddelbart plukker dem opp som `isGapPatch`.

---

## 5. Fase 3 — Felles «Fra læreren»-spor (kompakt QR-fokus + Feide) og Lag 3 (`spansk-ungdomsskole-anby.3`)

### Mål
La lærere styre klassens ukefokus med ett klikk både **med Feide** (`/school`) og **uten innlogging** (QR/lenke fra `/laerer/`), slik at eleven ser det samme «Fra læreren»-kortet øverst i `Øv` (Lag 1), samt fullføre Lag 3 («Variasjon og eksamen»).

### Konkrete endringer
- **Filer:** `laerer/qr-svg.js`, `laerer/chapter-qr.js`, `laerer/index.html`, `index.html` (`renderCultureWelcomeContext`, `handleCultureVocabularyRoute`, `startSharedChapterVocabulary`, `renderHomePage`, `getHomeFeedCards`, `clearAllLocalAppData`, `buildProgressExportData`, `importProgressData`), `server/public/school.js`, `src/styles/tailwind.css`.
- **Kompakt QR-payload v2 innenfor 370-byte taket:**
  - `laerer/qr-svg.js` har maksgrense på QR versjon 12 ECC-L (`370 bytes` for hele URL-en). v2 må derfor bruke en svært kompakt tab-separert headerlinje (f.eks. `@v2\tl=vgs1\tg=pastContrast\tv=indefinido\ts=sofia-bilbao-a2`) fremfor JSON med lange nøkkelnavn.
  - `decodeChapterPayload()` støtter både v1-lenker (`words.length > 0`) og v2-lenker **uten gloser** (`words.length === 0`) så lenge minst ett fokusfelt (`level`, `grammarTopicId`, `verbTense`, `listeningStoryId`) er satt.
  - `startSharedChapterVocabulary()` oppdateres til å støtte ren fokus-QR (setter nivå + `spansk123_teacherFocus_v1` og ruter til `Øv` eller valgt aktivitet uten å kreve glosekort).
  - På `/laerer/` får `#kapittel-qr` en enkel, valgfri nedtrekker/seksjon («Valgfritt fokus: nivå, grammatikk eller verbtid») slik at ren glose-QR fortsatt tar 30 sekunder, mens lærere også kan dele rent tema- eller verbfokus.
- **Lokal lærerfokus-pinning (`spansk123_teacherFocus_v1`) og Feide-sameksistens:**
  - Lagres lokalt i `spansk123_teacherFocus_v1` (utløp +7 dager) og tas med i `clearAllLocalAppData()` og `buildProgressExportData()` / `importProgressData()`.
  - **Asynkron Feide-koordinering:** `#homeSchoolPriority` lastes asynkront etter cookie-sjekk i `index.html`. Når Feide-sesjonscookie finnes, venter `#homeTeacherFocus` på første avklaring fra `mountSchoolFeedPriority()` (eller dempes automatisk til en kompakt sekundærlinje dersom en aktiv Feide-lekse er festet), slik at skjermen ikke hopper eller viser to konkurrerende «Fra læreren»-bannere med lik visuell tyngde.
- **Lag 3 — «Variasjon og eksamen» i `getHomeFeedCards()`:**
  - For `practiceLevel === 'vgs1'` og `'vgs2'` legges et kontekstuelt Lag 3-kort i `Øv` til Eksamensverkstedet (`eksamen/index.html?spor=vgs-1` eller `vgs-2`), sortert etter Lag 2-frontlinjekortene.

---

## 6. Fase 4 — Nivåførst `Mitt nivå` (Kunnskapskart), synlig fremgangsdelta og nivåoppgraderingsforslag (`spansk-ungdomsskole-anby.4`)

### Mål
Gjøre `Mitt nivå` (Kunnskapskart) like motiverende og lettlest som Kwiziqs progresjonskart: eleven ser først sitt eget nivå, forstår hva som er ekte mestring mot antatt grunnlag, ser hva dagens økt flyttet på en ensartet `0–5`-skala, og får et rolig forslag om å gå videre når nivået er mestret.

### Konkrete endringer
- **Filer:** `index.html` (`renderBrainmap()`, `renderHomeFeedResult()`, `renderMixedQuizSummary()`), `src/styles/tailwind.css`.
- **Nivåførst Kunnskapskart (`renderBrainmap`):**
  - Standardfilteret i `Mitt nivå` viser aktivt CEFR-nivå først (f.eks. A2 for `vgs1`, B1 for `vgs2`), med en tydelig fremdriftslinje øverst: *«VGS Spansk I (A2): X av Y ferdigheter mestret»*.
  - En enkel båndvelger (`A0–A1`, `A2`, `B1`) lar eleven kikke ned for å tette hull eller opp for å se neste mål.
  - Hver ferdighetsnode skiller tydelig mellom tre tilstander:
    - **Øvd / Mestret:** faktisk `attempts > 0` og styrke `0–5` (`Ny`, `På vei`, `Sitter godt`, `Mestret`)
    - **Antatt grunnlag:** ferdighet på nivå lavere enn `placementBaseline.assumedMasteredThroughRank` uten registrerte hull
    - **Trenger øving:** registrert svakhet (`strength < 3` eller forfalt)
- **Ensartet `0–5`-skala i fremgangsdelta + `contentStatus !== 'planned'`-terskel:**
  - Etter `Dagens quiz` og målrettede grammatikk-/verbøkter vises en kompakt oversikt over 1–3 ferdigheter som økte i styrke på samme `0–5`-skala som `Mitt nivå` (f.eks. *«Por og para: 2/5 -> 3/5 (På vei)»*), uten å blande inn prosenter.
  - Terskelen for nivåoppgraderingsforslag (80 % av ferdighetene på aktivt bånd har `strength >= 4`) teller eksplisitt `skill.contentStatus !== 'planned'` (samme konvensjon som `buildMixedQuizCandidates()`, siden 8 aktive A0/A1-ferdigheter i `learning-catalog.json` har `contentStatus: undefined`). Når terskelen nås på `ungdomsskole` eller `vgs1`, vises et rolig, reversibelt 1-klikks forslag på `Øv` og `Mitt nivå` om å prøve neste trinn (`VGS Spansk I (A2)` / `VGS Spansk II (B1)`).

---

## 7. Personvern, dataminimering og ufravikelige rammer

- **Null stille innsamling:** Alle fire faser kjører 100 % lokalt i nettleseren (`localStorage`) for brukere uten Feide. Ingen elevidentifikatorer, fritekstsvar eller diagnosehistorikk sendes til server eller tredjepart.
- **Sikkerhetskopi og sletting:** Alle nye nøkler (`spansk123_starterBand`, `placementBaseline` i `spansk123_learningProgress_v1`, `spansk123_teacherFocus_v1`) må støtte `buildProgressExportData()` / `importProgressData()` med bakoverkompatibilitet og ryddes opp i `clearAllLocalAppData()`.
- **Lyd og tilgjengelighet:** Ingen bruk av nettleser-/sky-TTS (`window.speechSynthesis`). Alle kontroller skal ha minst 44 px trykkflate på mobil, tydelig tastaturfokus og null horisontal rulling ved 360–390 px.
- **Typografi og språk:** Klar norsk bokmål, konsistente betegnelser (`Øv`, `Utforsk`, `Mitt nivå`, `For lærere`), og **aldri** midtpunkt (U+00B7) i noen tekst, mal eller kode.
- **Feide-isolasjon:** `/school`-databasen og RLS-skjemaet røres ikke i Fase 1–4. Eventuelle serverutvidelser for VGS-oppgavepakker i `/school` behandles som egne, personvernvurderte PR-er.

---

## 8. Verifikasjonsplan og ferdigdefinisjon per fase

For hver fase gjelder følgende obligatoriske porter før saken lukkes i Beads:

| Fase | Målrettet verifikasjon | Obligatorisk sluttport |
| --- | --- | --- |
| **Fase 1** (`anby.1`) | Playwright-test av 1-klikks trinnstart (`8. trinn A0`, `9.–10. trinn A1`, `VGS I A2`, `VGS II B1`), A1-vs-A0-prioritering i feed/quiz, synlig `#welcomeMadrigalPreview`, entydig `/Start|Begynn|Kom i gang/`-treff, `clearAllLocalAppData()`, samt `export`/`import` med gammel og ny backup ved 390 px og 1440 px. | `npm run build:app && npm run check:fast && npm run test:all && git diff --check` |
| **Fase 2** (`anby.2`) | `npm run sync:catalogs` + `npm run check:diagnosis-catalog` (16 spørsmål), test av adaptiv forgrening (A0, A1, A2, B1), `answeredItems`-terskel ved hopp på 8-oppgavers gren, zero A2/B1-lekkasje inn i ungdomsskolens `Dagens quiz`, bevaring av `placementBaseline` gjennom `normalizeLearningProgress()`, og at bommede sjekkpunkt vises som `isGapPatch` på `Øv`. | `npm run build:app && npm run check:fast && npm run test:all && git diff --check` |
| **Fase 3** (`anby.3`) | Test av kompakt QR v2 innenfor 370-byte taket, ordløs fokus-QR (`words.length === 0`), `#homeTeacherFocus` på `Øv`, automatisk `practiceLevel`, `clearAllLocalAppData()` + `export`/`import`, Feide-sameksistens uten hopp, og Lag 3 `Eksamensverkstedet`-kort for `vgs1`/`vgs2`. | `npm run build:app && npm run check:fast && npm run test:all && git diff --check` |
| **Fase 4** (`anby.4`) | Playwright-test av nivåførst `Mitt nivå`, skille mellom ekte mestring, antatt grunnlag og svakhet, ensartet `0–5` fremgangsdelta etter økt, og nivåoppgraderingsforslag basert på `skill.contentStatus !== 'planned'` ved 390 px og 1440 px. | `npm run build:app && npm run check:fast && npm run test:all && git diff --check` |
