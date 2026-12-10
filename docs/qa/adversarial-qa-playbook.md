# Adversarial QA-playbook for Spansk på 1-2-3

Denne veiledningen brukes til uavhengig brukerutprøving (Lag 2 i testsystemet) før større endringer i brukerflyt slås sammen til `main` eller går ut i produksjon.

## Grunnregel for uavhengig testing

Den som tester (enten et menneske eller en nettleseragent), skal **ikke** få kildekoden, interne CSS-selektorer eller løsningsskript. Gi kun:

1. Nettadressen (lokal kjøring eller forhåndsvisning).
2. Ett konkret bruker- eller lærermål.
3. Sabotasjelisten og akseptansekravene nedenfor.

Målet er å teste appen slik ekte elever og lærere faktisk bruker den, med rotete klikking, tastaturbruk, fane-bytte og uventet rekkefølge.

---

## Fire faste personaer

### 1. Utålmodig 8.-klassing på mobil (390 × 844 px)

- **Mål:** Åpne forsiden, velge spor for 8. trinn, gjennomføre deler av nivåsjekken, starte Dagens quiz og deretter åpne Gloser.
- **Sabotasje:**
  - Trykk raskt flere ganger på svar- og neste-knapper.
  - Bytt fane eller minimer vinduet midt i en oppgave og kom tilbake.
  - Last inn siden på nytt (`F5`) midt i aktiv økt.
  - Trykk på nettleserens Tilbake-knapp etter å ha åpnet `Mitt nivå`.
- **Akseptansekrav:**
  - Ingen horisontal rulling (alt innhold holder seg innenfor 390 px), og ingen punktum eller tegnsetting flyter med overflødig mellomrom foran seg.
  - Toppnavigasjonen (`.nav-bar`) og bunnlenkene (`.app-footer`) skjules i aktiv økt slik at raske trykk ikke kan treffe eksterne lenker, og `.nav-bar` kommer alltid tilbake på resultatsiden og etter sidelasting.
  - Raske gjentatte klikk på `Svar`, `Neste` eller vurderingsknapper hopper aldri over ubesvarte oppgaver, og maks én hovedvisning er synlig i `#mainContent` etter avbrudd eller `history.back()`.
  - Autolyd etter svar i Gloser og quiz er **av** som standard, og kan slås på med ett trykk uten å stjele tastaturfokus fra «Neste».
  - Null synlige feilmeldinger i konsoll og null knuste eller overlappende kort.

### 2. VGS II-elev på Chromebook (kun tastatur, 1366 × 768 px)

- **Mål:** Velge `VGS Spansk II`, kjøre Dagens quiz, Verb (for eksempel preteritum eller konjunktiv), en B1-lyttehistorie og besøke Eksamensverkstedet (`/eksamen/`).
- **Sabotasje:**
  - Legg bort musen etter innlasting; bruk kun `Tab`, `Enter`, `Space`, talltastene `1`–`4` og piltaster.
  - Hold `Enter` eller `Space` inne (repeat-tasting) for å se om appen hopper over neste oppgave ved et uhell.
  - Skriv spanske aksenter med langt trykk på `Shift` + bokstav (`á`, `ñ`, `ü`) og via den flyttbare aksentlinjen med piltastene.
  - Åpne Eksamensverkstedet, skriv kladd i stikkordarket, og prøv 15-sekunders egenopptak under Sensorsamtale, bytt deretter spørsmål og lukk panelet mens opptak pågår.
- **Akseptansekrav:**
  - `Enter` på tomt tekstfelt markerer ikke feil i Verb, Grammatikk, Nivåsjekk eller Dagens quiz, men ber eleven skrive et svar.
  - Holde inne `Enter` eller `Space` hopper aldri over flere oppgaver samtidig.
  - Fokus blir stående på «Neste»-knappen etter avgitt svar, også når godkjent ordlyd vises.
  - Resultatkort (bl.a. Grammatikk) viser aldri dupliserte handlingsknapper, og `/eksamen/` arver aktivt nivå når `?spor=` mangler.
  - Egenopptak i `/eksamen/` frigjør mikrofonen umiddelbart ved stopp, ved spørsmålsbytte og når detaljer eller fane lukkes.

### 3. Returnerende elev med skitten lagring og ustabilt nett

- **Mål:** Gjenoppta øving etter en eldre eller halvferdig økt, eksportere lokal sikkerhetskopi, slette data og importere tilbake, samt åpne en Kapittel-QR-lenke (`/#kapittel=...`).
- **Sabotasje:**
  - Simuler gammel `localStorage` eller delvis lagret økt før innlasting.
  - Slå av nettverket (offline) midt i en økt etter at forsiden er lastet inn, og slå det på igjen etterpå.
  - Eksporter sikkerhetskopi som JSON, verifiser at faktisk fil lastes ned uten feil (`download.failure() === null`) og inneholder lagret elevdata på disk (ikke bare grønn toast), nullstill alt, og importer den nedlastede filen via «Importer fremgang fra fil».
- **Akseptansekrav:**
  - Appen krasjer ikke på ukjente eller ødelagte felter i gammel lokal lagring.
  - Ingen nettleser-TTS brukes som reserve når lyd mangler eller nettet er nede; det vises en tydelig norsk melding i stedet.
  - Importert elevnavn, diagnose og øvingsfremgang kommer tilbake uten tap.

### 4. Travel spansklærer fem minutter før timen

- **Mål:** Gå fra `/laerer/` til elevforhåndsvisningen (`/?demo=laerer`), videre til `/undervisning/`, prøve en gratis time i Tavlemodus, låse opp med signert 14-dagers prøvekode (`SP123.*`), åpne `elev.html` og sjekke utskriftsvennlige HTML-ark samt Kapittel-QR.
- **Sabotasje:**
  - Søk med ukjent tekst i timekatalogen og bruk nullstill-knappen.
  - Veksle frem og tilbake i Tavlemodus med både klikk og piltaster (`ArrowRight`/`ArrowLeft`) og lukk med `Escape`.
  - Kontroller at eksempelsvar i Tavlemodus (Del 2 «2. Skriv») og norsk oversettelse ikke vises før lærer aktivt klikker vis-knappen, at deaktivert «Neste del →» på Del 5 visuelt ser deaktivert ut, og at norsk oversettelse som læreren slår på ikke lekker inn i elevsiden (`elev.html`).
- **Akseptansekrav:**
  - Alle steg fungerer både på bred skjerm og på mobil.
  - Ingen låst visning, ingen konsollfeil, og elevark/partnerkort holder seg på forventet sideformat.

---

## Mal for funnrapport

Bruk denne malen når en uavhengig runde finner feil:

- **Persona og skjermbredde:** (f.eks. Utålmodig 8.-klassing, 390 px)
- **Steg for å gjenskape:** (1, 2, 3...)
- **Hva som skjedde vs. hva som skulle skjedd:**
- **Alvorlighetsgrad:** Kritisk / Høy / Middels / Lav
- **Tekniske spor:** Konsollfeil, HTTP-feil (>= 400), skjermbilde
- **Hvilken generell regel eller invariant hindrer hele denne feilklassen fremover?** (fylles ut før rettelsen slås sammen)
