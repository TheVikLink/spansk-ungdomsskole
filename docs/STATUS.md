# Prosjektstatus – Spansk på 1-2-3

Sist oppdatert: 7. desember 2026
Kanonisk teknisk og operativ statusoversikt. Detaljerte oppgaver følges i Beads (`bd --no-daemon ready --json`).

## Produkt- og arkitekturgrunnlag

Arbeidet følger den eiergodkjente **firetrinns moderniserings- og produktforeningsplanen** ([`thoughts/shared/plans/2026-11-24_four-move-modernization-plan.md`](../thoughts/shared/plans/2026-11-24_four-move-modernization-plan.md), Beads `spansk-ungdomsskole-oku4`):

1. **Repo- og dokumentasjonshygiene:** Samlet status i dette dokumentet, ren `.gitignore` og maksimalt 3 aktive Beads-saker i `in_progress`.
2. **Skolelanseringens gjenopprettingsmodell (Valg 2B):** To-database-runtime (`appPool` + `journalPool`) med manuell logisk gjenopprettingsrutine (`pg_dump` -> lokal `verifyRestoredSchoolDatabase` -> import i PostgreSQL 17.12).
3. **Modularisert kjerne og AI-agent-ergonomi:** DOM-fri domenelogikk i `src/domain/`, strukturerte datakataloger i `src/data/`, `ARCHITECTURE.md`, `npm run check:fast` og `npm run doctor -- --json`.
4. **Samordnet klasseroms- og skoleprodukt:** Læringsfeed uten støy på Start, 46 undervisningstimer koblet til leksetildeling, og Feide-skolemodus med in-memory retting av skrivesvar (null lagring av råtekst) og batch-godkjenning.

## Hva som er ferdig og verifisert lokalt

| Område | Status | Viktig merknad |
| --- | --- | --- |
| **Lokal grunnapp (`/`)** | Fungerer med og uten nett | Forenklet 3-faners elevmeny (`Øv`, `Utforsk`, `Mitt nivå`), `Nivå`-pille (`Ungdomsskole`, `VGS I`, `VGS II`) og dempet `For lærere`-inngang; 1-klikks 4-spors trinnstart (`spansk123_starterBand`), valgfri trestegs adaptiv nivåsjekk (A0–B1, 20 katalogspørsmål, ikke-destruktiv `placementBaseline`), trelags læringsfeed (Lag 1 Feide + lokalt QR-lærerfokus, Lag 2 CEFR-frontlinje med A1-foran-A0 og automatisk hulltetting, Lag 3 kontekstuelt VGS `Eksamensverkstedet`-kort), Dagens quiz (A0–B1), nivåførst `Mitt nivå` (båndvelger `A0–A1` / `A2` / `B1`, skille mellom ekte mestring og antatt grunnlag, ensartet `0–5` fremgangsdelta og 80 % nivåoppgraderingsforslag), 823 standardgloser (591 A0–A1, 97 A2, 135 B1) med flertydige `es-no`-svar + automatisk «Betyr også»-linje, SM-2 og 827 godkjente enkeltordopptak (autolyd av som standard med ett-klikks bryter), 50 verb (34 A1, 7 A2, 9 B1; 12 verbtider), 20 grammatikktemaer (minst 5 oppgaver per publisert A0/A1-mikroferdighet), 8 leksjoner, Kunnskapskart med 86 ferdigheter, 9 lyttehistorier (A0–B1), 5 diktater, Refold-uttaleskole (62 opptak), Madrigal-forhåndsvisning, ukentlig mestringskort, direkte hash-ruting, `/?demo=laerer` og kulturpakker. |
| **Eksamensverkstedet (`/eksamen/`)** | Bygd og tilgjengelig uten innlogging | 10. trinn muntlig (6 oppgaver, 26 innspilte sensorspørsmål, stikkordbygger, Svarløft med nivåeksempler uten karaktertall), VGS Spansk I (`FSP6219`, A1–A2, 3 sett, 120–180 ord), VGS Spansk II (`FSP6222`, A2, 3 sett med sammenhengende luketekst i Del 1B og langsvar 150–200 ord), VGS Spansk III (`PSP5830`, B1–B2, 3 sett med sammenhengende luketekst, langsvar 220–320 ord inkl. sitatrefleksjon og e-post/blogg), 4 ekstra lytteøvingsopptak under `vgs-1`/`vgs-3`, samt Utvidede tider (5 kategorier inkl. pluskvamperfektum og konjunktiv i nåtid). Arver lokalt øvingsnivå når `?spor=` ikke er angitt, og lagrer kladder lokalt i `spansk123_exam_drafts_v1`. |
| **For spansklærere og Kapittel-QR (`/laerer/`)** | Bygd og tilgjengelig uten innlogging | Trinnvis inngang (8.–10. trinn og VGS), 1-klikks elevforhåndsvisning, budsjett- og EHF-grunnlag, og lokal Kapittel-QR-bygger som lager `/#kapittel=<token>`-lenker og skannbar SVG-QR uten serverlagring (inkl. kompakt `@v2`-format innenfor 370 bytes med valgfri fokusvelger for nivå, grammatikk, verbtid og lytting som også støtter ordløse fokuslenker). |
| **46 undervisningstimer (`/undervisning/`, inkludert i Skolepakke med Feide)** | Bygd, lisenssikret og testet lokalt | 45-minutters opplegg med separat lærerside og elevside, Tavlemodus med nedtellingstimer, piltaststyring (`ArrowRight`/`ArrowLeft`/`Escape`) og skjulte eksempelsvar til lærer klikker, gloseøkt, skriving med aksentlinje og langt trykk, MP3-lyd i tre hastigheter (`1x`, `0.75x`, `0.5x`), tospråklig elevark (PDF) og utskrivbare A/B-partnerkort (PDF). 4 åpne prøvetimer + 42 timer inkludert i Skolepakke med Feide (og tilstandsløs skolekode `SP123.*` via `server/undervisning-access.js`, genereres med `npm run license:create`; demokode `SPANSK2026`). |
| **Offentlige tillits- og søkeruter** | Aktivert i `server/agent-readiness.js` og `server/vercel-app.js` | `/about`, `/contact`, `/privacy`, `/besoksstatistikk.html`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `Accept: text/markdown` og personvernsikret Vercel Web Analytics på `/` og `/undervisning/`. |
| **Skolemodus (`/school` + `server/`)** | Består 21 server-/PGlite-testsuiter og native PG 17.12-test | OIDC/Feide, MFA/ACR-krav, klasseinvitasjon, lærerprioritet («Fra læreren» i feeden), fire lekseområder, RLS, retensjon og `verifyRestoredSchoolDatabase`. Offentlig `/school` viser informasjonsside for demo og DBA når runtime ikke er konfigurert. |
| **Innholds- og lydautoritet** | Synkronisert og sjekket | `data/vocabulary-canonical-review.json` (`check:vocabulary`), `data/approved-word-audio.json` (`check:word-audio`), `data/pronunciation-refold.json` (`check:pronunciation`) og `eksamen/exam-audio-manifest.json`. |
| **Kvalitetssikring og QA-system** | 4-lags testdekning | Lag 1 tverrgående kontrakter (`npm run test:chaos`), Lag 2 uavhengig nettleser-QA (`docs/qa/adversarial-qa-playbook.md`), Lag 3 produksjonspuls (`npm run test:prod-pulse`), Lag 4 14-dagers kanarielev (`npm run test:canary`) og full port (`npm run test:all`: 713 nettlesertester, 133 enhetstester, 74 skoletester). |

