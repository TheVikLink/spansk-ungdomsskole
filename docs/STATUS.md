# Prosjektstatus – Spansk på 1-2-3

Sist oppdatert: 10. desember 2026
Kanonisk teknisk og operativ statusoversikt. Aktive oppgaver følges i [`TODO.md`](../TODO.md).

## Produkt- og arkitekturgrunnlag

Arbeidet bygger på den eiergodkjente **Via Negativa-splitten og forenklingen** ([`thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md`](../thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md)):

1. **To tydelige, frikoblede produkter på hvert sitt domene:**
   - **Spansk på 1-2-3 (`https://www.spansk123.no/`):** Ungdomsskoleapp for 8.–10. trinn (A0–A1), lærerside (`/laerer/`) og 46 undervisningstimer (`/undervisning/`) via Vercel-prosjektet `spansk123-www`.
   - **Spanskeksamen.no (`https://www.spanskeksamen.no/`):** 100 % statisk, frittstående eksamensverksted for 10. trinn muntlig og VGS Spansk I/II/III via Vercel-prosjektet `spanskeksamen-www` (`eksamen-site/`). Gamle `www.spansk123.no/eksamen/` videresender `301` hit med bevart `?spor=`.
2. **Ett-klikks elevlagring i egen Google Drive eller OneDrive og herdet offline-motor (`d9hp`):** Løser tvangswiping på skole-Chromebook og iPad helt uten elevdatabase, OAuth-app eller databehandleravtale via Chromebook File System Access API (`id: 'spansk123-backup'`, lagret filhåndtak i lokal IndexedDB `spansk123_cloud_backup_v1`), iPadOS Web Share-filstøtte (også med tilkoblet tastatur/styreflate), rolig 7-dagers Safari/iPadOS ITP-varsel, `QuotaExceededError`-vern i `localStorage`/lydnedlasting/`sw.js`, minnevennlig `blob.slice()` i `sw.js` og riktig `crossOrigin`-rekkefølge på lydavspillere.
3. **Null Express, null database og null runtime-avhengigheter (Jobs/Musk-forenkling 10. desember 2026):**
   - Tidligere Feide/OIDC/PostgreSQL-skolebackend er permanent arkivert i git-taggen **`archive/feide-backend-2026-12`**; repoet før Jobs/Musk-oppryddingen (inkludert gamle PDF-er, overvåkingsskript og død VGS/diktat/uttale-kode i `index.html`) er arkivert i **`archive/pre-jobs-musk-2026-12`**.
   - `www.spansk123.no` serveres nå 100 % statisk fra Vercel Edge CDN (`public/` bygget med `npm run build:vercel`, native redirects/rewrites/headers i `vercel.json`) med kun **2 avhengighetsfrie Vercel Node Functions**: `api/license.js` og `api/undervisning.js`.
   - `package.json` har **0 `dependencies`** og kun **1 `devDependencies`** (`@playwright/test`); Tailwind CLI og `vitest` er fjernet til fordel for ren CSS (`src/styles/app.css` -> `dist/app.css`, ~95 KB) og innebygd `node:test`.
   - Alle 184 forhåndsgenererte PDF-er (25,6 MB) er erstattet av utskrivbare `@media print` HTML-ark (`arbeidsark.html`, `partnerkort*.html`).
   - `index.html` er slanket fra 68 180 linjer (2,76 MB) til ~15 200 linjer (~1,2 MB) ved å fjerne skjult VGS-, diktat-, uttaleskole- og død spillkode og kun synkronisere 591 aktive ungdomsskolegloser og 3 kjernetider fra kanoniske datakilder.
4. **Modularisert kjerne og stram CI:** DOM-fri domenelogikk i `src/domain/`, strukturerte datakataloger i `src/data/`, `ARCHITECTURE.md`, `npm run check:fast`, `npm run doctor -- --json` og én samlet CI-workflow (`.github/workflows/ci.yml`, uten cron-overvåkingsstøy).

## Hva som er live og verifisert

