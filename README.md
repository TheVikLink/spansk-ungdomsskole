# 🇪🇸 Spansk på 1-2-3

En interaktiv læringsplattform for **norsk ungdomsskole (8.–10. trinn)** og **videregående skole (VGS Spansk I og II)**, utviklet av **Oversikt AS** (org.nr. 930 687 758).

**[🚀 Prøv appen på www.spansk123.no](https://www.spansk123.no/)**

Se også [prosjektstatus](docs/STATUS.md), [arkitekturoversikt](ARCHITECTURE.md), [besøksstatistikk og personvern](docs/besoksstatistikk.md) og [Feide-underlaget](docs/feide/README.md).

## Produktflater

- **Øvingsappen (`/`):** Gratis lokal-først klasseromsapp uten innlogging bygget rundt smart repetisjon (SM-2) på tvers av kapitler og trinn, med læringsfeed, 823 gloser (591 A0–A1, 232 A2–B1), 827 godkjente enkeltordopptak, 50 verb i 12 tider, 20 grammatikktemaer, 8 innføringsleksjoner, Kunnskapskartet (86 ferdigheter), 9 lyttehistorier, 5 diktater, Refold-uttaleskole, spill og lokal ukeslekse. Fungerer både på nett og offline via service worker.
- **Eksamensverkstedet (`/eksamen/`):** Gratis eksamensforberedelse uten innlogging for 10. trinn muntlig (LK20), VGS Spansk I (A2), VGS Spansk II (A2–B1) og utvidede verbtider, med 30 innspilte eksamenslydspor, Svarløft og lokal kladdelagring.
- **For spansklærere (`/laerer/`):** Viser smart repetisjon (glemselskurven), trinnvis oversikt for 8.–10. trinn og VGS, 1-klikks elevforhåndsvisning (`/?demo=laerer`), budsjett- og EHF-grunnlag, og **Kapittel-QR (`#kapittel-qr`)** for å lage delbare gloselenker og skannbare QR-koder direkte i nettleseren.
- **46 undervisningstimer (`/undervisning/`):** 46 ferdige 45-minutters undervisningstimer (39 glosetemaer og 7 kultur- og hverdagslivstimer) med separat lærerside og elevside, autentiske lyttedialoger i tre hastigheter, tospråklige elevark (PDF) og utskrivbare A/B-samtalekort (PDF). Fire prøvetimer er åpne for alle, og de øvrige 42 inngår i Skolepakke med Feide (låst opp med tilstandsløs skolekode uten elevdata i skyen).
- **Skolepakke med Feide (`/school`):** Digital leksetildeling, klasseinvitasjon med lærergodkjenning, «Fra læreren»-prioritet i læringsfeeden, minimert læreroversikt i ordforråd, grammatikk, verb og lytting, samt alle 46 undervisningstimer (via skolekode). Aktiveres per skole eller kommune etter signert skole- og databehandleravtale (DBA).

---

## ✨ Funksjoner i øvingsappen (`/`)

### 🎯 Læringsfeed på Start (`#start`)

Startvisningen samler dagens anbefalte øving uten innlogging:

- **Dagens quiz og repetisjonskø:** «Repeter gloser» viser antall ord som er klare for repetisjon (hvert ord telles én gang selv om begge retninger er klare), og starter opptil 50 oppgaver på tvers av kategorier. Når køen er tom, vises neste faktiske repetisjonsdato ved lokal midnatt.
- **Interaktiv forhåndsvisning av gjenkjennelige ord:** Kort introduksjon fra «Spansk du kjenner igjen» der eleven prøver å koble spanske ord som ligner på norsk.
- **Ukentlig mestringskort og direkte lærerlekser:** Viser ukens øvingsdager, lokale leksemål og eventuelle oppgaver tildelt via Feide-skolemodus («Fra læreren»).

### 🔑 Spansk du kjenner igjen

Åpne **Gloser → Spansk du kjenner igjen → Utforsk temaet**. Samlingen har 87 ord med forbindelser til norsk og/eller engelsk, og et startutvalg på 18 ord:

- **Oppdag ordene:** Ti korte oppgaver fra spansk til norsk der eleven prøver før betydningen og forbindelsen vises. Valgfrie hint telles separat i oppsummeringen. Runden lagrer ikke svar og endrer ikke repetisjonsplanen eller stjernene.
- **Bygg setninger:** Åtte setninger med **es / no es** og ord fra startutvalget. De fire første bygges med ordbrikker, og de fire siste skrives. Småordene `el/la/un/una` forklares før start, og valgfri støtte gir ordbrikkene tilbake og telles separat.
- **Oppdag ordfamilier:** Sju korte sider med eksempler, forbehold og ett valgfritt prøveord (`-sjon/-ción`, `-ist/-ista`, `-el/-al`, `-ell/-lig/-al`, `-ant/-ent` mot `-ante/-ente`, `-isk` mot `-ico/-ica`, og engelsk `-ble`-bro). Egnet for både elevgjennomgang og storskjerm.
- **Lærerveiledning og vanlig gloseøving:** Veiledningen bruker opplegget **Gjett betydningen → finn likheten → lag en setning**. «Øv på startutvalget» og «Øv på hele samlingen» bruker vanlig gloseøving og deler fremgang med ordenes ordinære kategorier.

Standardord og fasit vedlikeholdes i [`data/vocabulary-canonical-review.json`](data/vocabulary-canonical-review.json); temamedlemskap, startrekkefølge, setninger og ordfamilier ligger i [`data/vocabulary-recognition-theme.json`](data/vocabulary-recognition-theme.json). Metodeinspirasjon: Margarita Madrigal, *Madrigal’s Magic Key to Spanish*, forord og leksjon 1–5 (forklaringer og ordutvalg er utformet selvstendig). Se også [faglig gjennomgang](docs/madrigal-faglig-gjennomgang-2026-10-27.md) og [verifikasjonsnotat](docs/recognition-learning-verification-2026-10-28.md).

### 📚 Gloselæring (`#gloser`)

- **591 lærerreviderte gloser** i tematiske kategorier (familie, mat og drikke, dyr, farger, skole, rutiner, osv.) med spaced repetition basert på SM-2-algoritmen.
- **Øv begge veier:** Norsk → Spansk og Spansk → Norsk, med aktiv produksjon før fasit.
- **Godkjent spansk enkeltordlyd:** 596 forhåndsinnspilte ordopptak i [`data/approved-word-audio.json`](data/approved-word-audio.json) (577 Luvvoice `es-ES` og 19 Refold) dekker alle 591 standardgloser. Manuell avspilling er tilgjengelig for alle gloser uavhengig av øvingsretning og om svaret var riktig eller galt. Automatisk avspilling etter svar (`spansk123_audioOnCorrect`) er **av som standard** for klasserom og styres med ett klikk på bryteren ved siden av lydknappen (`Autolyd: av/på`), mens tastaturfokus alltid blir stående på «Neste»-knappen.
- **Lærerimport og delbare kapitteløkter:** Importer egne gloser fra JSON-fil (`eksempel-gloser-laerer.json`) eller åpne en kapitteløkt direkte via lenke eller QR-kode (`/#kapittel=<token>`) laget på `/laerer/`.
- **Tastatur og skriving:** Mellomrom viser fasiten; når fasiten er synlig, velger `1` eller `Mellomrom` **Bra**, og `2` **Igjen**. Hold inne `a/e/i/o/u/n` for aksenter (`á/é/í/ó/ú/ñ`) og `?` eller `!` for `¿` og `¡` (også med Shift). Lange tekstsvar følger markøren slik at slutten er synlig mens du skriver.

### 🏃 Verbøving (`#verb`)

- **34 spanske verb** i [`src/data/verbs.json`](src/data/verbs.json).
- **Tre tider:** Presens, Futuro (`ir a + infinitiv`) og Presens perfektum.
- **Støtte og vurdering:** Viser pronomenets norske betydning uten å røpe bøyningen, full bøyingstabell ved feil svar og valgfri hint-funksjon.
- **Variasjonskrav for kart og stjerner:** Vanlig verbtrening oppdaterer ferdighetskartet for de relevante presensmålene. Regelrette grupper krever riktige svar på minst seks ulike former, minst to verb og tre personer før de gir et sterkt kartresultat eller oppgavemerke. Sterkere tidligere svar gir runder med personord og verbform.

### 📖 Grammatikk (`#grammatikk`)

- **9 grammatikktemaer** (artikler `el/la/un/una`, adjektivsamsvar, `ser` vs. `estar`, `hay` vs. `estar`, `gustar`, refleksive verb, pekende adjektiv, eiendomsord og grunnleggende uttrykksmønstre) pluss egen preposisjonsøving.
- **8 korte grammatikkleksjoner** i [`src/data/grammar-lessons.json`](src/data/grammar-lessons.json) med direkte vei fra resultat til forklaring og ny øving.
- **Minst 5 oppgaver per mikroferdighet:** Hver publisert `skillId` har minst fem fullstendige oppgaver med norsk kontekst. Teori åpnes automatisk ved behov.

### 🧠 Brainmap (`#kunnskapskart`), stjerner og spill (`#spill`)

- **64 A0- og A1-mikroferdigheter** gruppert etter nivå og språkområde i [`src/data/learning-catalog.json`](src/data/learning-catalog.json): 37 ferdigheter med egen øvingsrute og 27 åpent merket som planlagt innhold.
- **Fargekoding:** Grå (ikke startet), rød (trenger øving), gul (på vei), grønn (sitter godt) og mørkegrønn (sitter svært godt).
- **Stjerner og quizrekke:** Quiz-, grammatikk- og verbresultater viser stjerner basert på andelen riktige blant de siste 20 vurderte svarene i temaet (minst 10 svar): **bronse fra 50 %, sølv fra 75 %, gull fra 90 % og diamant ved 100 %**. Aksentfeil og nesten riktige svar teller ikke som riktige i stjernescore. Et eget grønt merke med gåfigur teller sammenhengende dager med minst én fullført quiz.
- **Spill (`#spill`):** Lingo Links (fire starttemaer, lærerens valg av fire temaer eller bare tidligere øvde ord, pluss skriving av to ord uten brett etter runden) og Setningspuslespill (med forklart ordplassering etter forsøk). Spilldata holdes bare i minnet.

### 🎧 Lytting, diktat og uttale (`#lytting`, `#uttale`)

All modelllyd er ferdige opptak levert og godkjent av produkteieren. Appen bruker **aldri** kunstig tekst-til-tale fra nettleser, operativsystem eller skytjeneste. Manglende eller uspillbar lyd gir en tydelig norsk melding og mulighet til å prøve igjen.

- **5 lyttehistorier i presens (`audio/lyttehistorier/`):** Leo i Sevilla (A1, 63 s), Carmen i Madrid (A0, 46 s), Mateo i Puebla (A0, 48 s), Inés i Valparaíso (A1, 44 s) og Diego i Cartagena (A1, 46 s). Hver historie har tre flervalgsoppgaver med blandet rekkefølge. Transkripsjon og oversettelse åpnes først etter at avspilling er startet og alle spørsmål er besvart. Se [LYTTEHISTORIER-PRESENS.md](LYTTEHISTORIER-PRESENS.md).
- **5 diktathistorier (`audio/diktat/`):** Viser hvor mange deler eleven svarte på og hvor mange som stemte med fasiten; bare historie-ID og lokal fullføringsdato lagres når alle deler er forsøkt.
- **Offline-lyd for lytting og diktat:** Åpne en historie på nett og velg «Last ned lyd til bruk uten nett» før klasseromsbruk uten nettdekning.
- **Uttaleskolen (`#uttale`):** 10 temaer, 31 lydkort og 62 Refold-opptak ([`data/pronunciation-refold.json`](data/pronunciation-refold.json), ca. 1,7 MB under `audio/uttale/refold-v1/`). Direkte temalenker støttes på `#uttale/<tema>` (for eksempel `#uttale/vokaler`). «Finn en lyd» gir klasseromsdemonstrasjon uten fremgangsregistrering. Valgfritt midlertidig egenopptak lagrer opptaket bare i nettleserens minne under økten (maks 15 sekunder / 1 MB, ingen opplasting, lagring, nedlasting, transkripsjon eller poengsetting), og mikrofonspor stoppes før avspilling. Bare selvrapportert «øvd»-metadata lagres lokalt i `spansk123_pronunciation_v1`. Se [lærerveiledningen](docs/uttale/laererveiledning.md), [rettigheter](docs/uttale/refold-rettigheter.md) og [faglig gjennomgang](docs/uttale/faglig-gjennomgang.md).

Før lyttehistorier og diktater tas i bruk med elever, gjennomlytter spansklærer de valgte opptakene mot manus og på fysisk skoleutstyr (`spansk-ungdomsskole-4or0`).

### 📝 Ukeslekse (`#lekse`) og direkte nettadresser

- Sporer øvingsdager automatisk og lager en lokal lekseoppsummering samt utskrivbart ukentlig mestringskort fra første dag (standardmål: to øvingsdager per uke).
- Læreren kan lage og laste ned en lokal leksepakke (JSON) med avkrysset innhold (gloser, verbgrupper, grammatikktemaer) og valgfritt tidsmål i minutter. JSON-opplastingsfeltene i Lekse- og Innstillinger-visningene ligger sammenklappet som standard for å holde elevvisningen ryddig.
- Støttede hash-ruter og parametere i hovedappen:
  - `#start`, `#gloser`, `#gloser/<sett>`, `#time/<id>`, `#kapittel=<token>`, `#kunnskapskart`, `#verb`, `#grammatikk`, `#spill`, `#lytting`, `#uttale`, `#uttale/<tema>`, `#lekse`
  - `/?demo=laerer` for 1-klikks elevforhåndsvisning fra lærersiden.

---

## 🎓 Eksamensverkstedet (`/eksamen/`)

Eksamensverkstedet gir målrettet eksamenstrening uten innlogging og uten skylagring (alle notater lagres lokalt i `spansk123_exam_drafts_v1`):

- **10. trinn muntlig (`?spor=10-trinn`):** 6 komplette eksamensoppgaver i tråd med LK20 (presens, presens perfektum, enkel fremtid med `ir a` og valgfritt gerundium), stikkordbygger, nedtellingstimer, **26** innspilte spanske sensorspørsmål (`audio/eksamen/10-trinn/`) og **Karakterkompasset** som viser konkrete svareksempler for karakter 3, 4 og 5–6.
- **VGS Spansk I (`?spor=vgs-1`, A2) og VGS Spansk II (`?spor=vgs-2`, A2–B1):** 3 eksamenssett per spor med todelt opplegg: Del 1 (leseforståelse, grammatikk i kontekst og autentisk lytting med **4** regionale lydopptak `es-ES`, `es-MX`, `es-CO` i `audio/eksamen/vgs/`) og Del 2 (skriveverksted med levende ordteller og 220–320-ords mønstertekster).
- **Utvidede tider (`?spor=tider`):** 4 treningskategorier for gerundium, preteritum (*indefinido*), imperfektum (*imperfecto*) og preteritum mot imperfektum i samme tekst.

Alle 30 eksamenslydfiler registreres i [`eksamen/exam-audio-manifest.json`](eksamen/exam-audio-manifest.json) og har hastighetskontroll og persistent avspiller i `eksamen/eksamen.js`.

---

## 👩‍🏫 For spansklærere og Kapittel-QR (`/laerer/`)

[`laerer/index.html`](laerer/index.html) samler innganger etter klassetrinn (8. trinn, 9. trinn, 10. trinn og VGS Spansk I/II), eksempel fra Karakterkompasset, 1-klikks elevvisning (`/?demo=laerer`), budsjett- og EHF-grunnlag for avdelingsleder, og **Kapittel-QR (`#kapittel-qr`)**:

- Lim inn valgfritt kapittelnavn og glosepar (`spansk - norsk`, ett par per linje).
- Nettleseren (`laerer/chapter-qr.js` og `laerer/qr-svg.js`) pakker ordlisten inn i en direkte elevlenke (`/#kapittel=<token>`) og genererer en skannbar SVG-QR-kode helt lokalt, uten brukerkonto, serverlagring eller filopplasting.

---

## 📚 46 undervisningstimer (`/undervisning/`) og kulturpakker (`docs/kultur/`)

- **46 ferdige 45-minutters undervisningstimer** (39 glosetemaer fra [`data/lesson-themes.json`](data/lesson-themes.json) og 7 kultur- og hverdagslivstimer fra [`data/lesson-culture.json`](data/lesson-culture.json)), filtrerbare på trinn (`?trinn=8`, `?trinn=9`, `?trinn=10-vgs1`).
- **Komplett timeoppsett:** Hver time har separat lærerside (`index.html`), elevside (`elev.html`), gloseøkt koblet til standardglosene, skriveøving med spansk aksentlinje og langt trykk, lyttedialog med avspilling i `1x`, `0.75x` og `0.5x`, tospråklig 1-sides elevark (`arbeidsark.pdf`) og utskrivbare A4-samtalekort med informasjonskløft (`partnerkort.pdf`, `partnerkort-a.pdf`, `partnerkort-b.pdf`).
- **Tilstandsløs skolekode:** 4 prøvetimer er gratis for alle (`wordkeys-recognizable`, `hilsener`, `tall`, `jul-spania-chile`). De øvrige 42 timene låses opp uten database og uten elevkontoer med en HMAC-SHA256-signert skolekode (`SP123.*`) håndtert av [`server/undervisning-access.js`](server/undervisning-access.js) og [`src/domain/school-license.js`](src/domain/school-license.js). Lærere kan dele enkeltstående elevtimer via tidssatte elevtokens (`SP123E.*`). En tidsbegrenset prøvekode (`SPANSK2026`, gyldig ut 2026-12-31) gir umiddelbar utprøving av hele pakken.
- **Kulturpakker i `docs/kultur/`:** Samler [Jul i Spania og Chile](docs/kultur/jul-spania-chile/README.md) og [seks Mundo AM-opplegg](docs/kultur/mundo-am/README.md) (Copán Ruinas, Cartagena, Oaxaca, Valencia, Cusco og Bata) med lokal glosekobling til hovedappen.

---

## 🏫 Skolepakke med Feide (`/school`)

Skolemodusen i `server/` gir Feide/OIDC-innlogging, klasseinvitasjon med lærergodkjenning, 1-klikks leksetildeling fra de 46 undervisningstimene, «Fra læreren»-prioritet øverst i elevens læringsfeed og samlet læreroversikt for **ordforråd, grammatikk, verb og lytting**.

- **Minimal datainnsamling:** Skrivesvar rettes i minnet av [`src/domain/answer-grading.js`](src/domain/answer-grading.js) og [`server/activity-catalog.js`](server/activity-catalog.js) og lagres aldri i databasen; kun minimerte læringsutfall (`correct`/`incorrect`, forsøk, hint og økttilknytning) lagres under Row-Level Security (RLS) i PostgreSQL, med separat `journalPool` for sikkerhetskritiske tilbakekallinger.
- **Offentlig visning og aktivering:** Når skoleruntime ikke er konfigurert på den offentlige tjenesten, viser `/school` en informasjonsside med prisoversikt, DBA-underlag (bilag A–D) og direkte bestilling av 15-minutters demo. Aktivering med ekte elevdata skjer per skole eller kommune etter signert skole- og databehandleravtale (DBA), lokal gjennomlytting av valgt lyd (`spansk-ungdomsskole-4or0`) og produksjonsklargjøring av kundebundne PG 17.12-databaser og varig retensjon (`spansk-ungdomsskole-twkq`, `spansk-ungdomsskole-zq9b`). Se [prosjektstatus](docs/STATUS.md) og [Feide-underlaget](docs/feide/README.md).

### Priser (Oversikt AS, ikke mva-registrert)

| Pakke | Pris | Innhold og personvern |
| --- | --- | --- |
| **Øvingsapp (smart repetisjon), Eksamensverksted, Kapittel-QR og 4 prøvetimer** | **0 kr** | Åpen bruk uten innlogging; all lagring skjer lokalt i nettleseren med JSON-sikkerhetskopi |
| **Skolepakke med Feide (`/school`)** | **4 995 kr** første år (deretter **7 900 kr**/år) | Feide-innlogging, digital lekseflyt, minimert læreroversikt, alle 46 undervisningstimer (via skolekode) og komplett DBA/DPIA-pakke |
| **Kommune- eller fylkespakke** | **19 900 kr** per år | Felles lisens for inntil 5 skoler |

---

## 🔒 Personvern, lokal lagring og besøksstatistikk

### Standardmodus uten innlogging

- **Ingen skyoverføring:** Fremgang, repetisjonsplan, leksehistorikk og valgfri elevkode lagres kun lokalt i nettleseren (`localStorage`).
- **Elevkoden er en lokal etikett:** Samme kode i en annen nettleser gir ikke tilgang til tidligere arbeid. Eksporter fremgang som JSON før enhetsbytte eller sletting av nettleserdata.
- **Lokal lagringskontrakt (`localStorage`):**
  - `spanskSRData` / `spansk123_export_v1`: kortfremgang, læringsprogresjon og JSON-sikkerhetskopi (inkludert valgfritt `pronunciation`-felt).
  - `spansk123_practiceHistory`: 30 dagers rullerende økthistorikk med valgfrie lokale referanser (`sessionId`, `assignmentId`, `xp`) og status (`inProgress`, `interrupted`).
  - `spansk123_learningProgress_v1`: ferdighetsprogresjon, `starResults` (høyst 20 boolske verdier, ingen svartekst eller personopplysninger) og `verbForms`.
  - `spansk123_quizStats_v1`, `spansk123_diagnosis_v2`, `spansk123_dictation_v1`, `spansk123_pronunciation_v1`, `spansk123_audioOnCorrect` (standard av), `spansk123_studentFeedback_v1` og `spansk123_exam_drafts_v1`.

### Avbrudd, leksepakker og lokal filimport

- Besvarte gloser, verb, grammatikk og quizoppgaver lagres fortløpende. Ved omlasting avsluttes en uferdig økt som avbrutt med bevarte svar. «Angre» i gloser tilbakefører både kortfremgang og øktens opptelling.
- Leksepakkens tidsmål teller bare økter startet med pakkens egne knapper, fra importdatoen. Null minutter betyr at valgt innhold ikke har et tidsmål.
- JSON-filer for fremgang, leksepakke og lærergloser har en grense på maks **5 MiB** før innlesing og parsing, og må bestå strukturkontroll. Arkivfiler pakkes ikke ut, og ingenting sendes til server.

### 📢 Tilbakemeldinger på oppgaver

Elever kan melde inn når de mener et svar er feilvurdert via «Jeg mener svaret mitt er riktig» etter feil svar. Innspillet lagres **bare lokalt** (`spansk123_studentFeedback_v1`), er **anonymt som standard** (advarsel: «Skriv ikke navn på andre elever»), endrer ikke poengsummen automatisk, og følger ikke med i vanlig fremgangseksport. Lærer eller elev eksporterer innspill som egen JSON-fil fra Innstillinger → Tilbakemeldinger.

### 📊 Besøksstatistikk og offentlige tillits- og søkeruter

- **Besøksstatistikk:** Offentlige sider på `/` og `/undervisning/` på `https://www.spansk123.no` bruker personvernsikret Vercel Web Analytics uten cookies, uten tverrsidig sporing og uten queryparametere. `/eksamen/`, `/laerer/`, `/school`, `/auth/`, `/api/`, `localhost`, preview-domener og `file://` er utelukket, og `Global Privacy Control` / `Do Not Track` respekteres. Kun tre anonyme hendelser sendes fra `/undervisning/` (`pdf_download`, `audio_play`, `license_activate`). Se [docs/besoksstatistikk.md](docs/besoksstatistikk.md) og `/besoksstatistikk.html`.
- **Tillits- og agentklare ruter (`server/agent-readiness.js`):** `/about`, `/contact`, `/privacy`, `/besoksstatistikk.html`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, samt `Accept: text/markdown`-forhandling på hovedruter (`/`, `/about`, `/contact`, `/privacy` og 404-svar).

---

## 🛠️ Utvikling, kommandoer og deploy

Prosjektet krever **Node.js `>=22.12 <23`**.

### Helsesjekk og bygg

| Kommando | Formål og opsjoner |
| --- | --- |
| `npm run doctor` | Rask helse- og synkroniseringskontroll (bygg-ID, kataloger, `docs/STATUS.md`, `ARCHITECTURE.md`, git og Beads). Støtter `--json` (`npm run doctor -- --json`). |
| `npm run check:fast` | Kjører alle synkroniserings-, innholds-, katalog-, Tailwind- og offline-kontroller pluss `node --test tests/*.test.mjs` på få sekunder. |
| `npm run build:app` | Fullt appbygg: bygger undervisningstimer, synkroniserer gloser, kultur, uttale, enkeltordlyd og `src/data/`-kataloger, kompilerer `dist/tailwind.css`, stempler `APP_BUILD` i `index.html`/`sw.js` og bygger `server/content-catalog.json`. |
| `npm run build:vercel` | Kjører `npm run build:app` og stager offentlige statiske filer i `public/` (`eksamen/`, `laerer/`, `audio/`, gratis prøvetimer). Valgfritt flagg `--visitor-analytics`. |
| `npm run build:css` | Kompilerer og minimerer `src/styles/tailwind.css` til `dist/tailwind.css`. |
| `npm run build:school-content` | Bygger skolekatalogen og innholdsadresserte lydkopier til `server/content-catalog.json` og `server/content-media/`. |
| `node scripts/build-lesson-plans.mjs [--check]` | Genererer eller kontrollerer alle 46 undervisningstimer under `undervisning/`. |
| `node scripts/print-lesson-cards.mjs [lesson-id]` | Genererer PDF-er (`arbeidsark.pdf`, `partnerkort.pdf`, `partnerkort-a.pdf`, `partnerkort-b.pdf`) med Playwright Chromium for alle timer eller én valgt time. |

### Kildesynkronisering og innholdskontroller

- **Gloser:** [`data/vocabulary-canonical-review.json`](data/vocabulary-canonical-review.json) er eneste redigerbare fasit for standardgloser og godkjente svar (`es-no` / `no-es`). Behold stabile `id`-er. Synkroniser og kontroller med `npm run sync:vocabulary` og `npm run check:vocabulary` (`--dry-run` støttes ved synkronisering). Ikke rediger den genererte `data/vocabulary-canonical.json` eller innebygde tabeller direkte.
- **Enkeltordlyd:** [`data/approved-word-audio.json`](data/approved-word-audio.json) registrerer godkjente enkeltordopptak i `audio/ord/` og Refold-lyd. Synkroniser og kontroller mot `index.html` med `npm run sync:word-audio` og `npm run check:word-audio`.
- **Uttaleskole:** [`data/pronunciation-refold.json`](data/pronunciation-refold.json), [`data/pronunciation-audio-manifest.json`](data/pronunciation-audio-manifest.json) og `src/pronunciation-*.js` synkroniseres og verifiseres med `npm run sync:pronunciation` og `npm run check:pronunciation`.
- **Kulturpakker og øvrige kataloger:** `npm run sync:culture` (`--app-only` valgfritt) / `npm run check:culture`, `npm run sync:catalogs` / `npm run check:catalogs`, `npm run check:content`, `npm run check:content-accuracy`, `npm run check:grammar-lessons`, `npm run check:diagnosis-catalog`, `npm run check:learning-catalog`, `npm run check:tailwind`, `npm run check:offline-build`.

### Lydproduksjon (krever `ffmpeg` og `ffprobe`)

- **Enkeltord i `audio/ord/`:**
  - `npm run export:word-audio-batches` (opsjoner: `--limit`, `--batch-size`, `--start-batch`, `--prefix`, `--out`, `--include-existing`) eksporterer prioriterte bolker til `output/word-audio-batches/`.
  - `node scripts/split-word-audio-batch.mjs --input <fil.mp3> --batch <batchId>` (opsjoner: `--manifest`, `--silence-db`, `--min-silence`, `--pad`, `--skip-loudnorm`, `--dry-run`) deler opptak med stillhetsdeteksjon, normaliserer lydstyrke, oppdaterer `data/approved-word-audio.json` og synkroniserer `index.html`.
- **Eksamenslyd i `audio/eksamen/`:**
  - `npm run export:exam-audio-batches` eksporterer manus for 10. trinn og VGS til `output/exam-audio-batches/`.
  - `npm run process:exam-audio -- --input <fil> --batch <batchId>` (opsjoner: `--mode split|whole`, `--min-silence`, `--silence-db`, `--skip-loudnorm`, `--dry-run`) kutter eller konverterer eksamensopptak og oppdaterer `eksamen/exam-data.js` og `eksamen/exam-audio-manifest.json`.

### Undervisningstimer, skolekoder og lokal skolemodus

- **Forhåndsvisning av undervisningstimene:** `npm run preview:undervisning` starter lokal Express-server på `http://127.0.0.1:4173` med aktiv paywall og skriver ut en ferdig testkode og 1-klikks opplåsingslenke. Miljøvariabler: `PORT`, `PREVIEW_SCHOOL`, `PREVIEW_EXPIRES`, `LICENSE_SIGNING_SECRET`.
- **Generere skolekoder:**
  ```bash
  npm run license:create -- --school="Eksempel ungdomsskole" --expires=2027-08-31 [--plan=undervisningspakke|skolepakke|kommunepakke] [--id=skole-01] [--origin=https://www.spansk123.no]
  ```
  Krever `LICENSE_SIGNING_SECRET` eller `SESSION_SECRET` (minst 16 tegn) i miljøvariabler eller `.env`. Sett `UNDERVISNING_PAYWALL=false` for å skru av lisenssperren i lokal utvikling.
- **Lokal skolemodus (Docker PostgreSQL + syntetisk OIDC):**
  ```bash
  npm run build:app
  npm run setup:school-demo
  npm run school:db:up
  npm run school:migrate
  npm run school:seed
  # I separate terminaler:
  npm run school:oidc
  npm run school:start
  ```
  Øvrige driftskommandoer: `npm run school:db:stop`, `npm run school:retention`, `npm run school:bootstrap-admin`, `npm run school:owner`.

### Innholdsaudit

- `npm run extract:items`: trekker ut alt læringsinnhold til `output/audit-items.json`.
- `npm run audit:curriculum` og `npm run audit:approved`: genererer lokal auditrapport og forslag fra kildeuttrekk i `scripts/audit-sources/snapshots/` (kun lokalt lagret når lisens tillater det; krever manuell godkjenning i `data/vocabulary-canonical-review.json` før det påvirker fasiten).
- `npm run build:corpus`, `npm run audit:apply` og `npm run generate:vocabulary-canonical`: vedlikeholds- og synkroniseringsskript rundt `vocabulary-canonical-review.json`.

### Tester

| Kommando | Dekning |
| --- | --- |
| `npm run test:all` | Full leveranseport: leksjonssjekk, alle `check:*`-kontroller, enhetstester (`tests/*.test.mjs`), skolebackend (`tests/server/*.test.mjs`) og alle Playwright-nettlesertester (`npm run test:browser`). |
| `npm run test:school` | 21 server-, PGlite-, OIDC-, RLS- og gjenopprettingstester i `tests/server/*.test.mjs`. |
| `npm run test:browser` | Kjører hele Playwright-suiten i Chromium (styrt av `scripts/test-browser.mjs`). |
| `npm run test:elevreiser` | Følger syntetiske elever gjennom standardgloser, kulturgloser, grammatikk og verbbøying i Chromium. |
| `npm run test:school:postgres` | Verifiserer HTTP-flyt, roller/RLS og `pg_dump`/`pg_restore`-gjenoppretting mot kjørende lokal PostgreSQL og OIDC. |
| `npm run test:school:postgres:ui` | Verifiserer lærer- og elevflyt i headless Chromium mot lokal PostgreSQL og OIDC. |
| `npm run audit:student-video` | Kjører modell-elev-videoaudit og etterprosesserer rapport i `output/student-agent-audit/latest`. |

### Deploy til produksjon

Produksjon på `https://www.spansk123.no/` publiseres automatisk fra grenen `main` via Vercel-prosjektet `spansk123-www`. Kjør alltid `npm run build:app` og `npm run test:all` før autorisert levering til `main`, og verifiser offentlig release med `vercel ls spansk123-www` og HTTP-sjekk mot `https://www.spansk123.no/`.

For frittstående offline-publisering (GitHub Pages, Netlify eller skolens HTTPS-server): kjør `npm run build:app` og `npm run check:offline-build`, og publiser `index.html`, `dist/tailwind.css`, `sw.js`, `manifest.webmanifest`, `PILOT.md` og `audio/`-mappene sammen med bevarte relative stier. Nettleserens offline-cache og PWA-installasjon krever HTTPS eller `localhost`. Etter oppdatering varsler service workeren en åpen økt slik at eleven kan fullføre økten og velge «Last inn oppdateringen» uten å miste lokal fremgang.

---

## 📁 Filstruktur

```
├── index.html                      # Lokal-først klasseromsapp (alt-i-ett med synkroniserte blokker)
├── manifest.webmanifest            # PWA-metadata
├── sw.js                           # Service worker for offline-cache
├── eksempel-gloser-laerer.json     # Mal for lærerimport av gloser
├── eksamen/                        # Eksamensverkstedet (/eksamen/)
│   ├── index.html, eksamen.{js,css}
│   └── exam-data.js, exam-audio-manifest.json
├── laerer/                         # Lærerside og Kapittel-QR (/laerer/)
│   └── index.html, laerer.css, chapter-qr.js, qr-svg.js
├── undervisning/                   # 46 ferdige 45-minutters timer (/undervisning/)
│   ├── index.html, time.css, pakke.js, teacher.js, writing.js, analytics.js
│   └── <tema>/                     # index.html, elev.html, arbeidsark.{html,pdf}, partnerkort*.{html,pdf}, lyd
├── server/                         # Express 5 + PostgreSQL (RLS + journalPool) for /school og Vercel-ruting
│   ├── vercel-app.js, agent-readiness.js, undervisning-access.js
│   ├── migrations/ & journal-migrations/
│   └── public/                     # school.{html,js,css}
├── src/                            # Modulære JS-, data-, lyd- og stilkilder
│   ├── domain/                     # DOM-fri logikk: answer-grading.js, sm2.js, audio-paths.js, school-license.js
│   ├── data/                       # JSON-kataloger: verbs, listening-stories, dictation-stories, diagnosis, grammar-lessons, learning-catalog
│   ├── styles/tailwind.css         # Tailwind v4-kilde (kompileres til dist/tailwind.css)
│   └── pronunciation-*.js          # Moduler for Uttaleskolen
├── data/                           # Autoritativt ordforråd, lydmanifester og leksjonskilder
│   ├── vocabulary-canonical-review.json  # Eneste redigerbare kilde for standardgloser
│   ├── approved-word-audio.json          # 596 godkjente enkeltordopptak
│   ├── pronunciation-refold.json         # Uttaleskolen (31 kort, 62 opptak)
│   ├── vocabulary-recognition-theme.json # Spansk du kjenner igjen (Madrigal)
│   ├── lesson-themes.json, lesson-culture.json, culture-packages.json
├── audio/                          # Forhåndsinnspilt og godkjent lyd
│   ├── ord/                        # Enkeltord (es-ES)
│   ├── eksamen/                    # 10-trinn/ (26 opptak) og vgs/ (4 opptak)
│   ├── diktat/                     # Diktatopptak
│   ├── lyttehistorier/             # Lyttehistorier i presens
│   └── uttale/refold-v1/           # 62 Refold-opptak
├── docs/                           # Status, besøksstatistikk, Feide-underlag, kulturpakker og salg
├── scripts/                        # Bygg-, synkroniserings-, lyd- og verifikasjonsskript
├── tests/                          # Enhetstester (*.test.mjs), Playwright-spec (*.spec.js) og tests/server/
├── ARCHITECTURE.md                 # Teknisk arkitektur- og modulkart
├── LYTTEHISTORIER-PRESENS.md       # Manus, oversettelser og fasit for lyttehistorier
├── PILOT.md                        # Første 20 minutter i klasserommet
└── README.md
```

---

## 📥 Importere fremgang

Elever kan importere lokal fremgang fra:

- ✅ Denne appen (eksportert JSON fra `spansk123_export_v1`)
- ✅ Eldre «Spansk Gloselæring»-app (`appVersion: spansk_v1`)

**Slik gjør du:**

1. Eksporter fremgang → Last ned JSON-fil
2. Åpne Startskjermen eller Lekse-fanen → «Importer fremgang»
3. Velg filen → Ferdig

Arkiverte ord-ID-er fra tidligere standardordlister beholdes i lagringsarrayen og sikkerhetskopien uten å slettes, og gjentatt import lager ikke duplikater av merker eller historikk.

## ⌨️ Hurtigtaster

| Tast | Funksjon |
| --- | --- |
| `Mellomrom` / `Enter` | Vis fasiten på et skjult glosekort |
| `1` / `Mellomrom` | Bra, når fasiten er synlig |
| `2` | Igjen, når fasiten er synlig |
| `Enter` | Sjekk svar (verb) |
| Hold `a/e/i/o/u/n` | Aksent (`á/é/í/ó/ú/ñ`) i app, timer og skolemodus |
| Hold `?` / `!` | Spansk tegn (`¿/¡`), også med Shift |

## ❓ FAQ

**Q: Hva skjer hvis eleven bytter nettleser eller enhet?**
A: I gratismodus uten innlogging må eleven eksportere fremgang til JSON fra gammel enhet og importere filen på den nye.

**Q: Kan eleven bruke appen på mobil?**
A: Ja. Appen, Eksamensverkstedet og elevsidene i undervisningstimene fungerer på mobil, og fremgang lagres per nettleser.

**Q: Hva hvis eleven sletter nettleserdata?**
A: Lokal fremgang og lokale eksamensnotater forsvinner. Oppfordre til jevnlig eksport av fremgangsfilen.

## 🤝 Bidra

Pull requests er velkomne. For større endringer, åpne gjerne en issue først.

## 📄 Lisens

MIT License — fri bruk i undervisning for den åpne kildekoden og standardøvingsappen. Kommersielle skolelisenser (Skolepakke med Feide) forvaltes av Oversikt AS.

## 🙏 Kreditt

- Spaced repetition basert på SM-2-algoritmen
- Uttaleskolen bruker 62 opptak fra Refold med tillatelse
- Bygget for norske spanskelever av spansklærer Ole Henrik Vik (Oversikt AS)
