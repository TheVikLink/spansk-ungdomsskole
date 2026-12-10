# Prosjektstatus – Spansk på 1-2-3

Sist oppdatert: 10. desember 2026
Kanonisk teknisk og operativ statusoversikt. Detaljerte oppgaver følges i Beads (`bd --no-daemon ready --json`).

## Produkt- og arkitekturgrunnlag

Arbeidet bygger på den eiergodkjente **Via Negativa-splitten og forenklingen** ([`thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md`](../thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md), Beads `spansk-ungdomsskole-1y49`):

1. **To tydelige, frikoblede produkter på hvert sitt domene:**
   - **Spansk på 1-2-3 (`https://www.spansk123.no/`):** Ungdomsskoleapp for 8.–10. trinn (A0–A1), lærerside (`/laerer/`) og 46 undervisningstimer (`/undervisning/`) via Vercel-prosjektet `spansk123-www`.
   - **Spanskeksamen.no (`https://www.spanskeksamen.no/`):** 100 % statisk, frittstående eksamensverksted for 10. trinn muntlig og VGS Spansk I/II/III via Vercel-prosjektet `spanskeksamen-www` (`eksamen-site/`). Gamle `www.spansk123.no/eksamen/` videresender `301` hit med bevart `?spor=`.
2. **Ett-klikks elevlagring i egen Google Drive eller OneDrive og herdet offline-motor (`d9hp`):** Løser tvangswiping på skole-Chromebook og iPad helt uten elevdatabase, OAuth-app eller databehandleravtale via Chromebook File System Access API (`id: 'spansk123-backup'`, lagret filhåndtak i lokal IndexedDB `spansk123_cloud_backup_v1`), iPadOS Web Share-filstøtte (også med tilkoblet tastatur/styreflate), rolig 7-dagers Safari/iPadOS ITP-varsel, `QuotaExceededError`-vern i `localStorage`/lydnedlasting/`sw.js`, minnevennlig `blob.slice()` i `sw.js` og riktig `crossOrigin`-rekkefølge på lydavspillere.
3. **Null database og minimal serverflate (Steg 3A):** Hele den tidligere Feide/OIDC/PostgreSQL-skolebackenden er permanent arkivert i git-taggen **`archive/feide-backend-2026-12`** og fjernet fra `main`. `server/` inneholder nå kun 5 små filer (`vercel-app.js`, `agent-readiness.js`, `undervisning-access.js`, `rate-limit.js`, `local-static-assets.js`), med kun `express` som produksjonsavhengighet. Gamle `/school`- og `/skole`-stier videresender `301` til `/laerer/`.
4. **Modularisert kjerne og AI-agent-ergonomi:** DOM-fri domenelogikk i `src/domain/`, strukturerte datakataloger i `src/data/`, `ARCHITECTURE.md`, `npm run check:fast` og `npm run doctor -- --json`.

## Hva som er live og verifisert

