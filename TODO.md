# TODO – Spansk på 1-2-3 og Spanskeksamen.no

Enkel oppgaveliste for Oversikt AS (erstatter `.beads/`, som er arkivert i git-taggen `archive/pre-jobs-musk-2026-12`).
For teknisk status og låst 2027-strategi, se [`docs/STATUS.md`](docs/STATUS.md) og [`ARCHITECTURE.md`](ARCHITECTURE.md).

## Pågående – Spanskeksamen.no vårutrulling 2027 (90 % fokus)

- [x] **Utvid VGS Spansk I (`FSP6219`) og VGS Spansk II (`FSP6222`) til 6 komplette eksamenssett hver** *(fullført i `eksamen/exam-data.js`, `/fsp6219`, `/fsp6222` og tester — 17 VGS-sett totalt)*
- [x] **Rydd opp i gratis-formuleringer på `spanskeksamen.no`, legg til `/10-trinn`, `/skole` (EHF) og flat pris på `spansk123.no`** *(fullført 10. desember 2026)*
- [ ] **Følg opp den aktive VGS-testeren og send 10–15 varme e-poster til private VGS-er / privatistskoler i januar** *(mål: 31. jan 2027)*
- [ ] **Skriv kort personvern-, mindreårig- og mva-avklaring før Stripe Checkout** *(mål: 10. feb 2027)*
  - Dataminimerings- og GDPR-notat (kjøpers e-post/betaling hos Stripe, fortsatt null elevtekster på våre servere), foresattkjøp for under 18 år, angrerett-avkryssing ved umiddelbar levering (angrerettloven § 22 bokstav n), oppdatert `/privacy` og samlet mva-avklaring for Oversikt AS (inkludert om `hulltetteren.no` deler org.nr. 930 687 758) mot 50 000 kr-grensen med regnskapsfører.
- [ ] **Bygg serverless Eksamenspass-port med Stripe Checkout og `HttpOnly`-cookie i `eksamen-site/api/`** *(mål: 28. feb 2027)*
  - Alltid gratis: `/verbboyer`, `Utvidede tider` (`?spor=tider`), landingssidene (`/10-trinn`, `/fsp6219`, `/fsp6222`, `/psp5830`) og Sett 1 per spor.
  - Betalt (Sett 2+, engangsbeløp til 1. august 2027): 10. trinn muntlig (`299 kr`), samlet VGS Spansk I–III (`499 kr`, én Stripe-SKU innrammet på elevens fagkode), og skolelisens på `/skole` (`4 995 kr/år` per skole/studiested, uten mva., ingen automatisk fornyelse, EHF og skolekode; kjedeavtale på tilbud).
  - Bruk innebygd `fetch` + `node:crypto` (samme HMAC-mønster som `api/license.js`), ingen brukerdatabase og ingen ekstra e-posttjeneste i v1: vis kopierbar tilgangslenke på kvitteringssiden + enkel mobil-til-PC-gjenoppretting via e-post/kvitteringsnummer mot Stripe API, raust aktiveringstak (f.eks. 8 aktiveringer) eller miljøvariabel-blokkliste for lekket sesjons-ID, og aktiver Apple Pay + Google Pay + kort (samt Vipps kun dersom støttet på Stripe-kontoen).
- [ ] **Beslutningspunkt etter vårsesongen** *(20. juni 2027)*
  - Under 15 000 kr: la kassa stå passivt uten nye storfunksjoner. 15 000–50 000 kr: invester videre i SEO og sett før høsteksamen. Over 50 000 kr: mva-registrering for Oversikt AS.

## Drift og kvalitetssikring – Spansk på 1-2-3

- [ ] **Faglig gjennomlytting av lydopptak** — Spansklærer/produkteier kontrollerer de 5 A0–A1-lyttehistoriene og utvalgte enkeltordopptak mot manus og på fysisk skoleutstyr før elevbruk.
- [ ] **Chromebook-test** — Bekreft 1-klikks Google Drive-lagring (`CloudBackup`) på fysisk skole-Chromebook etter 20. desember.
- [ ] **uustatus.no Leverandørportalen** — Bestill PIN for tilgjengelighetserklæring når det er aktuelt for offentlige innkjøp.

## Parkert / senere ved behov

- [ ] Vurder 5–8 statiske, eksamensrettede `/grammatikk`-sider på `spanskeksamen.no` (f.eks. preteritum/imperfektum, *por*/*para*, *ser*/*estar*, objektspronomen, konjunktiv, nøytralt *lo* koblet til Del 1B-luketekstene) først etter evalueringen 20. juni 2027 og basert på faktiske søketall i Google Search Console.
- [ ] Fagvurder de 7 kulturoppleggene (Jul i Spania og Chile + 6 Mundo AM-land) og Madrigal-ordbroene i bruk med elever.
- [ ] Vurder A0–A1-lesetrening (f.eks. *Hecho en Texas*, CC BY-SA) først etter vår-evalueringen i juni 2027.
