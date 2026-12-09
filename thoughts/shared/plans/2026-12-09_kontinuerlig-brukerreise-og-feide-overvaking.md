# Kontinuerlig brukerreise- og Feide-overvåking med Gmail-varsling

Beads: `spansk-ungdomsskole-o7jf`
Dato: 9. desember 2026

## Mål

Etablere systematisk, kontinuerlig testing over tid for både den åpne lokal-først-appen på `https://www.spansk123.no` (uten e-postinnlogging) og den Feide-innloggede skoleløsningen på `https://app.spansk123.no` og lokal PostgreSQL 17, inspirert av Hulltetterens daglige cron-oppsett, men med e-postvarsling til Gmail i stedet for Slack.

## Avgrensning og prinsipper

- **Ingen e-postkontoer for lokal kohort:** `www.spansk123.no` lagrer all elevprogresjon i `localStorage` og `spansk123_export_v1`. Derfor lagrer og gjenopptar GitHub Actions hver personas syntetiske nettlesertilstand via **rullende GitHub Actions Artifacts** (90 dagers oppbevaring, ingen commits på `main`).
- **Null analysestøy og null elevdata:** Alle kjøringer mot `www.spansk123.no` sender `DNT: 1` og `Sec-GPC: 1` og feiler hardt dersom `/_vercel/insights/` kalles. Alle personaer og Feide-kjøringer er 100 % syntetiske.
- **Ingen svekking av sikkerhet eller MFA:** Daglig ekte Feide-kanari bruker eksisterende syntetisk Feide-testelev (elevrollen krever ikke MFA i `server/app.js`, mens lærer/admin beholder påkrevd MFA). Tosidig lærer + elev + retensjon-sløyfe kjøres nattlig i CI mot ekte PostgreSQL 17 og lokal OIDC-provider.
- **Unngå 20-forsøksgrensen i Feide-staging:** `server/app.js` har maks 20 forsøk per `(assignment_id, student_id, question_id)`. Kanari-skriptet velger derfor automatisk neste tilgjengelige oppgave med lavest `attempt`-tall på tvers av elevens publiserte lekser (og hopper pent over innsending med tydelig journalnotat dersom alle eksisterende oppgaver i staging-banken nærmer seg grensen, uten å lage falsk feil på friske lesesjekker — men varsler når under 5 forsøk gjenstår).
- **Gmail SMTP uten nye npm-avhengigheter:** `scripts/monitoring/notify-email.mjs` bruker ren Node.js (`node:tls`/`node:net`, støtter implicit TLS på port 465 og STARTTLS på port 587) mot `smtp.gmail.com` (App Password) eller valgfri SMTP-tjener. Hopper pent over varsling dersom `SMTP_USER`/`SMTP_PASS` ikke er konfigurert ennå.
- **Typografi og lydvakter:** Gjenbruk eksisterende runtime-vakter (null nettleser-TTS, null U+00B7, autolyd av som standard, null konsoll-/side-/HTTP-feil).

## Leveranser

1. **Felles overvåkings- og e-postmoduler (`scripts/monitoring/`):**
   - `monitoring-utils.mjs`: argumentparser, hemmelighetsredaksjon (`redactSecrets`), URL-sanitering, runtime-innsamling (konsoll, `pageerror`, HTTP >= 400, 0 TTS, 0 U+00B7, 0 `/_vercel/insights/`), horisontal overflow-sjekk.
   - `notify-email.mjs`: ren Node.js SMTP-klient (TLS/STARTTLS, UTF-8 MIME tekst+HTML, CLI + modul) med formaterere for feilvarsler og daglig morgenrapport.