| Område | Status | Viktig merknad |
| --- | --- | --- |
| **Ungdomsskoleappen (`https://www.spansk123.no/`)** | Live, forenklet for 8.–10. trinn (A0–A1), fungerer med og uten nett | 2-faners toppmeny (`Øv`, `Min fremgang`, pluss `For lærere` og `Innstillinger`), 2-spors velkomstskjerm (`8. trinn (nybegynner)` A0 og `9.–10. trinn` A1) med ett-klikks `Hent fremgang fra Google Drive eller OneDrive`, anbefalt læringsfeed og 5 snarveikort på `Øv`: **Gloser** (A0–A1 med SM-2, ferievern/backlog-skjold og godkjent enkeltordlyd av som standard), **Verb** (3 ungdomsskoletider: presens, nær fremtid `ir a` og presens perfektum), **Grammatikk** (A0–A1), **Lytting** (A0–A1 lyttehistorier) og **Preposisjonsjakt**. Samlet `Min fremgang`-side med 1-klikks Drive/OneDrive-kort, ukens øving, utskrivbart mestringskort og 4 oversiktskort. Bakoverkompatibel JSON-import migrerer eldre VGS-sikkerhetskopier ikke-destruktivt til `ungdomsskole` (`A1`). |
| **Spanskeksamen.no (`https://www.spanskeksamen.no/`)** | Live på eget domene (statisk Edge CDN via `spanskeksamen-www`) | Frittstående eksamensverksted (`spanskeksamen.no` -> 308 -> `www`, og `www.spansk123.no/eksamen/`, `/fsp6219`, `/fsp6222`, `/psp5830`, `/verbboyer` -> 301 -> `www.spanskeksamen.no`), med egne åpne SEO-landingssider (`/fsp6219`, `/fsp6222`, `/psp5830`), interaktiv **spansk verbbøyer** (`/verbboyer`, 78 verb × 13 tider), `/about`, `/contact`, `/privacy`, `/llms.txt`, `/sitemap.xml`, 1200×630 `/og-image.png`, streng CSP og personvernsikret, cookiefri Vercel Web Analytics (`eksamen-analytics.js`, klargjort i kode, aktiveres i Vercel Dashboard). Dekker 10. trinn muntlig (6 oppgaver, 26 innspilte sensorspørsmål, stikkordbygger, samtalestrategier med 4 kategorier og 6 situasjonsøvinger, Svarløft), VGS Spansk I (`FSP6219`, 3 sett), VGS Spansk II (`FSP6222`, 3 sett) og VGS Spansk III (`PSP5830`, 5 sett) — alle 11 VGS-sett med sammenhengende Del 1B-luketekst, Udir-notis og tre-nivås Svarløft, 4 regionale lytteopptak og Utvidede tider (5 kategorier). Lagrer kladder lokalt i `spansk123_exam_drafts_v1`. |
| **For ungdomsskolelærere og Kapittel-QR (`/laerer/`)** | Live uten innlogging | Rendyrket for 8.–10. trinn: 1-klikks elevforhåndsvisning (`/?demo=laerer`), inngang til 46 undervisningstimer, budsjett- og EHF-grunnlag for skolekode, og lokal Kapittel-QR-bygger (`/#kapittel=<token>`). |
| **46 undervisningstimer (`/undervisning/`)** | Live, lisenssikret med tilstandsløs skolekode | 45-minutters ungdomsskoleopplegg med separat lærerside og elevside, Tavlemodus med nedtellingstimer og piltaststyring, gloseøkt, skriving med aksentlinje, MP3-lyd i tre hastigheter (`1x`, `0.75x`, `0.5x`), elevark (PDF) og A/B-partnerkort (PDF). 4 gratis prøvetimer + 42 timer låst opp med HMAC-signert skolekode (`SP123.*` via `server/undervisning-access.js`, demokode `SPANSK2026`), helt uten kontoer eller elevdatabase. |
| **Offentlige tillits- og søkeruter** | Live i `server/agent-readiness.js` og `server/vercel-app.js` | `/about`, `/contact`, `/privacy`, `/besoksstatistikk.html`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, 1200×630 `/og-image.png`, `Accept: text/markdown` og personvernsikret Vercel Web Analytics på `/` og `/undervisning/`. |
| **Innholds- og lydautoritet** | Synkronisert og sjekket | `data/vocabulary-canonical-review.json` (`check:vocabulary`), `data/approved-word-audio.json` (`check:word-audio`), `data/pronunciation-refold.json` (`check:pronunciation`) og `eksamen/exam-audio-manifest.json`. Alle kanoniske data beholdes intakte i repoet. |
| **Kvalitetssikring og overvåking** | 4-lags testdekning + daglig overvåking | `npm run test:chaos`, `npm run test:prod-pulse` (6t), `npm run test:canary`, `living-local-cohort.yml` (daglig), `daily-health-check.yml` (daglig morgenrapport på Gmail for både `www.spansk123.no` og `www.spanskeksamen.no`), `npm run test:server` og `npm run test:all`. |

## Låst forretningsmodell og prioritering til juni 2027

Besluttet av eier 10. desember 2026 (Beads-epik `spansk-ungdomsskole-xsfa`, tilpasset deltidsressurs på noen timer i uka og eksisterende Stripe-oppsett fra `hulltetteren.no`):

