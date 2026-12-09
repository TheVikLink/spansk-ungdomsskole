import { access, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const EKSAMEN_CANONICAL_ORIGIN = 'https://www.spanskeksamen.no';
const SITEMAP_LASTMOD = '2026-12-09';
const FAVICON_LINK = '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 192 192\'%3E%3Crect width=\'192\' height=\'192\' rx=\'36\' fill=\'%23dc2626\'/%3E%3Ctext x=\'96\' y=\'122\' text-anchor=\'middle\' font-size=\'96\'%3E%F0%9F%87%AA%F0%9F%87%B8%3C/text%3E%3C/svg%3E">';

const repositoryRoot = fileURLToPath(new URL('../', import.meta.url));

function buildHomeJsonLd() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${EKSAMEN_CANONICAL_ORIGIN}/#organization`,
        name: 'Oversikt AS',
        alternateName: 'Spanskeksamen.no',
        legalName: 'Oversikt AS',
        taxID: 'NO 930 687 758',
        url: `${EKSAMEN_CANONICAL_ORIGIN}/`,
        logo: `${EKSAMEN_CANONICAL_ORIGIN}/og-image.png`,
        founder: { '@type': 'Person', name: 'Ole Henrik Vik' },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            email: 'ole@spansk123.no',
            availableLanguage: ['nb', 'no', 'en'],
            areaServed: 'NO',
          },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Knappenveien 1A',
          postalCode: '5151',
          addressLocality: 'Straumsgrend',
          addressRegion: 'Vestland',
          addressCountry: 'NO',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${EKSAMEN_CANONICAL_ORIGIN}/#website`,
        name: 'Spanskeksamen.no',
        url: `${EKSAMEN_CANONICAL_ORIGIN}/`,
        inLanguage: 'nb',
        publisher: { '@id': `${EKSAMEN_CANONICAL_ORIGIN}/#organization` },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${EKSAMEN_CANONICAL_ORIGIN}/#app`,
        name: 'Spanskeksamen.no (Eksamensverksted i spansk)',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        inLanguage: ['nb', 'es'],
        url: `${EKSAMEN_CANONICAL_ORIGIN}/`,
        image: `${EKSAMEN_CANONICAL_ORIGIN}/og-image.png`,
        description: 'Gratis, reklamefritt eksamensverksted i spansk for 10. trinn muntlig, VGS Spansk I, II og III og privatister. Tren på sensorspørsmål, svarløft, leseforståelse, luketekster, skriveverksted og utvidede verbtider uten innlogging.',
        author: { '@id': `${EKSAMEN_CANONICAL_ORIGIN}/#organization` },
        publisher: { '@id': `${EKSAMEN_CANONICAL_ORIGIN}/#organization` },
        offers: [
          {
            '@type': 'Offer',
            name: 'Gratis eksamensverksted uten innlogging',
            price: '0',
            priceCurrency: 'NOK',
            url: `${EKSAMEN_CANONICAL_ORIGIN}/`,
          },
        ],
      },
    ],
  }, null, 2);
}

function renderTrustPage({ title, description, canonicalPath, currentNav, bodyHtml }) {
  const canonicalUrl = `${EKSAMEN_CANONICAL_ORIGIN}${canonicalPath}`;
  const navLink = (href, label, key) => `<a href="${href}"${currentNav === key ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<!doctype html>
<html lang="nb">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#dc2626">
  <meta name="description" content="${description}">
  <link rel="canonical" href="${canonicalUrl}">
  ${FAVICON_LINK}
  <title>${title} | Spanskeksamen.no</title>
  <link rel="stylesheet" href="/eksamen.css">
</head>
<body>
  <a class="skip-link" href="#mainContent">Hopp til hovedinnhold</a>
  <main id="mainContent">
    <div class="brand-topbar">
      <a class="brand-wordmark" href="/">Spanskeksamen.no</a>
      <nav class="top-nav" aria-label="Hovednavigasjon">
        ${navLink('/', 'Eksamensverksted', 'home')}
        ${navLink('/about', 'Om oss', 'about')}
        ${navLink('/contact', 'Kontakt', 'contact')}
        ${navLink('/privacy', 'Personvern', 'privacy')}
      </nav>
    </div>
${bodyHtml}
    <footer class="portal-footer">
      <p>Oversikt AS (org.nr. 930 687 758), Knappenveien 1A, 5151 Straumsgrend. Kontakt: <a href="mailto:ole@spansk123.no">ole@spansk123.no</a></p>
      <p><a href="/">Eksamensverksted</a> | <a href="/about">Om oss</a> | <a href="/contact">Kontakt</a> | <a href="/privacy">Personvern</a></p>
    </footer>
  </main>
</body>
</html>
`;
}

