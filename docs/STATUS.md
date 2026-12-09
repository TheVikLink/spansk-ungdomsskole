# Prosjektstatus – Spansk på 1-2-3

Sist oppdatert: 9. desember 2026
Kanonisk teknisk og operativ statusoversikt. Detaljerte oppgaver følges i Beads (`bd --no-daemon ready --json`).

## Produkt- og arkitekturgrunnlag

Arbeidet bygger på den eiergodkjente **firetrinns moderniserings- og produktforeningsplanen** ([`thoughts/shared/plans/2026-11-24_four-move-modernization-plan.md`](../thoughts/shared/plans/2026-11-24_four-move-modernization-plan.md), Beads `spansk-ungdomsskole-oku4`) og den eiergodkjente **Via Negativa-splitten og forenklingen** ([`thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md`](../thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md), Beads `spansk-ungdomsskole-1y49`):

1. **To tydelige, frikoblede produkter i samme repo:** **Spansk for ungdomsskolen (8.–10. trinn, A0–A1)** på `/`, `/laerer/` og `/undervisning/`, og et helt frittstående **Eksamensverksted i spansk** på `/eksamen/` (klart for eget subdomene uten kryssnavigasjon eller Feide/DBA-støy).
2. **Ett-klikks elevlagring i egen Google Drive eller OneDrive:** Løser tvangswiping på skole-Chromebook helt uten elevdatabase, OAuth-app eller DBA via File System Access API (`showSaveFilePicker` / `showOpenFilePicker`), lagret filhåndtak i lokal IndexedDB (`spansk123_cloud_backup_v1`) og trygg fallback til JSON-nedlasting / `navigator.share`.
3. **Modularisert kjerne og AI-agent-ergonomi:** DOM-fri domenelogikk i `src/domain/`, strukturerte datakataloger i `src/data/`, `ARCHITECTURE.md`, `npm run check:fast` og `npm run doctor -- --json`.
4. **Frosset skolebackend for eventuelt senere behov:** `server/` (Feide/OIDC, PostgreSQL 17.12, RLS og Valg 2B-gjenoppretting) ligger urørt og testet i repoet, men er fjernet fra de offentlige lærer- og elevflatene.

## Hva som er ferdig og verifisert lokalt

| Område | Status | Viktig merknad |
| --- | --- | --- |
| **Ungdomsskoleappen (`/`)** | Forenklet for 8.–10. trinn (A0–A1), virker med og uten nett | 2-faners toppmeny (`Øv`, `Min fremgang`, pluss `For lærere` og `Innstillinger`), 2-spors velkomstskjerm (`8. trinn (nybegynner)` A0 og `9.–10. trinn` A1) med ett-klikks `Hent fremgang fra Google Drive eller OneDrive`, anbefalt læringsfeed og 5 snarveikort på `Øv`: **Gloser** (A0–A1 med SM-2 og godkjent enkeltordlyd av som standard), **Verb** (kun 3 ungdomsskoletider: presens, nær fremtid `ir a` og presens perfektum), **Grammatikk** (A0–A1), **Lytting** (A0–A1 lyttehistorier; diktat skjult) og **Preposisjonsjakt** (direkte start uten spillmeny). Samlet `Min fremgang`-side med 1-klikks Drive/OneDrive-kort, ukens øving + utskrivbart mestringskort og 4 oversiktskort (uten 91-ferdigheters fargekart eller JSON-leksebygger). Etter hver fullført økt tilbys ett-klikks lagring til egen Drive eller OneDrive uten å stjele tastaturfokus. Bakoverkompatibel JSON-import migrerer eldre VGS-sikkerhetskopier ikke-destruktivt til `ungdomsskole` (`A1`). |
| **Frittstående Eksamensverkstedet (`/eksamen/`)** | Selvstendig statisk klientapp uten innlogging | Helt frikoblet toppbar og bunntekst uten krysslenker til ungdomsskoleappen, `/laerer/`, `/undervisning/` eller Feide/DBA. Dekker 10. trinn muntlig (6 oppgaver, 26 innspilte sensorspørsmål, stikkordbygger, Svarløft), VGS Spansk I (`FSP6219`, 3 sett), VGS Spansk II (`FSP6222`, 3 sett), VGS Spansk III (`PSP5830`, 5 sett), 4 ekstra lytteøvingsopptak og Utvidede tider (5 kategorier). Lagrer kladder lokalt i `spansk123_exam_drafts_v1`. |
| **For ungdomsskolelærere og Kapittel-QR (`/laerer/`)** | Bygd og tilgjengelig uten innlogging | Rendyrket for 8.–10. trinn uten Feide/DBA-salgstekst eller VGS-støy: 1-klikks elevforhåndsvisning (`/?demo=laerer`), inngang til 46 undervisningstimer, budsjett- og EHF-grunnlag for skolekode, og lokal Kapittel-QR-bygger (`/#kapittel=<token>`). |
| **46 undervisningstimer (`/undervisning/`)** | Bygd, lisenssikret med skolekode og testet lokalt | 45-minutters ungdomsskoleopplegg med separat lærerside og elevside, Tavlemodus med nedtellingstimer og piltaststyring, gloseøkt, skriving med aksentlinje, MP3-lyd i tre hastigheter (`1x`, `0.75x`, `0.5x`), elevark (PDF) og A/B-partnerkort (PDF). 4 gratis prøvetimer + 42 timer låst opp med tilstandsløs skolekode (`SP123.*` via `server/undervisning-access.js`, demokode `SPANSK2026`), helt uten konto, elevdatabase eller DBA. |
| **Offentlige tillits- og søkeruter** | Aktivert i `server/agent-readiness.js` og `server/vercel-app.js` | `/about`, `/contact`, `/privacy`, `/besoksstatistikk.html`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `Accept: text/markdown` og personvernsikret Vercel Web Analytics på `/` og `/undervisning/`. |
| **Skolemodus (`/school` + `server/`)** | Frosset i repoet, består 75 server-/PGlite-tester | OIDC/Feide, MFA/ACR-krav, klasseinvitasjon, leksetildeling, RLS, retensjon og `verifyRestoredSchoolDatabase` ligger urørt for eventuelt senere skolebehov. Frikoblet fra de offentlige lærer-, time- og eksamensflatene. |
| **Innholds- og lydautoritet** | Synkronisert og sjekket | `data/vocabulary-canonical-review.json` (`check:vocabulary`), `data/approved-word-audio.json` (`check:word-audio`), `data/pronunciation-refold.json` (`check:pronunciation`) og `eksamen/exam-audio-manifest.json`. Alle kanoniske data beholdes intakte i repoet. |
| **Kvalitetssikring og QA-system** | 4-lags testdekning | Lag 1 tverrgående kontrakter (`npm run test:chaos`), Lag 2 uavhengig nettleser-QA (`docs/qa/adversarial-qa-playbook.md`), Lag 3 produksjonspuls (`npm run test:prod-pulse`), Lag 4 14-dagers kanarielev (`npm run test:canary`), `npm run test:via-negativa` og full port (`npm run test:all`: 573 nettlesertester, 157 enhetstester, 75 skoletester). |