| Område | Status | Viktig merknad |
| --- | --- | --- |
| **Ungdomsskoleappen (`https://www.spansk123.no/`)** | Forenklet og designløftet for 8.–10. trinn (A0–A1), fungerer med og uten nett | Enhetlig varm skandinavisk-spansk palett (`#fffdf7`, `#f5f2e8`, `#173a32`, `#9b401f`), ren 3-delt toppmeny (`Spansk på 1-2-3`, `Øv` / `Min fremgang`, rolig `Innstillinger`-knapp), navneløs 2-spors velkomstskjerm (`8. trinn (nybegynner)` og `9.–10. trinn`) med ett-klikks `Hent fremgang fra Drive eller OneDrive`, fersk-nybegynner førsteøkt i gloser, skjult `0 XP`-støy på dag 0, 4 balanserte snarveikort (2×2 på mobil) med SVG-ikoner (**Gloser**, **Verb** i 3 tider, **Grammatikk** med **Preposisjonsjakt**, **Lytting** med 5 A0–A1-historier) og enhetlig ukemål på **3 øvingsdager denne uka**. Bakoverkompatibel JSON-import migrerer eldre VGS-sikkerhetskopier ikke-destruktivt til `ungdomsskole` (`A1`). |
| **Spanskeksamen.no (`https://www.spanskeksamen.no/`)** | Statisk Edge CDN via `spanskeksamen-www` | Frittstående eksamensverksted med enhetlig 6-lenkers toppmeny (`Eksamensverksted`, `10. trinn`, `Verbbøyer`, `FSP6219`, `FSP6222`, `PSP5830`) på tvers av alle sider, `Es`-monogram-favicon, 3 rolige stegfaner for 10. trinn muntlig (`1. Oppgave og stikkord`, `2. Øv med sensor`, `3. Strategier og Svarløft`), 17 komplette VGS-sett (6 i `FSP6219`, 6 i `FSP6222` på ren A2, 5 i `PSP5830` på B1–B2), åpen **spansk verbbøyer** (`/verbboyer`, 78 verb × 13 tider), `/10-trinn`, `/fsp6219`, `/fsp6222`, `/psp5830`, dedikert B2B-side `/skole` (EHF), `/about`, `/contact`, `/privacy`, `/llms.txt`, `/sitemap.xml`, 1200×630 `/og-image.png`, streng CSP og cookiefri Vercel Web Analytics (`eksamen-analytics.js`). Lagrer kladder lokalt i `spansk123_exam_drafts_v1`. |
| **For ungdomsskolelærere og Kapittel-QR (`/laerer/`)** | Statisk uten innlogging | Elevapp-først overskrift, 1-klikks elevforhåndsvisning (`/?demo=laerer`), forhåndsvisningskort i Kapittel-QR-byggeren (`/#kapittel=<token>`), inngang til 46 undervisningstimer, direkte EHF-bestilling og flat årspris (`4 995 kr/år, uten mva.`, ingen automatisk fornyelse). |
| **46 undervisningstimer (`/undervisning/`)** | Lisenssikret via `api/undervisning.js` og `api/license.js` | 45-minutters ungdomsskoleopplegg med alle 4 gratis prøvetimer synlig over bretten, sammenleggbar skolekodeboks (`#licenseDisclosure`), enhetlige furugrønne knapper, gjenopprettet toppmeny på enkelttimer, kompakt verktøylinje (`Tavlemodus`, `Kopier elevlenke`, `Vis QR-kode`, `Skriv ut / elevside`-meny), MP3-lyd i tre hastigheter (`1x`, `0.75x`, `0.5x`) og utskrivbare `@media print` HTML-ark (`arbeidsark.html`, `partnerkort*.html`). 4 gratis prøvetimer + 42 timer låst opp med HMAC-signert skolekode eller tidsbegrenset 14-dagers prøvekode (`SP123.*` via `npm run license:create`), helt uten kontoer eller elevdatabase. |
| **Offentlige tillits- og søkeruter** | Statiske filer bygget av `scripts/build-vercel-public.mjs` | `/about`, `/contact`, `/privacy`, `/404.html`, `/besoksstatistikk.html`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `/favicon.ico`, 1200×630 `/og-image.png` og native Edge redirects/headers i `vercel.json`. |
| **Innholds- og lydautoritet** | Synkronisert og sjekket | `data/vocabulary-canonical-review.json` (`check:vocabulary`, 591 ungdomsskolegloser synkronisert til `index.html` av 1 227 kanoniske), `data/approved-word-audio.json` (`check:word-audio`, 604 aktive ungdomsskoleopptak inkl. 19 i `audio/uttale/refold-v1/`), `src/data/verbs.json` (78 verb × 13 tider for `Spanskeksamen.no`, 3 kjernetider i `index.html`) og `eksamen/exam-audio-manifest.json`. |
| **Kvalitetssikring og CI** | Rask lokal og CI-verifisering | `npm run check:fast` (103 enhets- og byggtester på ~2 sekunder), `npm run test:server`, `npm run test:browser` og én CI-workflow (`.github/workflows/ci.yml`). |

## Låst forretningsmodell og prioritering til juni 2027