## Hva som gjenstår før første kundeskole aktiveres med ekte elevdata (`rbec.4`)

1. **Databaseoppgradering, produksjonsdatabaser og varig jobbdrift (`twkq`):** Begge Supabase-stagingprosjektene (`peglwndjqnrstwnlrdsa` og `quznpkwsapehdcmicgsq`) kjører PostgreSQL `17.12.0.002` og er verifisert med alle 12 appmigreringer, 6 journalmigreringer, 23 kildehasher, roller/RLS, Security Advisor (`0 ERROR`, `0 WARN`), staging `/healthz` (`{"status":"ok","securityJournal":"ok"}`), minstetilgangsroller, syntetisk `prepare_retention`/`apply_retention`, journalføring (`record_assignments`) og DB-først-stopp. Et passivt standby-stagingprosjekt (`spansk123-school-retention-staging`, `enabled:false`, `crons:[]`) står klart uten databasepassord. Varig kundebundet retensjonsaktivering (`twkq`) og nye PG 17.12 produksjonsdatabaser opprettes når første betalte kundeskole aktiveres.
2. **Faglig gjennomlytting av lyd (`4or0`):** Spansklærer/produkteier kontrollerer de valgte opptakene mot manus og på fysisk skoleutstyr før lytteoppgaver brukes med elever.
3. **Skolespesifikke avtaler og aktivering (`zq9b`):** Signert skoleavtale, databehandleravtale (DBA), bekreftede kontakter og skoleeiers godkjenning før første skole åpnes i produksjon.

## Viktige pekere

- **Arkitektur og agentregler:** [`AGENTS.md`](../AGENTS.md) og [`ARCHITECTURE.md`](../ARCHITECTURE.md)
- **UX- og feed-arkitektur (gjennomført i Fase 1–4):** [`thoughts/shared/plans/2026-12-04_unified-ux-and-feed-routing-blueprint.md`](../thoughts/shared/plans/2026-12-04_unified-ux-and-feed-routing-blueprint.md)
- **Skoleleveranse og pilotstatus:** [`docs/feide/pilotskole/pilotstatus.md`](feide/pilotskole/pilotstatus.md)
- **Gjenoppretting og oppgradering (Valg 2B):** [`docs/feide/gjenoppretting-og-oppgradering.md`](feide/gjenoppretting-og-oppgradering.md)
- **Salgs-, GTM- og markedsføringspakke:** [`docs/salg/go-to-market-strategi-2026-11-24.md`](salg/go-to-market-strategi-2026-11-24.md), [`docs/salg/markedsforingspakke-2026-11-24.md`](salg/markedsforingspakke-2026-11-24.md) og [`docs/salg/laerer-forst-kampanje-2026-12.md`](salg/laerer-forst-kampanje-2026-12.md)