## Hva som gjenstår før første kundeskole aktiveres med ekte elevdata (`rbec.4`)

1. **Databaseoppgradering, produksjonsdatabaser og varig jobbdrift (`twkq`):** Begge Supabase-stagingprosjektene (`peglwndjqnrstwnlrdsa` og `quznpkwsapehdcmicgsq`) kjører PostgreSQL `17.12.0.002` og er verifisert med alle 12 appmigreringer, 6 journalmigreringer, 23 kildehasher, roller/RLS, Security Advisor (`0 ERROR`, `0 WARN`), staging `/healthz` (`{"status":"ok","securityJournal":"ok"}`), minstetilgangsroller, syntetisk `prepare_retention`/`apply_retention`, journalføring (`record_assignments`) og DB-først-stopp. Et passivt standby-stagingprosjekt (`spansk123-school-retention-staging`, `enabled:false`, `crons:[]`) står klart uten databasepassord. Varig kundebundet retensjonsaktivering (`twkq`) og nye PG 17.12 produksjonsdatabaser opprettes når første betalte kundeskole aktiveres.
2. **Faglig gjennomlytting av lyd (`4or0`):** Spansklærer/produkteier kontrollerer de valgte opptakene mot manus og på fysisk skoleutstyr før lytteoppgaver brukes med elever.
3. **Skolespesifikke avtaler og aktivering (`zq9b`):** Signert skoleavtale, databehandleravtale (DBA), bekreftede kontakter og skoleeiers godkjenning før første skole åpnes i produksjon.

## Viktige pekere

- **Arkitektur og agentregler:** [`AGENTS.md`](../AGENTS.md) og [`ARCHITECTURE.md`](../ARCHITECTURE.md)
- **Via Negativa-splitt og 1-klikks Drive/OneDrive-plan:** [`thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md`](../thoughts/shared/plans/2026-12-09_via-negativa-splitt-og-forenkling.md)
- **UX- og feed-arkitektur (historisk Fase 1–4):** [`thoughts/shared/plans/2026-12-04_unified-ux-and-feed-routing-blueprint.md`](../thoughts/shared/plans/2026-12-04_unified-ux-and-feed-routing-blueprint.md)
- **Skoleleveranse og pilotstatus:** [`docs/feide/pilotskole/pilotstatus.md`](feide/pilotskole/pilotstatus.md)
- **Gjenoppretting og oppgradering (Valg 2B):** [`docs/feide/gjenoppretting-og-oppgradering.md`](feide/gjenoppretting-og-oppgradering.md)
- **Salgs-, GTM- og markedsføringspakke:** [`docs/salg/go-to-market-strategi-2026-11-24.md`](salg/go-to-market-strategi-2026-11-24.md), [`docs/salg/markedsforingspakke-2026-11-24.md`](salg/markedsforingspakke-2026-11-24.md) og [`docs/salg/laerer-forst-kampanje-2026-12.md`](salg/laerer-forst-kampanje-2026-12.md)