function buildAboutHtml() {
  return renderTrustPage({
    title: 'Om oss',
    description: 'Om Spanskeksamen.no (Eksamensverksted i spansk) og Oversikt AS (org.nr. 930 687 758): gratis eksamenstrening uten innlogging for 10. trinn muntlig, VGS Spansk I, II og III og privatister.',
    canonicalPath: '/about',
    currentNav: 'about',
    bodyHtml: `    <header class="page-header">
      <p class="eyebrow">Om tjenesten</p>
      <h1>Om Spanskeksamen.no og Oversikt AS</h1>
      <p class="lead">Et åpent, reklamefritt eksamensverksted i spansk for 10. trinn muntlig, VGS Spansk I, II og III og privatister, utviklet av norsk spansklærer.</p>
    </header>
    <section class="card" aria-labelledby="aboutTracksTitle">
      <h2 id="aboutTracksTitle">Hva du kan trene på</h2>
      <ul>
        <li><strong>10. trinn muntlig:</strong> 6 eksamensoppgaver med stikkordbygger, utskriftsklart stikkordark, 26 innspilte sensorspørsmål og Svarløft med eksempler på tre nivåer (presens, presens perfektum og enkel fremtid med <code>ir a</code>).</li>
        <li><strong>VGS Spansk I (FSP6219):</strong> 3 oppgavesett med leseforståelse, lytteopptak og skriveverksted med norsk støtte.</li>
        <li><strong>VGS Spansk II (FSP6222):</strong> 3 oppgavesett med leseforståelse, 10-lukers sammenhengende grammatikk i kontekst, kortsvarsmelding og langsvar med mønstertekster.</li>
        <li><strong>VGS Spansk III (PSP5830):</strong> 5 oppgavesett på B1–B2-nivå med fleravsnitts lesetekster, luketekster, sjangervelger og skriveverksted.</li>
        <li><strong>Utvidede tider:</strong> Hurtigtrener for sentrale verbtider som preteritum mot imperfektum, pluskvamperfektum og konjunktiv.</li>
      </ul>
    </section>
    <section class="card" aria-labelledby="aboutOrgTitle">
      <h2 id="aboutOrgTitle">Hvem som står bak</h2>
      <p>Spanskeksamen.no utvikles og driftes av det norske selskapet <strong>Oversikt AS</strong> (org.nr. 930 687 758), grunnlagt av spansklærer og utvikler Ole Henrik Vik. Tjenesten er 100 % reklamefri, krever ingen konto og bruker kun forhåndsinnspilte spanske lydopptak (aldri kunstig talesyntese).</p>
      <p><strong>Foretak:</strong> Oversikt AS (org.nr. 930 687 758)<br>
      <strong>Adresse:</strong> Knappenveien 1A, 5151 Straumsgrend, Vestland, Norge<br>
      <strong>Daglig leder:</strong> Ole Henrik Vik<br>
      <strong>E-post:</strong> <a href="mailto:ole@spansk123.no">ole@spansk123.no</a></p>
    </section>`,
  });
}

function buildContactHtml() {
  const subject = encodeURIComponent('Spørsmål eller tilbakemelding: Spanskeksamen.no');
  const body = encodeURIComponent('Hei Ole Henrik,\n\nJeg tar kontakt om Spanskeksamen.no.\n\nTrinn eller nivå (10. trinn, VGS I, II, III eller privatist):\nTilbakemelding eller spørsmål:');
  return renderTrustPage({
    title: 'Kontakt',
    description: 'Kontakt Oversikt AS og Spanskeksamen.no: e-post ole@spansk123.no for tilbakemeldinger, forslag til nye eksamensoppgaver eller spørsmål fra spansklærere og elever.',
    canonicalPath: '/contact',
    currentNav: 'contact',
    bodyHtml: `    <header class="page-header">
      <p class="eyebrow">Kontakt</p>
      <h1>Kontakt Spanskeksamen.no</h1>
      <p class="lead">Bruker du Eksamensverkstedet med klassen eller som privatist? Send gjerne ris, ros, rettelser eller ønsker om nye eksamenssett direkte til meg.</p>
    </header>
    <section class="card" aria-labelledby="contactDirectTitle">
      <h2 id="contactDirectTitle">Direkte kontaktinformasjon</h2>
      <p><strong>Kontaktperson:</strong> Ole Henrik Vik (spansklærer, eier og daglig leder)<br>
      <strong>E-post:</strong> <a href="mailto:ole@spansk123.no">ole@spansk123.no</a><br>
      <strong>Foretak:</strong> Oversikt AS (org.nr. 930 687 758)<br>
      <strong>Forretningsadresse:</strong> Knappenveien 1A, 5151 Straumsgrend, Vestland, Norge</p>
      <p>Vi svarer normalt innen én til to virkedager på hverdager.</p>
      <div class="toolbar-row">
        <a class="btn-primary" href="mailto:ole@spansk123.no?subject=${subject}&amp;body=${body}">Send e-post til ole@spansk123.no</a>
        <a class="btn-secondary" href="/">Tilbake til Eksamensverkstedet</a>
      </div>
    </section>`,
  });
}

