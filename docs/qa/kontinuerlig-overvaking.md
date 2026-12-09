# Kontinuerlig overvåking av brukerreiser og Feide-elever

Spansk på 1-2-3 kjører fem faste GitHub Actions-jobber for å overvåke både den åpne lokal-først-appen på `https://www.spansk123.no` (uten e-postinnlogging) og Feide-skoleløsningen på `https://app.spansk123.no` over dager, uker og deploys. Alle feilvarsler og daglig morgenrapport sendes direkte på e-post til Gmail via SMTP (ingen Slack-avhengighet).

## Oversikt over cron-jobbene

| Workflow | Tidspunkt (UTC) | Mål | Hva jobben overvåker |
| --- | --- | --- | --- |
| [prod-pulse.yml](../../.github/workflows/prod-pulse.yml) | Hver 6. time (`17 */6 * * *`) | `www.spansk123.no` og `app.spansk123.no/healthz` | Statsløs brukerreise, SW/`APP_BUILD`-match, godkjent ordlyd, 0 `/_vercel/insights/`-støy og staging-helse |
| [nightly-chaos.yml](../../.github/workflows/nightly-chaos.yml) | Kl. 03:30 (`30 3 * * *`) | Lokal app, lokal OIDC og PostgreSQL 17 | Tilfeldig kaos, 14-dagers lokal kanari, elevreiser, fler-dagers Feide-skole-kanari (`tests/school-multi-day-canary.spec.js`) og native PG 17-verifisering |
| [living-feide-student.yml](../../.github/workflows/living-feide-student.yml) | Kl. 05:30 (`30 5 * * *`) | `https://app.spansk123.no` | Daglig ekte Feide-testelev: `/healthz`, innlogging via `Feide testbrukere`, `/?school=start`-sameksistens, `Mine lekser`, lyttefil, roterende oppgavesvar, elevdataeksport uten råtekst og to-stegs utlogging |
| [living-local-cohort.yml](../../.github/workflows/living-local-cohort.yml) | Kl. 06:00 (`0 6 * * *`) | `https://www.spansk123.no` | 6 faste lokale personaer med rullende tilstand over 90 dager (GitHub Actions Artifacts), ekte progresjon, bakoverkompatibel arkivimport og skjermbilder |
| [daily-health-check.yml](../../.github/workflows/daily-health-check.yml) | Kl. 06:30 (`30 6 * * *`) | `www`, `app`, Vercel og GitHub Actions | Samlet morgenrapport på e-post (oppetid, siste deploy, status fra alle overvåkingsjobber og eventuelt varsel om lav leksebank-kapasitet i staging) |

---

## De 6 lokale testprofilene (`living-local-cohort.yml`)

Fordi `www.spansk123.no` ikke har e-postinnlogging, bæres hver profils nettlesertilstand (`localStorage` og siste `spansk123_export_v1`) videre mellom daglige kjøringer gjennom rullende GitHub Actions Artifacts (`living-local-cohort-state`, 90 dagers oppbevaring).

| Profil-ID | Skjerm | Rytme | Hva profilen overvåker |
| --- | --- | --- | --- |
| `ungdomsskole-daglig` | Desktop (`1366×768`) | Daglig | A0/A1-start + nivåsjekk dag 1, daglig Dagens quiz, Gloser (SM-2 + ordlyd), Verb, Grammatikk og målbar progresjon i `Mitt nivå` |
| `vgs-eksamen` | Desktop (`1366×768`) | Daglig | `VGS II`-spor, Dagens quiz, Verb, forhåndsinnspilt lyttehistorie, nivåarv til `/eksamen/` uten `?spor=` og vedvarende eksamenskladd |
| `ukentlig-retur` | Desktop (`1366×768`) | Mandager (UTC) | Retur etter 7 ekte dager, forfalte SM-2-repetisjoner og utløpt 7-dagers Kapittel-QR-fokus |
| `mobil-kaos` | Mobil (`390×844`) | Daglig | Bevisste feilsvar, spam-klikk på Neste, fane-bytte og `F5` midt i økt, skjult footer under økt og null horisontal rulling |
| `backup-migrering` | Mobil (`390×844`) | Daglig | Ekte `spansk123_export_v1` nedlasting, sletting og import tilbake. På mandager importeres i tillegg den frosne eldre eksporten i `tests/fixtures/legacy-export-v1.json` |
| `laerer-uten-feide` | Desktop (`1366×768`) | Daglig | Kapittel-QR-bygger på `/laerer/`, elevforhåndsvisning (`/?demo=laerer`), `/undervisning/` Tavlemodus (skjulte eksempelsvar, piltaster og `Escape`), `elev.html` og PDF (`HTTP 200`) |

