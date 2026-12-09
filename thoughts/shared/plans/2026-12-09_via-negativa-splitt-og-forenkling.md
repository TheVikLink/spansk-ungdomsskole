# Plan: Via Negativa-splitt, 1-klikks Drive/OneDrive og forenklet ungdomsskoleapp

- **Dato:** 9. desember 2026
- **Beads-sak:** `spansk-ungdomsskole-1y49`
- **Arbeidsgren:** `codex/via-negativa-splitt`
- **Status:** Eiergodkjent, under gjennomføring

---

## 1. Mål og eierbeslutninger

Prosjektet deles rent i to tydelige, ikke-overlappende produkter innenfor samme repo (klart for eget domene/subdomene på Vercel), kombinert med 1-klikks sikkerhetskopiering til elevens egen Google Drive eller OneDrive for å løse Chromebook-nullstilling uten server eller elevdata:

1. **Produkt A — Eksamensverkstedet (`/eksamen/`):**
   - Selvstendig, 100 % statisk eksamensprodukt for **10. trinn muntlig**, **VGS Spansk I**, **VGS Spansk II**, **VGS Spansk III** og **Utvidede tider**.
   - Ingen toppmeny-lenker til ungdomsskoleappen, undervisningstimer, lærerside eller Feide/DBA-salg.
   - Eget rolig hode og bunntekst med kun nødvendige tillitslenker (`/about`, `/contact`, `/privacy`) og enkel tilbakemeldingslenke til `ole@spansk123.no`.
2. **Produkt B — Spansk på 1-2-3 Ungdomsskole (`/`, `/laerer/`, `/undervisning/`):**
   - Spisset utelukkende mot **8.–10. trinn (A0–A1)**:
     - **Velkomstskjerm:** Kun to trinnvalg (**8. trinn (nybegynner)** og **9.–10. trinn**), 1-klikks **Start øving**, og tydelig **Hent fremgang fra Google Drive / OneDrive** rett under. Ingen Madrigal-blokk, ingen VGS-valg, ingen 3-minutters plasseringstest, ingen Feide-lenke.
     - **Hovedmeny:** Kun **`Øv`**, **`Min fremgang`**, diskret **`For lærere`** og **`Innstillinger`** (bruker rene `<button>`/`<a>`-elementer med `aria-current="page"`, ikke `<details>`/`<summary>`). Ingen nivåpille.
     - **`Øv`:** (1) «Fra læreren» fra Kapittel-QR når aktiv, (2) én rolig hovedhandling (**Dagens økt** med SM-2 og A0–A1), og (3) fem tydelige snarveier: **Gloser** (A0–A1 med godkjent lyd), **Verb** (3 tider: presens, fremtid `ir a`, presens perfektum), **Grammatikk** (A0–A1), **Lytting** (A0–A1 lyttehistorier) og **Preposisjonsjakt (Prepo Invaders)**.
     - **`Min fremgang`:** Slår sammen Kunnskapskart og Ukeslekse til én oversiktlig side med (1) **Google Drive / OneDrive (1 klikk)**, (2) **Denne uken** med «Vis oppsummering til læreren» / «Dagens oppsummering», og (3) **Fremgang i 4 linjer** (Gloser, Verb, Grammatikk, Lytting).
     - **Kuttet/skjult fra elev-UI:** VGS-nivåer (A2/B1), 10 avanserte verbtider, 3-stegs plasseringstest, 91-ferdigheters Kunnskapskart-UI, Diktat, Refold-uttaleskole i elevmeny, Madrigal-kort på velkomstskjerm, øvrige 3 spill (`Verbjakt`, `Ordkobling`, `Setningspuslespill`), kulturpakker i elevmeny (beholdes i `/undervisning/` og via direkte `#kultur=`/`#kapittel=`-lenker), JSON-leksefil-import og synlige Feide/DBA-lenker.
   - **Lærerside (`/laerer/`) og 46 undervisningstimer (`/undervisning/`):**
     - Fokusert på 8.–10. trinn (ungdomsskolen), 46 ferdige 45-minutters timer med tilstandsløs skolekode (`SP123.*`), Kapittel-QR og 1-klikks elevforhåndsvisning.
     - Fjern Feide/DBA-salgspitch fra UI og salgstekster på `/laerer/` og `/undervisning/`.
     - `server/` og eksisterende servertester (`npm run test:school`) forblir frosset og intakte i repoet som fremtidig opsjon.