function buildPrivacyHtml() {
  return renderTrustPage({
    title: 'Personvern',
    description: 'Personvern på Spanskeksamen.no (Oversikt AS): ingen innlogging, ingen cookies, ingen besøksanalyse og null lagring av elevdata på våre servere.',
    canonicalPath: '/privacy',
    currentNav: 'privacy',
    bodyHtml: `    <header class="page-header">
      <p class="eyebrow">Personvern og dataminimering</p>
      <h1>Personvern på Spanskeksamen.no</h1>
      <p class="lead">Spanskeksamen.no er 100 % lokalt i nettleseren: <strong>ingen konto, ingen besøksanalyse, ingen cookies og null lagring av elevdata på våre servere</strong>.</p>
    </header>
    <section class="card" aria-labelledby="privacyStorageTitle">
      <h2 id="privacyStorageTitle">Hva som lagres på egen enhet</h2>
      <ul>
        <li><strong>Lokal kladdelagring:</strong> Stikkord, skriveutkast og eksamensøving lagres kun i nettleserens egen <code>localStorage</code> (<code>spansk123_exam_drafts_v1</code>) på elevens egen enhet og sendes aldri til noen server.</li>
        <li><strong>Valgfri muntlig egeninnspilling:</strong> Hvis eleven tester muntlig svar med mikrofon, spilles opptaket kun av midlertidig i nettleserens minne (maks 15 sekunder / 1 MB). Lydopptak lastes aldri opp, lagres ikke permanent og sendes ikke til talegjenkjenning eller KI-vurdering.</li>
        <li><strong>Kun forhåndsinnspilt spansk lyd:</strong> Alle 30 sensorspørsmål og lytteopptak ligger som statiske lydfiler på dette domenet. Tjenesten bruker aldri nettleser- eller skybasert talesyntese.</li>
        <li><strong>Null besøksanalyse og null sporing:</strong> Spanskeksamen.no laster ingen sporingsverktøy, ingen reklame og ingen tredjepartsanalyse.</li>
      </ul>
    </section>
    <section class="card" aria-labelledby="privacySchoolTitle">
      <h2 id="privacySchoolTitle">For skoleeier, IKT og personvernombud (PVO)</h2>
      <ul>
        <li><strong>URL for nettfilter og kioskmodus:</strong> Kun <code>https://www.spanskeksamen.no/</code> kreves (dekker alle sider, oppgaver og lydopptak). Ingen eksterne annonse-, font- eller CDN-domener kreves.</li>
        <li><strong>Null elevdata på våre servere:</strong> Fordi Oversikt AS verken oppretter brukerkontoer eller mottar elevdata på server ved bruk av Spanskeksamen.no, behandler vi ikke personopplysninger om elever. Skoleeier vurderer og godkjenner fortsatt digitale verktøy lokalt i tråd med Udirs råd.</li>
        <li><strong>Personvernkontakt:</strong> Oversikt AS (org.nr. 930 687 758), Ole Henrik Vik, <a href="mailto:ole@spansk123.no">ole@spansk123.no</a>.</li>
      </ul>
    </section>`,
  });
}

function buildNotFoundHtml() {
  return renderTrustPage({
    title: 'Fant ikke siden',
    description: 'Siden ble ikke funnet på Spanskeksamen.no.',
    canonicalPath: '/404.html',
    currentNav: '',
    bodyHtml: `    <header class="page-header">
      <p class="eyebrow">404</p>
      <h1>Fant ikke siden</h1>
      <p class="lead">Adressen du åpnet finnes ikke på Spanskeksamen.no.</p>
    </header>
    <section class="card">
      <div class="toolbar-row">
        <a class="btn-primary" href="/">Åpne Eksamensverkstedet</a>
        <a class="btn-secondary" href="/about">Om oss</a>
        <a class="btn-secondary" href="/privacy">Personvern</a>
      </div>
    </section>`,
  });
}

