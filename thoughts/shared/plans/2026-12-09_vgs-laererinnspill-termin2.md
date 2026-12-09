# Plan: VGS II/III termin 2-løft fra lærerinnspill (Akademiet VGS)

**Beads-sak:** `spansk-ungdomsskole-yi35`  
**Dato:** 9. desember 2026  
**Bakgrunn:** Konkrete tilbakemeldinger fra Carianne Gregersen (lektor i spansk og samfunnsfag, Akademiet VGS Bragernes Drammen) etter lansering av 4-nivås LK20-løftet, med mål om direkte klasseromsbruk i termin 2 (*miljøvennlig reise / bærekraft* i Spansk II etter *Encuentros 2* og *masseturisme* i Spansk III).

## Mål og avgrensning

### 1. Eksamensverkstedet (`/eksamen/`)
- **Spansk II (`vgs-2`, `FSP6222`):**
  - Oppdatere nivåmål til å inkludere *condicional simple* (sammen med *ir a + infinitiv* og preteritum), direkte og indirekte objektspronomen (*Gracias por escribirme*, *te escribo*, *te recomiendo*), nøytralt *lo* (*lo mejor / lo peor / lo más importante / lo bueno es*) og enkle, faste meldingsfraser (*Espero que estés bien*, *Espero que te guste*) uten krav om full konjunktivbøying.
  - Utvide Del 1B sammenhengende luketekster til 10 luker (ca. 85–105 ord) med dekning av *condicional*, objektspronomen og nøytralt *lo* ved siden av preteritum/imperfektum og *ir a + infinitiv*.
  - Skille skrivedelen i **Del 2A: Kortsvarsoppgave (melding til en spansk venn, 60–100 ord)** og **Del 2B: Langsvar (150–200 ord)** på alle 3 sett, med egne ordtellere, kladdelagring, aksentstøtte, frasebanker og mønstertekster. Spisse Sett 2 (`vgs2-reiseliv-miljo`) for termin 2 (*Encuentros 2*).
- **Spansk III (`vgs-3`, `PSP5830`):**
  - Skape et tydelig faglig skille i lesing og sammenhengende grammatikk mot Spansk II:
    - Del 1A lesetekster løftes til ca. **260–330 ord** (fleravsnittstekster med **6 flervalgsspørsmål** inkl. nyansering og implisitt forståelse).
    - Del 1B sammenhengende grammatikk-luketekster løftes til ca. **150–190 ord** (**10–12 luker**).
    - Spisse Sett 2 (`vgs3-baerekraft-turisme`) med sterkt masseturisme-fokus for termin 2.
  - Innføre interaktiv **valgfrihet mellom formell og uformell sjanger** (`genreChoices`) i Del 2 på alle Spansk III-sett (oppdaterer oppgave, disposisjon, frasebank, sjekkliste, mønstertekster og egen kladdenøkkel).
  - Legge til **to nye komplette sett**:
    - **Sett 4 (`vgs3-demokrati-politikk`):** Demokrati, politikk og samfunnsforhold.
    - **Sett 5 (`vgs3-kunst-samfunn`):** Kunst og kultur som samfunnsstemme.
  - Beholde de to eksisterende VGS III-lytteopptakene (`vgs2-medier-es-es` og `vgs2-turisme-es-co`) med uendrede lydbaner og manus.

### 2. Hovedappen (`/`), lærersiden (`/laerer/`) og Feide-katalogen (`server/`)
- **Kondisjonalis på VGS II (`A2`):**
  - Åpne `#tenseCondicional` for `A2` (`vgs2` og `vgs1`), oppdatere `tenseRanks` (Kapittel-QR), `buildFrontierVerbQuizCandidates`, `vgsFeedVerbStages.vgs2`, `PRACTICE_LEVELS.vgs2` og `learningCatalog` (`b1.verbs.condicional` -> `level: 'A2'`, med uendret stabil ID og diagnosekontrakt `diag.b1.verbs.condicional.viajar`).
- **Styrket `objectPronouns` (ProfeDeELE-inspirasjon):**
  - Utvide teoriboksen med tydelig visuell subjekt / DO / IO-oversikt og plassering foran bøyd verb vs. festet til infinitiv (*escribirme*, *recomendarle*, *visitarlo*).
  - Legge til praktiske meldings- og rådøvelser (*Gracias por escribirme*, *te escribo*, *te recomiendo*, *te lo aconsejo*) og styrke A2-luketeksten.
- **Nytt A2-grammatikktema: `neutralLo` (Nøytralt `lo`):**
  - Nytt tema `neutralLo` (`level: 'A2'`, `skillId: 'a2.grammar.neutral_lo'`) med kort teori, 18 komplette oppgaver med norsk kontekst (*lo mejor*, *lo peor*, *lo más importante*, *lo bueno es*, *lo difícil*, *lo interesante*, *lo único*, mfl.) + sammenhengende luketekst i kontekst.
  - Koblet til `learningCatalog`, `laerer/index.html` (Kapittel-QR) og `server/content-catalog.json` (`grammar.neutralLo.v1`).
- **Tydeligere lengdeskille på B1-luketekster i hovedappen:**
  - Utvide alle 8 B1-`clozePassages` (pluss B1-passasjen i `objectPronouns`) i `index.html` fra ca. 49–62 ord (5–6 luker) til ca. **105–135 ord (7–8 luker)** slik at progresjonen fra A2 til B1 også merkes i hovedappens luketekster.

### 3. Synkronisering, dokumentasjon og verifikasjon
- Kjøre `npm run sync:catalogs`, `npm run build:school-content` og `npm run build:app`.
- Oppdatere `docs/STATUS.md` og `ARCHITECTURE.md` der antall temaer, ferdigheter og eksamenssett beskrives.
- Utvide og oppdatere tester i `tests/exam-workshop.test.mjs`, `tests/exam-and-teacher-pages.spec.js`, `tests/grammar-cloze.spec.js`, `tests/practice-level.spec.js` og `tests/server/activity-catalog.test.mjs`.
- Full leveranseport: `npm run build:app`, `npm run test:all`, `git diff --check`, samt visuell/funksjonell verifikasjon på desktop og 390 px mobil.
- Utforme forslag til svar-e-post til Carianne etter grønn verifikasjon.