---

## 2. Personvern- og datamodell for 1-klikks Google Drive / OneDrive

- **Data som lagres:** Nøyaktig samme lokale JSON-sikkerhetskopiformat (`buildProgressExportData()`) som allerede eksisterer. Ingen nye datatyper, ingen elev-ID-er, ingen telemetri.
- **Formål:** La elever bevare SM-2-gloser og fremgang når skolens Chromebooks eller PC-er tvangsnulstilles (powerwash), uten sentral database eller databehandleravtale.
- **Overføring og tredjeparter:** **Null data sendes til Spansk på 1-2-3s servere, og ingen Google/Microsoft OAuth-app eller tredjeparts-SDK brukes.** Filen skrives direkte gjennom nettleserens lokale filvelger til elevens egen lokale eller skolesynkroniserte mappe (Google Drive på ChromeOS, OneDrive på Windows).
- **Lokal lagring av filreferanse:** IndexedDB-databasen `spansk123_cloud_backup_v1` (object store `handles`, nøkkel `primary`) lagrer kun `{ handle: FileSystemFileHandle, fileName: string, savedAt: string }` lokalt i nettleseren. Slettes fullstendig ved `clearAllLocalAppData()` / `resetAllData()`.
- **Sletting og eksport:** Eleven eier filen selv i sin egen Drive/OneDrive og kan slette, kopiere eller åpne den når som helst. Eksisterende JSON-nedlasting og -import (`spansk123_export_v1`, 5 MiB grense) bevares fullt ut.
- **Bakoverkompatibilitet ved oppgradering:** Eksisterende brukere som hadde `spansk123_practiceLevel` satt til `vgs1`, `vgs2` eller `vgs3` i `localStorage` eller gamle JSON-sikkerhetskopier normaliseres ikke-destruktivt til `ungdomsskole` (`starterBand: 'A1'`), slik at ingen SM-2-kort eller øvingshistorikk går tapt.

---

## 3. Risiko- og motstandsdyktighetsgjennomgang (Adversarial Review)

| Risiko / feilscenario | Konsekvens uten sikring | Konkret sikring i implementasjonen |
| --- | --- | --- |
| **1. ChromeOS-policy blokkerer `showSaveFilePicker` eller nektet skrivetilgang** | Eleven mister sikkerhetskopi eller får teknisk feilmelding. | Fanger alle feil unntatt `AbortError` fra `showSaveFilePicker`/`createWritable` og faller sømløst tilbake til vanlig JSON-nedlasting med klar norsk melding. |
| **2. Fil slettet/flyttet i Drive eller utløpt tillatelse etter omstart** | 1-klikks lagring feiler stille eller krasjer. | Sjekker `queryPermission({ mode: 'readwrite' })` -> ber om `requestPermission` ved `'prompt'` -> ved `'denied'` eller `NotFoundError` slettes foreldet handle og eleven får velge fil på nytt (eller laste ned). |
| **3. Fokusstjeling på resultatskjerm** | Bryter tastaturflyt og `AGENTS.md`-regelen om fokus på hovedhandling. | Lagre-knappen på resultatskjermen får aldri automatisk fokus; primær «Start neste økt»/«Neste»-knapp beholder fokus, og lagringsstatus annonseres med `aria-live="polite"`. |
| **4. Brudd i datakilder, offline-bygg eller frosset `server/`** | `check:fast`, `build:app` eller `test:school` blir røde. | Rører ikke kanoniske datakilder (`data/vocabulary-canonical-review.json`, `data/pronunciation-refold.json`, `src/data/*.json`) og rører ikke `server/` (bortsett fra eventuelle rene ruter hvis nødvendig). Beholder `#kapittel=`- og `#kultur=`-ruting for alle 46 undervisningstimer. |
| **5. Foreldede tester for bevisst fjernet UI** | `npm run test:browser` kjører automatisk alle `tests/*.spec.js`. | Fjerner testfiler som utelukkende tester fjernet elev-UI (VGS-nivåer i `/`, Diktat-UI, Uttaleskole-UI, 91-ferdigheters Kunnskapskart-UI, de 3 fjernede spillene), oppdaterer tester for ny forenklet kontrakt (startside, navigasjon, eksamen, lærerside, undervisningstimer) og legger til målrettede regresjonstester for ny 1-klikks Drive/OneDrive-flyt, frittstående `/eksamen/` og forenklet ungdomsskoleflyt. |

