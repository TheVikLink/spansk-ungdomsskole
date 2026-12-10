# Besøksstatistikk (Vercel Web Analytics)

Status: oppdatert 10. desember 2026.

## Formål og omfang

Oversikt AS bruker Vercels HTML-integrasjon av Web Analytics (`window.va`-kø + `/_vercel/insights/script.js`) kun begrenset og personvernsikret på offentlige sider:

- **Spansk på 1-2-3 (`https://www.spansk123.no`):**
  - Undervisningsportalen og de 46 lærersidene under `/undervisning/` (`undervisning/analytics.js`, lastet bare på `/undervisning/index.html` og `<id>/index.html`)
  - Øvingsappen på `/` (`index.html`), men **bare** når `--visitor-analytics` er eksplisitt valgt i `scripts/build-vercel-public.mjs` (ikke i standardbygg)
  - Følgende ruter utelukkes alltid både fra lasting og `beforeSend`: `/undervisning/*/elev.html` (elevsider), `/laerer/`, `/school`, `/auth/`, `/api/`, samt `localhost`, preview-domener og `file://`.
- **Spanskeksamen.no (`https://www.spanskeksamen.no`):**
  - Kun anonyme sidevisninger (maks én `pageview` per sidelast, ingen egendefinerte hendelser) på de offentlige rutene `/`, `/verbboyer`, `/fsp6219`, `/fsp6222`, `/psp5830`, `/about`, `/contact` og `/privacy` via `eksamen/eksamen-analytics.js` (samme dataminimerte modell som `src/visitor-analytics.js`).
  - Utelukker alltid fremtidige `/api/`-ruter, 404-sider, `localhost`, preview-domener og `file://`, og fjerner alltid alle queryparametere (`?spor=`, `?verb=`, `?session_id=`, `?fbclid=`) og `#...` før innsending.
  - Aktivering krever at Web Analytics også er slått på for prosjektet `spanskeksamen-www` i Vercel Dashboard.

## Anonyme egendefinerte hendelser (custom events)

På `spanskeksamen.no` sendes **ingen** egendefinerte hendelser. På `/undervisning/` på `spansk123.no` (portalen og lærersidene) sendes kun tre tillatte hendelser:

1. `pdf_download` med `{ lesson, file }` når en `.pdf`-lenke på `/undervisning/` klikkes.
2. `audio_play` med `{ lesson, file }` første gang et `<audio>`-element med `.mp3` spilles av på en lærerside under `/undervisning/`.
3. `license_activate` med `{ type: "demo" | "school" }` ved vellykket `POST /api/license/activate`.

## Dataminimering og personvern

- `beforeSend` støtter både flate og nøstede `payload`-hendelsesstrukturer, normaliserer `event.url` til `origin + kanonisk pathname` (alle queryparametere som `?kode=`, `?elev=`, `?laerer=`, `?spor=`, `?verb=`, `?session_id=`, `?fbclid=` og `#...` fjernes), avviser blokkerte eller ukjente stier og filtrerer hendelser til kun allowlisten over.
- Ingen elevsvar, kladder, navn, lokale profiler, fremgangsdata, taleopptak, IP-adresser eller rå lisens-, betalings- eller elevkoder sendes.
- Scriptet `/_vercel/insights/script.js` lastes bare på offentlig HTTPS (`www.spansk123.no` / `spansk123.no` eller `www.spanskeksamen.no` / `spanskeksamen.no`) og hoppes over ved `Global Privacy Control`, `Do Not Track = 1`, offline nettleser eller `__va_attribution` i `localStorage`. På eksterne referrere feiler lasteren lukket dersom `document.referrer` inneholder dyp sti, queryparametere, fragment eller påloggingsinfo.
- `sw.js` sender `/_vercel/` utenom offline-cachen slik at verken service worker eller offline-tester påvirkes.
- Offentlige informasjonssider: `/besoksstatistikk.html` og `/privacy` på `www.spansk123.no`, samt `/privacy` på `www.spanskeksamen.no`.

## Tilgang, lagring og styring

- Kun prosjektets administratorer i Vercel har tilgang til aggregert statistikk i Vercel Dashboard -> Analytics.
- Vercel mottar IP-adresse og User-Agent transient ved HTTP-kall til `/_vercel/insights/*` og oppgir aggregert lagring uten IP-adresser og døgnrotert besøks-hash (opptil 24 timer).
- Ved å deaktivere Web Analytics i Vercel Dashboard eller fjerne script-lastingen stopper innsamlingen umiddelbart.