2. **Levende lokal-kohort (`scripts/monitoring/living-local-cohort.mjs` + `living-local-cohort-helpers.mjs` + `.github/workflows/living-local-cohort.yml`):**
   - 6 faste syntetiske personaer: `ungdomsskole-daglig`, `vgs-eksamen`, `ukentlig-retur` (mandager UTC), `mobil-kaos`, `backup-migrering`, `laerer-uten-feide`.
   - Rullende tilstand per persona (`storageState.json`, `export-latest.json`, `meta.json`) lastet ned fra siste grønne GitHub Actions-artifakt og lastet opp igjen etter kjøring (90 dagers oppbevaring).
   - Frossen eldre eksport-fixture (`tests/fixtures/legacy-export-v1.json`) for å kontrollere bakoverkompatibel import over måneder.
   - Anti-falsk-grønn progresjonskontroll, dagsjournal og helsides skjermbilder.
3. **Levende Feide-elev på staging (`scripts/monitoring/living-feide-student.mjs` + `living-feide-helpers.mjs` + `.github/workflows/living-feide-student.yml`):**
   - Kjører daglig kl. 05:30 UTC mot `https://app.spansk123.no` (eller lokal OIDC-testserver ved lokal verifisering).
   - Verifiserer `/healthz`, negativ `401` før innlogging, ekte Feide-innlogging (`Feide testbrukere`), `/?school=start` + lokal lagringssameksistens, `/school` (`Mine lekser`), ekte lydavspilling, 1–2 roterende besvarelser (inkludert aksentknapp og råtekst-kanari), elevens egen dataeksport (`POST /api/me/export` med 0 råtekst), og full lokal + Feide-utlogging med `401`-bekreftelse etterpå.
4. **Fler-dagers Feide-skole-kanari for CI (`tests/school-multi-day-canary.spec.js`) + utvidet `nightly-chaos.yml`:**
   - Utvider `nightly-chaos.yml` med egen PostgreSQL 17-jobb (`services: postgres:17`) som kjører `test:school:postgres`, `test:school:postgres:ui`, `school-homework-loop.spec.js`, `school-login-logout.spec.js`, `school-offline-answer.spec.js` og den nye fler-dagers skole-kanarien, pluss Gmail-varsling ved feil.
5. **Oppgradert `prod-pulse.yml` + ny `daily-health-check.yml` + driftsdokumentasjon (`docs/qa/kontinuerlig-overvaking.md`):**
   - `prod-pulse.yml` legger på staging `/healthz`-sjekk og Gmail-varsel ved feil.
   - `daily-health-check.yml` sender daglig morgenrapport på e-post kl. 06:30 UTC (oppetid `www` + `app /healthz`, siste Vercel-deploy for `spansk123-www`, og status fra siste kjøringer av Prod Pulse, Nightly, Living Feide og Living Local Cohort).
   - Komplett oppsettguide for GitHub Secrets (Gmail App Password, `FEIDE_CANARY_USERNAME`/`FEIDE_CANARY_PASSWORD`, valgfri `VERCEL_TOKEN`) og manuelle CLI-kommandoer.

## Verifisering

1. Enhetstester (`node --test tests/monitoring-*.test.mjs`): SMTP-klient mot lokal TCP-mock (UTF-8, autentisering, dot-stuffing, feilhåndtering, redaksjon), kohort-planlegger/rotering/anti-falsk-grønn, Feide-oppgavevelger (inkl. 20-forsøksgrense og advarselsterskel), og e-postformatering (null `U+00B7`).
2. Reell Chromium-verifisering av `living-local-cohort.mjs` mot lokal app-server: full kjøring Dag 1 (kald start, alle 6 personaer med `--force-all`) etterfulgt av Dag 2 (gjenopptak fra lagret tilstand + `backup-migrering` med frossen eksport), med 0 konsoll-/HTTP-/TTS-/overflow-feil.
3. Reell Chromium-verifisering av `living-feide-student.mjs` mot lokal OIDC + PGlite-skoleserver (samt `--dry-check-config` i Feide-modus).
4. Reell kjøring av `tests/school-multi-day-canary.spec.js`.
5. `git diff --check` og sjekk at ingen eksisterende urelaterte endringer i arbeidskopien er berørt.