---

## 4. Gjennomføringssteg og verifikasjon

1. **Steg 1 — Frittstående Eksamensverksted (`/eksamen/`):**
   - Rydd `eksamen/index.html` og `eksamen/eksamen.css` (egen selvstendig topp, ingen krysslenker til ungdomsskoleappen/undervisningstimer/Feide/DBA).
   - Verifiser med `tests/exam-workshop.test.mjs`, oppdatert `tests/exam-and-teacher-pages.spec.js` og visuell sjekk på mobil (390px) og desktop (1440px).
2. **Steg 2 — 1-klikks Google Drive / OneDrive-lagring (`index.html` + `src/styles/tailwind.css`):**
   - Implementer `CloudBackup` med File System Access API (`showSaveFilePicker`/`showOpenFilePicker`), IndexedDB-handle-lagring (`spansk123_cloud_backup_v1`), automatisk re-kobling ved «Hent fremgang», iPad/Safari/Firefox-fallback (`navigator.share` / `<a download>`), og statusvisning (`aria-live="polite"`).
   - Plasser 1-klikks lagre-prompt på alle resultatskjermer etter økt (læringsfeed, gloser, verb, grammatikk, lytting og Preposisjonsjakt) + i `Min fremgang` + tydelig «Hent fremgang fra Google Drive / OneDrive» på velkomstskjermen.
   - Verifiser med ny dedikert Playwright-test (`tests/cloud-backup-drive.spec.js`) som dekker gladsti (1. lagring + 1-klikks overskriving uten filvelger), tillatelse etter omstart, avbrutt filvelger, slettet/ugyldig handle, fallback uten File System Access API, gjenoppretting + re-kobling etter Chromebook-wipe, 5 MiB grense og bakoverkompatibel JSON-import.
3. **Steg 3 — Forenkling av Ungdomsskoleappen (`/`), Lærersiden (`/laerer/`) og Undervisningstimene (`/undervisning/`):**
   - Slank `index.html`: 2-valgs velkomstskjerm (8. trinn / 9.–10. trinn), 2-faners elevmeny (`Øv`, `Min fremgang`) + `For lærere` + `Innstillinger`, ren `Øv`-side med `Dagens økt` + 5 tydelige kort (`Gloser`, `Verb`, `Grammatikk`, `Lytting`, `Preposisjonsjakt`), sammenslått `Min fremgang`-side (Drive/OneDrive + ukens oppsummering til lærer + 4-linjers fremgang), lås øvingsflaten til A0–A1 og 3 verbtider (`presente`, `futuro`, `perfecto`), direkte launch av Preposisjonsjakt, skjul Diktat/Uttaleskole/Madrigal-forside/VGS/Feide.
   - Oppdater `laerer/index.html` og `scripts/build-lesson-plans.mjs` til ren Ungdomsskole-posisjonering med tilstandsløs skolekode (`SP123.*`) uten Feide/DBA-støy.
4. **Steg 4 — Testopprydding, bygg og full leveranseport:**
   - Rydd/oppdater testsuiter for fjernede flater og legg til regresjonstester for den nye forenklede flyten (desktop 1440px + mobil 390px, lykkelig sti + feilsti).
   - Kjør `npm run build:app`, `npm run check:fast`, `npm run test:school`, `npm run test:all` og `git diff --check`.
   - Oppdater `docs/STATUS.md` og `ARCHITECTURE.md` slik at kanonisk status speiler splitten og forenklingen.
