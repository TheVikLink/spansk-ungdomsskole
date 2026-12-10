# TODO – Spansk på 1-2-3 og Spanskeksamen.no

Enkel oppgaveliste for Oversikt AS (erstatter `.beads/`, som er arkivert i git-taggen `archive/pre-jobs-musk-2026-12`).
For teknisk status og låst 2027-strategi, se [`docs/STATUS.md`](docs/STATUS.md) og [`ARCHITECTURE.md`](ARCHITECTURE.md).

## Pågående – Spanskeksamen.no vårutrulling 2027 (90 % fokus)

- [x] **Utvid VGS Spansk I (`FSP6219`) og VGS Spansk II (`FSP6222`) til 6 komplette eksamenssett hver** *(fullført i `eksamen/exam-data.js`, `/fsp6219`, `/fsp6222` og tester — 17 VGS-sett totalt)*
- [ ] **Følg opp den aktive VGS-testeren i januar med de nye `FSP6219`- og `FSP6222`-settene** *(mål: 31. jan 2027)*
- [ ] **Skriv kort personvern-, mindreårig- og mva-avklaring før Stripe Checkout** *(mål: 10. feb 2027)*
  - Dataminimerings- og GDPR-notat (kjøpers e-post/betaling hos Stripe, fortsatt null elevtekster på våre servere), foresattkjøp for under 18 år, angrerett-avkryssing ved umiddelbar levering, oppdatert `/privacy` og mva-avklaring mot 50 000 kr-grensen med regnskapsfører.
- [ ] **Bygg serverless Eksamenspass-port med Stripe Checkout og `HttpOnly`-cookie i `eksamen-site/api/`** *(mål: 28. feb 2027)*
  - Alltid gratis: `/verbboyer`, fagkodesidene (`/fsp6219`, `/fsp6222`, `/psp5830`) og Sett 1 per spor.
  - Betalt (Sett 2+): 10. trinn muntlig (249 kr), samlet VGS Spansk I–III (449 kr) og passiv skolelisens (4 995 kr/år, EHF og skolekode).
  - Bruk innebygd `fetch` + `node:crypto` (samme HMAC-mønster som `api/license.js`), ingen brukerdatabase, og aktiveringstak (3–5 enheter i Stripe metadata) på gjenopprettingslenke.
- [ ] **Beslutningspunkt etter vårsesongen** *(20. juni 2027)*
  - Under 15 000 kr: la kassa stå passivt uten nye storfunksjoner. 15 000–50 000 kr: invester videre i SEO og sett før høsteksamen. Over 50 000 kr: mva-registrering for Oversikt AS.

## Drift og kvalitetssikring – Spansk på 1-2-3

- [ ] **Faglig gjennomlytting av lydopptak** — Spansklærer/produkteier kontrollerer de 5 A0–A1-lyttehistoriene og utvalgte enkeltordopptak mot manus og på fysisk skoleutstyr før elevbruk.
- [ ] **Chromebook-test** — Bekreft 1-klikks Google Drive-lagring (`CloudBackup`) på fysisk skole-Chromebook etter 20. desember.
- [ ] **uustatus.no Leverandørportalen** — Bestill PIN for tilgjengelighetserklæring når det er aktuelt for offentlige innkjøp.

## Parkert / senere ved behov

- [ ] Fagvurder de 7 kulturoppleggene (Jul i Spania og Chile + 6 Mundo AM-land) og Madrigal-ordbroene i bruk med elever.
- [ ] Vurder A0–A1-lesetrening (f.eks. *Hecho en Texas*, CC BY-SA) først etter vår-evalueringen i juni 2027.