1. **`spanskeksamen.no` er hovedmotoren (90 % av fokus frem til juni 2027):**
   - **Alltid gratis (SEO og deling):** `/verbboyer`, åpne fagkodesider (`/fsp6219`, `/fsp6222`, `/psp5830`) og **Oppgavesett 1 på hvert spor**. Hele verkstedet holdes åpent for testing i desember og januar mens innholdet utvides (uten å love at alle sett forblir gratis).
   - **Innholdsløft i januar:** Utvid VGS Spansk I (`FSP6219`) og VGS Spansk II (`FSP6222`) fra 3 til 5–6 komplette sett før betalingsporten skrus på.
   - **Betalt Eksamenspass (senest 1. mars 2027 via Stripe Checkout, engangsbetaling uten brukerdatabase):**
     - **10. trinn muntlig:** `249 kr` (sett 2–6, alle 26+ sensorspørsmål, stikkordbygger, samtalestrategier og Svarløft).
     - **VGS Spansk I, II og III samlet:** `449 kr` (alle sett 2+ på alle tre VGS-nivåer).
     - **Skolelisens `spanskeksamen.no`:** `4 995 kr/år` (EHF og skolekode; passivt valg på siden, pitches kun varmt mot private VGS-er og privatistaktører).
   - **Teknisk og juridisk krav før lansering:** Betalte sett (sett 2+) serveres via lett serverless-funksjon i `eksamen-site/api/` (Stripe REST API uten tunge avhengigheter), med umiddelbar opplåsing via signert `HttpOnly`-cookie ved retur fra Stripe og aktiveringstak på gjenopprettingslenke mot deling. Krev kort skriftlig personvern-, mindreårig- og angrerettsvurdering samt oppdatert `/privacy` før lansering (jf. `AGENTS.md`), pluss mva-avklaring med regnskapsfører mot 50 000 kr-grensen.
2. **`spansk123.no` på autopilot frem til april 2027 (~0 timer/uke):**
   - Ingen betalingsmur på elevappen og ingen kalde e-postrunder til offentlige ungdomsskoler. Dagens passive skolelisens på `/undervisning/` (`4 995 kr/år`, EHF) blir stående. Hvis en ungdomsskole kjøper skolelisens til våren, kan 10. trinn muntlig på `spanskeksamen.no` inkluderes i samme pakke når porten er på plass.
3. **Evalueringsregel 20. juni 2027:**
   - Under `15 000 kr` i vår: ikke bygg nye storfunksjoner, la Stripe-kassa stå passivt.
   - `15 000–50 000 kr`: bevist betalingsvilje; invester videre i SEO og innhold før høsteksamen.
   - Over `50 000 kr`: mva-registrering for Oversikt AS og full satsing videre.

## Arkivert Feide-skolebackend

Den tidligere Feide/OIDC/PostgreSQL-skoleløsningen (inkludert `docs/feide/`, `server/migrations/`, `server/journal-migrations/`, `docker-compose.school.yml`, `tests/server/school-*.test.mjs` og `living-feide-student.yml`) er permanent bevart i git-taggen **`archive/feide-backend-2026-12`**. Ved behov kan den hentes tilbake i en egen gren med `git checkout -b feide-restore archive/feide-backend-2026-12`.

## Gjenstående prioriterte oppgaver

1. **Faglig gjennomlytting av lyd (`4or0`):** Spansklærer/produkteier kontrollerer valgte lydopptak mot manus og på fysisk skoleutstyr før bruk med elever.
2. **Chromebook-verifisering (`q4bg`):** Bekreft 1-klikks Google Drive-lagring på fysisk skole-Chromebook etter 20. desember.

## Viktige pekere

- **Arkitektur og agentregler:** [`AGENTS.md`](../AGENTS.md) og [`ARCHITECTURE.md`](../ARCHITECTURE.md)
- **Via Negativa-splitt og 1-klikks Drive/OneDrive-plan:** [`thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md`](../thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md)
- **Salgs-, GTM- og markedsføringspakke:** [`docs/salg/forste-skolepakke.md`](salg/forste-skolepakke.md), [`docs/salg/go-to-market-strategi-2026-11-24.md`](salg/go-to-market-strategi-2026-11-24.md) og [`docs/salg/laerer-forst-kampanje-2026-12.md`](salg/laerer-forst-kampanje-2026-12.md)