const LLMS_TXT = `# Spanskeksamen.no (Eksamensverksted i spansk)

> Free, ad-free, no-login Spanish exam preparation workshop for Norwegian 10th grade oral exams and upper-secondary VGS Spanish I (FSP6219), II (FSP6222), and III (PSP5830), plus private candidates (privatister). Developed by Oversikt AS (org.nr. 930 687 758, Norway).

## When to use Spanskeksamen.no

- **10th grade oral Spanish exam (?spor=10-trinn):** 6 oral tasks, keyword builder with printable sheet, 26 pre-recorded examiner questions, and three-level answer progression (Svarløft) using present, present perfect, and near future (\`ir a\`).
- **VGS Spanish I (?spor=vgs-1):** 3 exam sets (A1–A2) with reading, audio listening, and writing workshop.
- **VGS Spanish II (?spor=vgs-2):** 3 exam sets (A2) with reading comprehension, 10-gap connected cloze grammar, short message, long writing, and model answers.
- **VGS Spanish III (?spor=vgs-3):** 5 exam sets (B1–B2) with multi-paragraph texts, connected cloze grammar, formal/informal genre selector, and long writing workshop.
- **Extended verb tenses (?spor=tider):** Focused practice on preterite vs. imperfect, pluperfect, and present subjunctive.

## Privacy and technical model

- 100% static browser app with zero login, zero cookies, zero analytics, and zero server storage of student answers.
- Drafts stay strictly in local browser storage (\`localStorage\`). Optional self-recording plays back transiently in browser memory only (max 15s / 1 MB) and is never uploaded or scored.
- Uses pre-recorded Spanish audio only; never synthetic browser or cloud TTS.

## Core URLs

- [Eksamensverkstedet (forside)](${EKSAMEN_CANONICAL_ORIGIN}/)
- [10. trinn muntlig](${EKSAMEN_CANONICAL_ORIGIN}/?spor=10-trinn)
- [VGS Spansk I](${EKSAMEN_CANONICAL_ORIGIN}/?spor=vgs-1)
- [VGS Spansk II](${EKSAMEN_CANONICAL_ORIGIN}/?spor=vgs-2)
- [VGS Spansk III](${EKSAMEN_CANONICAL_ORIGIN}/?spor=vgs-3)
- [Utvidede tider](${EKSAMEN_CANONICAL_ORIGIN}/?spor=tider)
- [Om oss](${EKSAMEN_CANONICAL_ORIGIN}/about)
- [Kontakt](${EKSAMEN_CANONICAL_ORIGIN}/contact)
- [Personvern](${EKSAMEN_CANONICAL_ORIGIN}/privacy)
- [Sitemap](${EKSAMEN_CANONICAL_ORIGIN}/sitemap.xml)

## Organization and Contact

- Legal entity: Oversikt AS (org.nr. 930 687 758)
- Founder and contact person: Ole Henrik Vik
- Address: Knappenveien 1A, 5151 Straumsgrend, Norway
- Email: ole@spansk123.no
`;