Besluttet av eier 10. desember 2026 (tilpasset deltidsressurs på noen timer i uka og eksisterende Stripe-oppsett fra `hulltetteren.no`, sporet i [`TODO.md`](../TODO.md)):

1. **`spanskeksamen.no` er hovedmotoren (90 % av fokus frem til juni 2027):**
   - **Alltid gratis (SEO og deling):** `/verbboyer`, `Utvidede tider` (`?spor=tider`), åpne landingssider (`/10-trinn`, `/fsp6219`, `/fsp6222`, `/psp5830`) og **Oppgavesett 1 på hvert spor**. Hele verkstedet holdes åpent i vintertest (desember–februar) før betalingsporten skrus på 1. mars 2027.
   - **Innholdsløft (`xsfa.2`):** VGS Spansk I (`FSP6219`) og VGS Spansk II (`FSP6222`) er utvidet fra 3 til 6 komplette sett hver (17 VGS-sett totalt). Gjenstår kun varm oppfølging med den aktive VGS-testeren og 10–15 varme e-poster til private VGS-er / privatistskoler i januar før betalingsporten skrus på.
   - **Betalt Eksamenspass (senest 1. mars 2027 via Stripe Checkout, engangsbetaling uten brukerdatabase):**
     - **10. trinn muntlig:** `299 kr` (oppgave 2–6, alle 26+ sensorspørsmål, stikkordbygger, samtalestrategier og Svarløft; oppgave 1 alltid gratis).
     - **VGS Spansk I, II og III samlet:** `499 kr` (én Stripe-SKU, men tekstmessig innrammet på elevens fagkode — f.eks. «Eksamenspass VGS Spansk II (FSP6222) — engangsbeløp 499 kr, inkluderer Spansk I og III til repetisjon» — tilgang til alle sett 2+ til 1. august 2027).
     - **Skolelisens `spanskeksamen.no` (`/skole`):** `4 995 kr/år` per skole / ett studiested (`uten mva.`, ingen automatisk fornyelse, EHF og skolekode samme dag); eget tilbud for privatistkjeder / flere studiesteder. Holdes utenfor B2C-toppmeny og betalingsflyt (lenket nøkternt fra `#for-spansklaereren` og bunntekst).
   - **Teknisk og juridisk krav før lansering:** Betalte sett (sett 2+) serveres via lett serverless-funksjon i `eksamen-site/api/` (Stripe REST API uten tunge avhengigheter), med umiddelbar opplåsing via signert `HttpOnly`-cookie ved retur fra Stripe, kopierbar tilgangslenke på kvitteringssiden og enkel mobil-til-PC-gjenoppretting via e-post/kvitteringsnummer mot Stripe API (ingen ny e-posttjeneste i v1). Bruk raust aktiveringstak (f.eks. 8 aktiveringer) eller enkel miljøvariabel-blokkliste for sesjons-ID i stedet for strengt 3-enheters tak, og aktiver Apple Pay + Google Pay + kort (pluss Vipps kun dersom støttet på Stripe-kontoen). Krev kort skriftlig personvern-, mindreårig- og angrerettsvurdering samt oppdatert `/privacy` før lansering (jf. `AGENTS.md`), pluss mva-avklaring med regnskapsfører for hele Oversikt AS samlet (inkludert `hulltetteren.no`) mot 50 000 kr-grensen.
2. **`spansk123.no` på autopilot frem til april 2027 (~0 timer/uke):**
   - Ingen betalingsmur på elevappen og ingen kalde e-postrunder til offentlige ungdomsskoler. Skolelisensen på `/laerer/` og `/undervisning/` er ryddet til én flat årspris (`4 995 kr/år` per ungdomsskole, uten mva., ingen elevtelling, ingen automatisk fornyelse, direkte EHF-bestilling). Fra våren 2027 inngår 10. trinn muntlig på `spanskeksamen.no` i samme ungdomsskolelisens når porten er på plass.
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

- **Arkitektur, oppgaver og agentregler:** [`AGENTS.md`](../AGENTS.md), [`ARCHITECTURE.md`](../ARCHITECTURE.md) og [`TODO.md`](../TODO.md)
- **Via Negativa-splitt og 1-klikks Drive/OneDrive-plan:** [`thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md`](../thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md)
- **Salgs-, GTM- og markedsføringspakke:** [`docs/salg/forste-skolepakke.md`](salg/forste-skolepakke.md), [`docs/salg/go-to-market-strategi-2026-11-24.md`](salg/go-to-market-strategi-2026-11-24.md) og [`docs/salg/laerer-forst-kampanje-2026-12.md`](salg/laerer-forst-kampanje-2026-12.md)