Alle kjøringer sender `DNT: 1` og `Sec-GPC: 1` og feiler dersom `/_vercel/insights/` kalles, slik at syntetisk overvåking aldri påvirker besøksstatistikken.

---

## Daglig Feide-elev på staging (`living-feide-student.yml`)

- Kjører mot `https://app.spansk123.no` med eksisterende syntetisk Feide-testelev fra `Feide testbrukere` (elevrollen krever ikke MFA i `server/app.js`, mens lærer- og administrator-MFA forblir uendret og streng).
- **`server/app.js` tillater maks 20 forsøk per oppgave per elev.** Skriptet bruker `selectNextBankQuestion` for å velge den oppgaven i elevens publiserte leksebank med lavest antall tidligere forsøk (med sikkerhetsmargin før 20), og flagger `lowCapacityWarning` i morgenrapporten når færre enn 5 forsøk gjenstår.
- **Anbefaling i staging-klassen:** Publiser 8–12 syntetiske lekser fordelt på ordforråd, grammatikk, verb og lytting (gjerne 10–20 oppgaver per lekse) til den syntetiske testklassen i staging. Da har den daglige Feide-kanarien kapasitet for mange måneder og år fremover.

---

## Oppsett av hemmeligheter i GitHub (ca. 3 minutter)

Gå til **Settings -> Secrets and variables -> Actions** i GitHub-repoet og legg til under **Repository secrets**:

### 1. Gmail-varsling (påkrevd for feilvarsler og morgenrapport)

1. Sørg for at totrinnsbekreftelse (2FA) er aktivert på Google-kontoen din (`olevik91@gmail.com`).
2. Gå til **Google-konto -> Sikkerhet -> App-passord** og opprett et nytt app-passord kalt for eksempel `Spansk123 GitHub Actions` (16 tegn).
3. Legg inn følgende secrets i GitHub:

| Navn | Verdi | Påkrevd |
| --- | --- | --- |
| `SMTP_USER` | `olevik91@gmail.com` | Ja (for Gmail) |
| `SMTP_PASS` | 16-tegns Google App-passord (mellomrom fjernes automatisk) | Ja (for Gmail) |
| `ALERT_EMAIL_TO` | Mottakeradresse (standard er `SMTP_USER` hvis utelatt) | Nei |
| `SMTP_HOST` | Standard er `smtp.gmail.com` (kan settes til f.eks. Domene.no SMTP) | Nei |
| `SMTP_PORT` | Standard er `465` (TLS). Port `587` bruker automatisk STARTTLS | Nei |
| `ALERT_EMAIL_FROM` | Standard er `Spansk på 1-2-3 Overvåking <SMTP_USER>` | Nei |

### 2. Daglig levende Feide-elev på staging

| Navn | Verdi | Påkrevd |
| --- | --- | --- |
| `FEIDE_CANARY_USERNAME` | Brukernavn for syntetisk Feide-testelev (f.eks. eksisterende `andreas123elev`) | Ja (for `living-feide-student.yml`) |
| `FEIDE_CANARY_PASSWORD` | Passord for syntetisk Feide-testelev | Ja (for `living-feide-student.yml`) |

Valgfrie **Repository variables**:
- `FEIDE_CANARY_ORG`: Standard `Feide testbrukere`
- `FEIDE_CANARY_SCHOOL`: Delstreng for skolenavn dersom testeleven tilhører flere syntetiske skoler i staging

### 3. Valgfri Vercel-status i morgenrapporten

| Navn | Verdi | Påkrevd |
| --- | --- | --- |
| `VERCEL_TOKEN` | Vercel API-token (brukes lesende for deploy-status i morgenrapporten) | Nei |

---

## Manuell kjøring og lokal testing

Sjekk konfigurasjon uten å åpne nettleser:

```bash
npm run monitor:local-cohort -- --dry-check-config
npm run monitor:feide-canary -- --dry-check-config
```

Kjør én lokal persona mot produksjon (uten å sende e-post):

```bash
npm run monitor:local-cohort -- --target https://www.spansk123.no --persona mobil-kaos
```

Kjør alle 6 lokale personaer lokalt (inkludert mandagsprofilen og arkivimport):

```bash
npm run monitor:local-cohort -- --target https://www.spansk123.no --force-all
```

Test Gmail SMTP-oppsettet med en tørrkjøring eller faktisk test-epost:

```bash
SMTP_USER=olevik91@gmail.com SMTP_PASS="<app-passord>" \
  npm run monitor:email -- --kind alert --title "Testvarsel" --summary "Verifisering av Gmail SMTP fra lokal maskin" --dry-run
```

Kjør den fler-dagers Feide-skole-kanarien lokalt:

```bash
npm run test:school-canary
```