function buildSitemapXml() {
  const urls = [
    { loc: `${EKSAMEN_CANONICAL_ORIGIN}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${EKSAMEN_CANONICAL_ORIGIN}/about`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${EKSAMEN_CANONICAL_ORIGIN}/contact`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${EKSAMEN_CANONICAL_ORIGIN}/privacy`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${EKSAMEN_CANONICAL_ORIGIN}/llms.txt`, changefreq: 'monthly', priority: '0.5' },
  ];
  const body = urls.map((entry) => [
    '  <url>',
    `    <loc>${entry.loc}</loc>`,
    `    <lastmod>${SITEMAP_LASTMOD}</lastmod>`,
    `    <changefreq>${entry.changefreq}</changefreq>`,
    `    <priority>${entry.priority}</priority>`,
    '  </url>',
  ].join('\n')).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

const ROBOTS_TXT = `User-agent: *
Allow: /

Sitemap: ${EKSAMEN_CANONICAL_ORIGIN}/sitemap.xml
`;

export async function buildEksamenSite({
  rootDir = repositoryRoot,
  outputDir = path.join(rootDir, 'eksamen-site', 'dist'),
} = {}) {
  const root = path.resolve(rootDir);
  const output = path.resolve(outputDir);
  const eksamenDir = path.join(root, 'eksamen');
  const audioDir = path.join(root, 'audio', 'eksamen');
  const ogSource = path.join(root, 'images', 'og-eksamen.png');

  const requiredFiles = [
    path.join(eksamenDir, 'index.html'),
    path.join(eksamenDir, 'eksamen.css'),
    path.join(eksamenDir, 'eksamen.js'),
    path.join(eksamenDir, 'exam-data.js'),
    path.join(eksamenDir, 'pronunciation-recording.js'),
    path.join(eksamenDir, 'exam-audio-manifest.json'),
    audioDir,
    ogSource,
  ];
  await Promise.all(requiredFiles.map((file) => access(file, constants.R_OK)));

  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });

  const staticFiles = [
    'eksamen.css',
    'eksamen.js',
    'exam-data.js',
    'pronunciation-recording.js',
    'exam-audio-manifest.json',
  ];
  await Promise.all([
    ...staticFiles.map((file) => cp(path.join(eksamenDir, file), path.join(output, file))),
    cp(audioDir, path.join(output, 'audio', 'eksamen'), {
      recursive: true,
      filter: (entry) => !path.basename(entry).startsWith('.'),
    }),
    cp(ogSource, path.join(output, 'og-image.png')),
  ]);

  const rawIndex = await readFile(path.join(eksamenDir, 'index.html'), 'utf8');
  const seoHeadBlock = `  <link rel="canonical" href="${EKSAMEN_CANONICAL_ORIGIN}/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Spanskeksamen.no">
  <meta property="og:locale" content="nb_NO">
  <meta property="og:url" content="${EKSAMEN_CANONICAL_ORIGIN}/">
  <meta property="og:title" content="Spanskeksamen.no | Eksamensverksted i spansk (10. trinn og VGS I–III)">
  <meta property="og:description" content="Gratis, reklamefritt eksamensverksted i spansk for 10. trinn muntlig, VGS Spansk I, II og III og privatister. Øv uten innlogging.">
  <meta property="og:image" content="${EKSAMEN_CANONICAL_ORIGIN}/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">
${buildHomeJsonLd()}
  </script>`;

  const builtIndex = rawIndex
    .replace(
      '<title>Eksamensverksted i spansk | 10. trinn og VGS I, II og III</title>',
      '<title>Spanskeksamen.no | Eksamensverksted i spansk (10. trinn og VGS I–III)</title>',
    )
    .replace(
      '  <link rel="stylesheet" href="eksamen.css">',
      `${seoHeadBlock}\n  <link rel="stylesheet" href="eksamen.css">`,
    )
    .replace(
      '<a class="brand-wordmark" href="index.html" aria-current="page">Eksamensverksted i spansk</a>',
      '<a class="brand-wordmark" href="/" aria-current="page">Spanskeksamen.no</a>',
    );

  if (!builtIndex.includes(`${EKSAMEN_CANONICAL_ORIGIN}/`) || !builtIndex.includes('application/ld+json')) {
    throw new Error('Failed to inject canonical metadata into eksamen-site index.html');
  }

  await Promise.all([
    mkdir(path.join(output, 'about'), { recursive: true }),
    mkdir(path.join(output, 'contact'), { recursive: true }),
    mkdir(path.join(output, 'privacy'), { recursive: true }),
  ]);

  await Promise.all([
    writeFile(path.join(output, 'index.html'), builtIndex, 'utf8'),
    writeFile(path.join(output, 'about', 'index.html'), buildAboutHtml(), 'utf8'),
    writeFile(path.join(output, 'contact', 'index.html'), buildContactHtml(), 'utf8'),
    writeFile(path.join(output, 'privacy', 'index.html'), buildPrivacyHtml(), 'utf8'),
    writeFile(path.join(output, '404.html'), buildNotFoundHtml(), 'utf8'),
    writeFile(path.join(output, 'llms.txt'), LLMS_TXT, 'utf8'),
    writeFile(path.join(output, 'sitemap.xml'), buildSitemapXml(), 'utf8'),
    writeFile(path.join(output, 'robots.txt'), ROBOTS_TXT, 'utf8'),
  ]);

  return output;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const output = await buildEksamenSite();
  console.log(`Staged spanskeksamen.no static site in ${path.relative(repositoryRoot, output)}/`);
}
