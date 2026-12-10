import { createHash } from 'node:crypto';
import { access, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import {
  IMPERATIVE_PRONOUNS,
  SUBJECT_PRONOUNS,
  VERB_TENSE_LABELS,
  deriveImperfectoSubjuntivoSeVariant,
  getVerbConjugationForms,
  isImperativeTense,
} from '../src/domain/verb-conjugation.js';

export const EKSAMEN_CANONICAL_ORIGIN = 'https://www.spanskeksamen.no';
const SITEMAP_LASTMOD = '2026-12-10';
const FAVICON_LINK = '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20192%20192%22%3E%3Crect%20width%3D%22192%22%20height%3D%22192%22%20rx%3D%2240%22%20fill%3D%22%23173a32%22%2F%3E%3Crect%20x%3D%2214%22%20y%3D%2214%22%20width%3D%22164%22%20height%3D%22164%22%20rx%3D%2230%22%20fill%3D%22none%22%20stroke%3D%22%239b401f%22%20stroke-width%3D%226%22%2F%3E%3Ctext%20x%3D%2296%22%20y%3D%22124%22%20text-anchor%3D%22middle%22%20fill%3D%22%23fffdf7%22%20font-family%3D%22system-ui%2C-apple-system%2Csans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2282%22%20letter-spacing%3D%22-2%22%3EEs%3C%2Ftext%3E%3C%2Fsvg%3E">';

const repositoryRoot = fileURLToPath(new URL('../', import.meta.url));

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function normalizeSearchToken(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

const VERB_TENSE_ORDER = [
  'presente',
  'futuro',
  'perfecto',
  'gerundio',
  'indefinido',
  'imperfecto',
  'futuroSimple',
  'condicional',
  'imperativoAfirmativo',
  'imperativoNegativo',
  'subjuntivo',
  'pluscuamperfecto',
  'imperfectoSubjuntivo',
];

const QUICK_VERBS = ['ser', 'estar', 'tener', 'ir', 'hacer', 'poder', 'querer', 'decir', 'saber', 'venir', 'hablar', 'levantarse'];
const TOP_REFERENCE_VERBS = ['ser', 'estar', 'tener', 'ir', 'hacer', 'poder', 'querer', 'decir', 'saber', 'venir', 'salir', 'ver', 'hablar', 'comer', 'vivir'];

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
        description: 'Reklamefritt eksamensverksted i spansk for 10. trinn muntlig, VGS Spansk I, II og III og privatister. Sett 1, spansk verbbøyer og utvidede tider er alltid gratis uten innlogging.',
        author: { '@id': `${EKSAMEN_CANONICAL_ORIGIN}/#organization` },
        publisher: { '@id': `${EKSAMEN_CANONICAL_ORIGIN}/#organization` },
        offers: [
          {
            '@type': 'Offer',
            name: 'Gratis prøveoppgaver (Sett 1), verbbøyer og utvidede tider',
            price: '0',
            priceCurrency: 'NOK',
            url: `${EKSAMEN_CANONICAL_ORIGIN}/`,
          },
          {
            '@type': 'Offer',
            name: 'Skolelisens for én skole eller ett studiested (årlig, uten mva.)',
            price: '4995',
            priceCurrency: 'NOK',
            url: `${EKSAMEN_CANONICAL_ORIGIN}/skole`,
          },
        ],
      },
    ],
  }, null, 2);
}

function contentHash(content) {
  return createHash('sha256').update(content).digest('hex').slice(0, 8);
}

function minifyCss(css) {
  let out = '';
  let quote = '';
  let i = 0;
  while (i < css.length) {
    const ch = css[i];
    if (quote) {
      out += ch;
      if (ch === '\\' && i + 1 < css.length) {
        out += css[i + 1];
        i += 2;
        continue;
      }
      if (ch === quote) quote = '';
      i += 1;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      out += ch;
      i += 1;
      continue;
    }
    if (ch === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      if (end === -1) break;
      i = end + 2;
      continue;
    }
    out += ch;
    i += 1;
  }

  let openBraces = 0;
  for (const ch of out) {
    if (ch === '{') openBraces += 1;
    else if (ch === '}') openBraces -= 1;
    if (openBraces < 0) throw new Error('Unbalanced closing brace in eksamen.css');
  }
  if (openBraces !== 0) throw new Error(`Unbalanced braces in eksamen.css (${openBraces} unclosed)`);

  return `${out
    .replace(/\s+/gu, ' ')
    .replace(/\s*([{};,])\s*/gu, '$1')
    .replace(/;\}/gu, '}')
    .trim()}\n`;
}

function renderTrustPage({ title, description, canonicalPath, currentNav, bodyHtml, extraHeadHtml = '', extraScriptsHtml = '', robots = '', assets }) {
  const canonicalUrl = canonicalPath ? `${EKSAMEN_CANONICAL_ORIGIN}${canonicalPath}` : '';
  const analyticsScriptHtml = canonicalPath ? `  <script defer src="${assets.analyticsJs}" referrerpolicy="no-referrer"></script>` : '';
  const allScriptsHtml = [extraScriptsHtml, analyticsScriptHtml].filter(Boolean).join('\n');
  const navLink = (href, label, key) => `<a href="${href}"${currentNav === key ? ' aria-current="page"' : ''}>${label}</a>`;
  const canonicalTag = canonicalUrl ? `\n  <link rel="canonical" href="${canonicalUrl}">` : '';
  const robotsTag = robots ? `\n  <meta name="robots" content="${esc(robots)}">` : '';
  const ogUrlTag = canonicalUrl ? `\n  <meta property="og:url" content="${canonicalUrl}">` : '';
  return `<!doctype html>
<html lang="nb">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#173a32">
  <meta name="description" content="${esc(description)}">${robotsTag}${canonicalTag}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Spanskeksamen.no">
  <meta property="og:locale" content="nb_NO">${ogUrlTag}
  <meta property="og:title" content="${esc(title)} | Spanskeksamen.no">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${EKSAMEN_CANONICAL_ORIGIN}/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  ${FAVICON_LINK}
  <title>${esc(title)} | Spanskeksamen.no</title>
${extraHeadHtml ? `${extraHeadHtml}\n` : ''}  <link rel="stylesheet" href="${assets.css}">
</head>
<body>
  <a class="skip-link" href="#mainContent">Hopp til hovedinnhold</a>
  <main id="mainContent">
    <div class="brand-topbar">
      <a class="brand-wordmark" href="/">Spanskeksamen.no</a>
      <nav class="top-nav" aria-label="Hovednavigasjon">
        ${navLink('/', 'Eksamensverksted', 'home')}
        ${navLink('/10-trinn', '10. trinn', '10-trinn')}
        ${navLink('/verbboyer', 'Verbbøyer', 'verbboyer')}
        ${navLink('/fsp6219', 'FSP6219', 'fsp6219')}
        ${navLink('/fsp6222', 'FSP6222', 'fsp6222')}
        ${navLink('/psp5830', 'PSP5830', 'psp5830')}
      </nav>
    </div>
${bodyHtml}
    <footer class="portal-footer">
      <p>Oversikt AS (org.nr. 930 687 758), Knappenveien 1A, 5151 Straumsgrend. Kontakt: <a href="mailto:ole@spansk123.no">ole@spansk123.no</a></p>
      <p><a href="/">Eksamensverksted</a> | <a href="/10-trinn">10. trinn muntlig</a> | <a href="/fsp6219">FSP6219 (Spansk I)</a> | <a href="/fsp6222">FSP6222 (Spansk II)</a> | <a href="/psp5830">PSP5830 (Spansk III)</a> | <a href="/verbboyer">Spansk verbbøyer</a> | <a href="/skole">Skolelisens (EHF)</a> | <a href="/about">Om oss</a> | <a href="/contact">Kontakt</a> | <a href="/privacy">Personvern</a></p>
    </footer>
  </main>
${allScriptsHtml ? `${allScriptsHtml}\n` : ''}</body>
</html>
`;
}

function buildFaqJsonLd(canonicalPath, breadcrumbName, resourceNode, faqs) {
  const pageUrl = `${EKSAMEN_CANONICAL_ORIGIN}${canonicalPath}`;
  return `  <script type="application/ld+json">\n${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Spanskeksamen.no', item: `${EKSAMEN_CANONICAL_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: breadcrumbName, item: pageUrl },
        ],
      },
      {
        ...resourceNode,
        url: pageUrl,
        inLanguage: ['nb', 'es'],
        provider: {
          '@type': 'Organization',
          name: 'Oversikt AS',
          taxID: 'NO 930 687 758',
          url: `${EKSAMEN_CANONICAL_ORIGIN}/`,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  }, null, 2)}\n  </script>`;
}

const VGS_SUBJECT_LANDINGS = [
  {
    slug: 'fsp6219',
    code: 'FSP6219',
    trackId: 'vgs-1',
    navKey: 'fsp6219',
    levelName: 'VGS Spansk nivå I (A1–A2)',
    cefrLabel: 'A1–A2-svar',
    title: 'Spansk I eksamen (FSP6219): Oppgaver',
    description:
      'Øv til eksamen i Spansk I (FSP6219) uten innlogging. 6 komplette sett med lesing, luketekster, skriving (120–180 ord) og Svarløft. Sett 1 alltid gratis.',
    heroLead:
      'Kvalitetssikret eksamenstrening laget av norsk spansklærer for Spansk nivå I på videregående og privatister (fagkode FSP6219, LK20). Mer treffsikkert enn tilfeldige KI-oppgaver og mer nyttig enn gamle Udir-PDF-er uten mønstertekster og Svarløft.',
    udirSummary: [
      '<strong>Del 1 (automatisk rettet):</strong> Leseforståelse og tekstforståelse i kontekst (flervalg og utfylling). På Spanskeksamen.no trener du på autentiske A1–A2-lesetekster og sammenhengende 6-lukers språkoppgaver.',
      '<strong>Del 2 (sensorvurdert skriving):</strong> Skriftlig produksjon på spansk vurdert helhetlig etter innhold, struktur, ordforråd og språklig korrekthet. Skriveverkstedet har live ordteller (120–180 ord), aksentlinje og mønstertekster.',
      '<strong>Svarløft og muntlig del:</strong> Hvert sett inneholder tre-nivås Svarløft (Grunnleggende, Sammenhengende, Utdypet og selvstendig), muntlige spørsmål og ekstra lytteøving fra Spania og Mexico.',
    ],
    grammarChecklist: [
      'Presens av regelrette, uregelrette og stammeendringsverb (bl.a. poder, querer, tener, ir, ser, estar)',
      'Presens perfektum (he/has/ha/hemos/habéis/han + partisipp) om erfaringer nylig',
      'Enkel fremtid med ir a + infinitiv for planer og ønsker fremover',
      'Sikkert skille mellom ser, estar og hay i beskrivelser og stedsangivelser',
      'Gustar i entall og flertall (me gusta vs. me gustan, le gusta vs. le gustan)',
      'Sentrale bindeord som porque, pero, además, aunque, sin embargo og por eso',
    ],
    faqs: [
      {
        q: 'Hva består skriftlig eksamen i Spansk I (FSP6219) av etter LK20?',
        a: 'Sentralgitt skriftlig eksamen i FSP6219 er todelt med Del 1 (automatisk rettet leseforståelse og tekstforståelse i kontekst) og Del 2 (skriftlig produksjon vurdert av sensor). I tillegg gjennomføres muntlig eksamen lokalt for elever eller hos fylkeskommunen for privatister.',
      },
      {
        q: 'Passer FSP6219-oppgavene også for privatister, og hva er gratis?',
        a: 'Ja. Alle seks oppgavesettene dekker lesing, språk i kontekst, skriving (120–180 ord) og muntlig med Svarløft uten innlogging. Verbbøyer, Utvidede tider og Sett 1 er alltid gratis. I vinter (desember–februar) står alle seks settene åpne for gratis testing; fra 1. mars 2027 låses Sett 2–6 opp med engangs Eksamenspass eller skolelisens.',
      },
      {
        q: 'Hvilke verbtider bør jeg kunne godt til Spansk I?',
        a: 'På nivå I (A1–A2) bør du beherske presens, presens perfektum, enkel fremtid (ir a + infinitiv) og gerundium (estar + -ando/-iendo), samt kjenne igjen enkle fortidsfortellinger. Bruk gjerne vår åpne spanske verbbøyer for rask oversikt.',
      },
      {
        q: 'Lagres tekstene jeg skriver i skriveverkstedet på noen server?',
        a: 'Nei. Alle kladder lagres kun lokalt i din egen nettleser (localStorage) og sendes aldri til Oversikt AS eller noen tredjepart.',
      },
    ],
  },
  {
    slug: 'fsp6222',
    code: 'FSP6222',
    trackId: 'vgs-2',
    navKey: 'fsp6222',
    levelName: 'VGS Spansk nivå II (A2)',
    cefrLabel: 'A2-svar',
    eyebrow: 'Fagkode FSP6222 (LK20) — VGS Spansk II og privatist',
    h1: 'Øv på ekte FSP6222-oppgaver – og se nøyaktig hva som løfter et A2-svar',
    title: 'Spansk II eksamen (FSP6222): Oppgaver',
    description:
      'Øv til eksamen i Spansk II (FSP6222) uten konto. 6 A2-sett med lesing, 10-lukers grammatikk, kortsvar, langsvar og Svarløft. Sett 1 alltid gratis.',
    heroLead:
      'Laget av norsk spansklærer for VGS Spansk II og privatister (LK20). Få 6 komplette prøveeksamener med fasit, 10-lukers grammatikk, 12 kommenterte mønstertekster for Del 2A og 2B og Svarløft – der gamle Udir-PDF-er mangler fasit og ChatGPT ofte bommer på A2-nivået.',
    udirSummary: [
      '<strong>Del 1 (automatisk rettet):</strong> Leseforståelse og tekstforståelse i kontekst (flervalg, kobling og utfylling). Hvert sett på Spanskeksamen.no gir 5 lesespørsmål og en sammenhengende 10-lukers grammatikktekst.',
      '<strong>Del 2A kortsvar (60–100 ord) og Del 2B langsvar (150–200 ord):</strong> Sensorvurdert skriving med både samhandlingsmelding til en venn og lengre meningstekst eller blogg, med ordteller, aksentlinje og fulle A2-mønstertekster.',
      '<strong>Svarløft og muntlig del:</strong> Sammenlign tre besvarelser (Grunnleggende, Sammenhengende, Utdypet og selvstendig) på hvert tema, og øv på muntlige oppfølgingsspørsmål.',
    ],
    grammarChecklist: [
      'Sikker veksling mellom preteritum (indefinido) for avsluttede hendelser og imperfektum (imperfecto) for bakgrunn og vaner før',
      'Presens og nær fremtid med ir a + infinitiv i naturlige planer',
      'Enkel kondisjonalis (condicional simple) for ønsker, forslag og råd (me gustaría, sería, viajaría, probaría)',
      'Direkte og indirekte objektspronomen (te escribo, te recomiendo, lo probé, nos ayudaron)',
      'Nøytralt lo for vurderinger (lo mejor, lo peor, lo bueno es que, lo más importante)',
      'Artikler, determinativer, preposisjoner og faste meldingsfraser (Gracias por escribirme, Espero que estés bien)',
    ],
    faqs: [
      {
        q: 'Hva skiller Del 2A og Del 2B i Spansk II (FSP6222)?',
        a: 'I Del 2 skriver du både kortere samhandlings- eller formidlingstekster (som en personlig svarmelding på 60–100 ord) og lengre sammenhengende tekster (150–200 ord) der du forteller, sammenligner og begrunner egne meninger på A2-nivå.',
      },
      {
        q: 'Trenger jeg konjunktiv eller før-fortid på FSP6222?',
        a: 'Nei, på Spansk II (A2) er kjernefokuset trygg kontroll på presens, nær fremtid (ir a + infinitiv), preteritum mot imperfektum, enkel kondisjonalis, objektspronomen og nøytralt lo, i tillegg til faste høflighetsfraser som «Espero que estés bien».',
      },
      {
        q: 'Hvordan fungerer Svarløft-eksemplene?',
        a: 'For hvert tema ser du tre eksempelsvar på samme spørsmål: Grunnleggende, Sammenhengende og Utdypet og selvstendig. Det viser konkret hvordan bindeord, fortidskontrast og nøytralt lo løfter språket uten tallkarakterer.',
      },
      {
        q: 'Koster Spanskeksamen.no noe eller krever det Feide-innlogging?',
        a: 'Tjenesten krever aldri innlogging eller Feide og er 100 % reklamefri. Spansk verbbøyer, Utvidede tider og Sett 1 på hvert nivå er alltid gratis. I vinter (desember–februar) står alle seks FSP6222-settene åpne for gratis testing, og fra 1. mars 2027 låses Sett 2–6 opp med et engangs Eksamenspass (ingen abonnement) eller skolelisens.',
      },
    ],
  },
  {
    slug: 'psp5830',
    code: 'PSP5830',
    trackId: 'vgs-3',
    navKey: 'psp5830',
    levelName: 'VGS Spansk nivå III (B1–B2)',
    cefrLabel: 'B1–B2-svar',
    title: 'Spansk III eksamen (PSP5830): Oppgaver',
    description:
      'Øv til eksamen i Spansk III (PSP5830) uten konto. 5 B1–B2-sett med lesing, luketekster, sjangervalg og Svarløft. Sett 1 alltid gratis.',
    heroLead:
      'Kvalitetssikret eksamenstrening laget av norsk spansklærer for programfaget Spansk nivå III (fagkode PSP5830, LK20) og privatister. Fem komplette samfunns- og kultursett på B1–B2-nivå med formelt og uformelt sjangervalg, ekte lyd og tre-nivås Svarløft.',
    udirSummary: [
      '<strong>Del 1A og 1B (lesing og språk i kontekst):</strong> Lengre autentiske tekster (265–330 ord, 6 spørsmål) kombinert med sammenhengende 10–11-lukers tekster på B1–B2-nivå.',
      '<strong>Del 2 med sjangervalg (220–320 ord):</strong> Velg mellom formell sjanger (kronikk, leserinnlegg, søknad, kulturartikkel) og uformell sjanger (blogg, personlig brev) med tilpassede disposisjoner, frasebanker og fulle mønstertekster.',
      '<strong>Svarløft, lytting og muntlig:</strong> Tre-nivås Svarløft på alle 5 temaer (medier, masseturisme, utdanning/arbeid, demokrati/politikk og kunst), pluss regionale lytteopptak fra Spania (es-ES) og Colombia (es-CO).',
    ],
    grammarChecklist: [
      'Sammenhengende fortidssystem: preteritum (indefinido), imperfektum (imperfecto) og pluskvamperfektum (pluscuamperfecto: había + partisipp)',
      'Konjunktiv i nåtid (presente de subjuntivo) ved ønsker, vurderinger, råd og formål (ojalá, es fundamental que, para que)',
      'Imperfektum konjunktiv (imperfecto de subjuntivo) i hypotetiske si-setninger kombinert med kondisjonalis (si tuvieran ... podrían)',
      'Futurum (futuro simple) og kondisjonalis for fremtidsvurderinger og drøfting',
      'Bevisst registerkontroll mellom saklig/formell stil og personlig/uformell stil (tú / vosotros / usted)',
      'Presise argumenterende bindeord (no obstante, lejos de, a lo largo de, en definitiva, por un lado / por otro lado)',
    ],
    faqs: [
      {
        q: 'Hva skiller eksamen i Spansk III (PSP5830) fra Spansk II (FSP6222)?',
        a: 'På nivå III (B1–B2) er lesetekstene lengre og mer analytiske, tekstlengden i skriving øker til 220–320 ord med tydeligere krav til register og sjanger, og grammatikken utvides med pluskvamperfektum, futurum, hypotetiske si-setninger og konjunktiv (subjuntivo).',
      },
      {
        q: 'Hvilke fem temaer kan jeg trene på for PSP5830?',
        a: 'De fem eksamenssettene dekker sosiale medier og identitet, masseturisme og bærekraft, utdanning og arbeidsliv, demokrati og politikk, samt kunst og kultur som samfunnsstemme i Spania og Latin-Amerika.',
      },
      {
        q: 'Kan jeg øve på verbtidene for Spansk III hver for seg?',
        a: 'Ja. Du kan kombinere eksamenssettene med Hurtigtrener for utvidede tider (/?spor=tider) og vår åpne spanske verbbøyer (/verbboyer) som viser alle 13 tider inkludert pluskvamperfektum og begge konjunktivtider.',
      },
      {
        q: 'Fungerer siden til privatisteksamen i PSP5830?',
        a: 'Ja. Privatister får full trening med mønstertekster i formell og uformell sjanger, regionale lydopptak og muntlige drøftingsspørsmål uten innlogging. Verbbøyer, Utvidede tider og Sett 1 er alltid gratis, og hele oppgavebanken står åpen i vintertest frem til 1. mars 2027. Fra 1. mars låses Sett 2–5 opp med et engangs Eksamenspass eller skolelisens.',
      },
    ],
  },
];

function loadExamWorkshopData(eksamenDir) {
  return readFile(path.join(eksamenDir, 'exam-data.js'), 'utf8').then((source) => {
    const sandbox = {};
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    vm.runInNewContext(source, sandbox);
    return sandbox.EXAM_WORKSHOP_DATA;
  });
}

function buildSubjectLandingHtml(spec, examData, assets) {
  const track = examData?.tracks?.[spec.trackId];
  const sets = track?.sets || [];
  const otherSubjects = VGS_SUBJECT_LANDINGS.filter((item) => item.slug !== spec.slug);

  const setsHtml = sets
    .map((set, idx) => {
      const details = [];
      if (set.readingTask?.textTitle) details.push(`<li><strong>Del 1A lesetekst:</strong> <span lang="es">${esc(set.readingTask.textTitle)}</span> (${set.readingTask.questions.length} spørsmål)</li>`);
      if (set.languageTask?.clozeTitle) details.push(`<li><strong>Del 1B luketekst:</strong> <span lang="es">${esc(set.languageTask.clozeTitle)}</span> (${set.languageTask.questions.length} luker i kontekst)</li>`);
      if (set.shortWritingTask) details.push(`<li><strong>Del 2A kortsvar:</strong> ${set.shortWritingTask.targetMin}–${set.shortWritingTask.targetMax} ord (samhandlingsmelding)</li>`);
      if (set.writingTask) {
        const genreNote = Array.isArray(set.writingTask.genreChoices) && set.writingTask.genreChoices.length === 2
          ? ' med formell/uformell sjangervelger'
          : '';
        details.push(`<li><strong>${set.shortWritingTask ? 'Del 2B langsvar' : 'Del 2 skriving'}:</strong> ${set.writingTask.targetMin}–${set.writingTask.targetMax} ord${genreNote}</li>`);
      }
      if (set.listeningTask) details.push(`<li><strong>Ekstra lytting:</strong> ${esc(set.listeningTask.variantLabel)} (forhåndsinnspilt lyd)</li>`);
      if (set.gradeCompass?.questionEs) details.push(`<li><strong>Svarløft (3 nivåer):</strong> <span lang="es">«${esc(set.gradeCompass.questionEs)}»</span></li>`);
      const freeTag = idx === 0 ? ' <span class="badge badge-ok">Alltid gratis</span>' : '';
      const cardClass = idx === 0 ? 'seo-set-card is-clickable' : 'seo-set-card';
      const setActionHtml = idx === 0
        ? `\n          <a class="seo-set-cta" href="/?spor=${esc(spec.trackId)}#section-lesing">Start Sett 1 gratis nå →</a>`
        : '';
      return `        <article class="${cardClass}">
          <p class="mb-0"><span class="badge">${esc(set.themeBadge)}</span>${freeTag}</p>
          <h3>${esc(set.title)}</h3>
          <ul>
            ${details.join('\n            ')}
          </ul>${setActionHtml}
        </article>`;
    })
    .join('\n');

  const firstCompass = sets[0]?.gradeCompass;
  const proofLevels = Array.isArray(firstCompass?.levels) && firstCompass.levels.length >= 3
    ? [firstCompass.levels[0], firstCompass.levels[firstCompass.levels.length - 1]]
    : [];
  const proofPreviewHtml = proofLevels.length === 2
    ? `    <section class="card proof-preview-section" aria-labelledby="proofPreviewTitle">
      <p class="eyebrow">Bevis fra Sett 1</p>
      <h2 id="proofPreviewTitle">Slik ser Svarløft ut i praksis for ${esc(spec.code)}</h2>
      <p class="lead">Samme eksamensspørsmål: <span lang="es">«${esc(firstCompass.questionEs)}»</span> — se forskjellen mellom et kort basissvar og et sterkt ${esc(spec.cefrLabel || 'eksamenssvar')}:</p>
      <div class="proof-preview-grid">
${proofLevels
  .map(
    (lvl, idx) => `        <article class="compass-card${idx === 1 ? ' grade-high' : ''}">
          <h3>${esc(lvl.grade)}</h3>
          <small>${esc(lvl.label)}</small>
          <p class="compass-spanish" lang="es">${esc(lvl.spanish)}</p>
          <p class="status-note">${esc(lvl.norwegianWhy)}</p>
          <ul class="compass-highlights">
            ${lvl.highlights.map((h) => `<li>${esc(h)}</li>`).join('\n            ')}
          </ul>
        </article>`,
  )
  .join('\n')}
      </div>
      <div class="toolbar-row mt-md mb-0">
        <a class="btn-secondary" href="/?spor=${esc(spec.trackId)}#section-kompass">Se alle tre nivåene i Sett 1</a>
      </div>
    </section>

`
    : '';

  const faqHtml = spec.faqs
    .map(
      (item) => `        <details class="seo-faq-item">
          <summary>${esc(item.q)}</summary>
          <p>${esc(item.a)}</p>
        </details>`,
    )
    .join('\n');

  const jsonLd = buildFaqJsonLd(
    `/${spec.slug}`,
    `${spec.code} (${spec.levelName})`,
    {
      '@type': 'LearningResource',
      name: spec.title,
      description: spec.description,
      educationalLevel: spec.levelName,
      learningResourceType: 'Exam preparation workshop',
      teaches: spec.grammarChecklist,
    },
    spec.faqs,
  );

  return renderTrustPage({
    title: spec.title,
    description: spec.description,
    canonicalPath: `/${spec.slug}`,
    currentNav: spec.navKey,
    extraHeadHtml: jsonLd,
    assets,
    bodyHtml: `    <header class="page-header">
      <p class="eyebrow">${esc(spec.eyebrow || `Fagkode ${spec.code} (LK20)`)}</p>
      <h1>${esc(spec.h1 || `${spec.levelName}: Eksamenstrening for ${spec.code}`)}</h1>
      <p class="lead">${esc(spec.heroLead)}</p>
      <div class="toolbar-row mt-sm mb-0">
        <a class="btn-primary" href="/?spor=${esc(spec.trackId)}#section-lesing">Prøv Sett 1 gratis nå (ingen innlogging)</a>
      </div>
      <p class="hero-cta-note">Full prøveeksamen med fasit og mønstertekster. Klar på 5 sekunder.</p>
    </header>

${proofPreviewHtml}    <section class="card" aria-labelledby="setsOverviewTitle">
      <h2 id="setsOverviewTitle">${sets.length} komplette øvingssett for ${esc(spec.code)}</h2>
      <p class="lead">Spansk verbbøyer, Utvidede tider og Sett 1 på hvert nivå er alltid gratis uten innlogging. I vinter (desember–februar) står alle oppgavesettene åpne for gratis testing, og fra 1. mars 2027 låses Sett 2 og oppover opp med et engangs Eksamenspass (ingen abonnement) eller skolelisens.</p>
      <div class="seo-grid">
${setsHtml}
      </div>
      <div class="toolbar-row mt-md mb-0">
        <a class="btn-primary" href="/?spor=${esc(spec.trackId)}">Åpne alle ${sets.length} ${esc(spec.code)}-sett i Eksamensverkstedet</a>
        <a class="btn-secondary" href="/?spor=tider">Øv på utvidede verbtider</a>
      </div>
    </section>

    <section class="card" aria-labelledby="udirStructureTitle">
      <h2 id="udirStructureTitle">Slik er eksamen i ${esc(spec.code)} bygget opp</h2>
      <ul>
        ${spec.udirSummary.map((line) => `<li>${line}</li>`).join('\n        ')}
      </ul>
    </section>

    <section class="card" aria-labelledby="grammarChecklistTitle">
      <h2 id="grammarChecklistTitle">Kjernestoff og grammatikk du bør mestre til ${esc(spec.code)}</h2>
      <ul>
        ${spec.grammarChecklist.map((point) => `<li>${esc(point)}</li>`).join('\n        ')}
      </ul>
    </section>

    <section class="card" aria-labelledby="faqTitle">
      <h2 id="faqTitle">Ofte stilte spørsmål om ${esc(spec.code)}</h2>
      <div class="seo-faq-list">
${faqHtml}
      </div>
    </section>

    <section class="card" aria-labelledby="relatedLinksTitle">
      <h2 id="relatedLinksTitle">Andre eksamensnivåer og ressurser</h2>
      <div class="toolbar-row mb-0">
        ${otherSubjects.map((o) => `<a class="btn-secondary" href="/${esc(o.slug)}">${esc(o.code)} (${esc(o.levelName)})</a>`).join('\n        ')}
        <a class="btn-secondary" href="/10-trinn">10. trinn muntlig eksamen</a>
        <a class="btn-secondary" href="/verbboyer">Spansk verbbøyer</a>
      </div>
    </section>`,
  });
}

function buildTenTrinnLandingHtml(examData, assets) {
  const track = examData?.tracks?.['10-trinn'];
  const tasks = track?.tasks || [];
  const totalQuestions = tasks.reduce((sum, task) => sum + (task.examinerQuestions?.length || 0), 0);
  const title = 'Muntlig eksamen spansk 10. trinn: Oppgaver';
  const description =
    'Øv til muntlig eksamen i spansk på 10. trinn uten konto. 6 temaoppgaver, stikkordbygger, 26 sensorspørsmål med lyd og tre-nivås Svarløft.';

  const tasksHtml = tasks
    .map((task, idx) => {
      const freeTag = idx === 0 ? ' <span class="badge badge-ok">Alltid gratis</span>' : '';
      return `        <article class="seo-set-card">
          <p class="mb-0"><span class="badge">${esc(task.themeBadge)}</span>${freeTag}</p>
          <h3>Oppgave ${idx + 1}: ${esc(task.title)}</h3>
          <ul>
            <li><strong>Spansk tema:</strong> <span lang="es">${esc(task.spanishTitle)}</span></li>
            <li><strong>Sensorspørsmål med lyd:</strong> ${task.examinerQuestions.length} innspilte spørsmål med norsk støtte og tipssvar</li>
            <li><strong>Svarløft (3 nivåer):</strong> <span lang="es">«${esc(task.gradeCompass.questionEs)}»</span></li>
          </ul>
        </article>`;
    })
    .join('\n');

  const checklist = [
    'Presens for hverdag, skole, familie, hobbyer og egne meninger (med porque og por eso)',
    'Presens perfektum (he/has/ha/hemos/habéis/han + partisipp) for erfaringer og det du har gjort nylig',
    'Enkel fremtid med ir a + infinitiv (voy a, vas a, va a) for planer, helger og drømmereiser',
    'Sikkert skille mellom ser, estar og hay i beskrivelser og stedsangivelser',
    'Sentrale bindeord som además, sin embargo, por ejemplo, primero og en conclusión',
    'Samtalestrategier når du står fast: be om gjentakelse, kjøpe tenketid og forklare rundt ord du mangler',
  ];

  const faqs = [
    {
      q: 'Hvordan bruker jeg 48-timers forberedelsestid til muntlig eksamen i spansk på 10. trinn?',
      a: 'Start med å bygge 4–5 korte stikkordskort i stedet for et ferdig manus du leser opp. Planlegg minst to setninger i presens perfektum og to i enkel fremtid (voy a), øv høyt på uforberedte sensorspørsmål med lyd, og sammenlign eget svar med tre-nivås Svarløft.',
    },
    {
      q: 'Hvilke tidsformer holder til et selvstendig muntlig svar på 10. trinn?',
      a: 'På ungdomsskolen (LK20) holder det å mestre presens, presens perfektum (he + partisipp) og enkel fremtid (ir a + infinitiv). Du trenger ikke mer avanserte fortidsformer for å levere et godt, sammenhengende og selvstendig svar.',
    },
    {
      q: 'Kan jeg skrive ut stikkordarket mitt før eksamen?',
      a: 'Ja. Stikkordbyggeren på Spanskeksamen.no lagrer notatene lokalt i nettleseren din (aldri på vår server) og har egen utskriftsvisning slik at du kan skrive ut eller lagre stikkordene som PDF.',
    },
    {
      q: 'Hva er gratis på 10. trinn muntlig, og hva koster resten?',
      a: 'Spansk verbbøyer og Oppgave 1 er alltid gratis uten innlogging. I vinter (desember–februar) står alle seks oppgavene åpne for gratis testing. Fra 1. mars 2027 låses Oppgave 2–6 opp med et engangs Eksamenspass (ingen abonnement) eller ungdomsskolens skolelisens.',
    },
  ];

  const faqHtml = faqs
    .map(
      (item) => `        <details class="seo-faq-item">
          <summary>${esc(item.q)}</summary>
          <p>${esc(item.a)}</p>
        </details>`,
    )
    .join('\n');

  const jsonLd = buildFaqJsonLd(
    '/10-trinn',
    '10. trinn muntlig eksamen',
    {
      '@type': 'LearningResource',
      name: title,
      description,
      educationalLevel: 'Ungdomsskole 10. trinn (A1)',
      learningResourceType: 'Oral exam preparation workshop',
      teaches: checklist,
    },
    faqs,
  );

  return renderTrustPage({
    title,
    description,
    canonicalPath: '/10-trinn',
    currentNav: '10-trinn',
    extraHeadHtml: jsonLd,
    assets,
    bodyHtml: `    <header class="page-header">
      <p class="eyebrow">Ungdomsskole 10. trinn (LK20)</p>
      <h1>Muntlig eksamen i spansk på 10. trinn</h1>
      <p class="lead">Kvalitetssikret øving laget av norsk spansklærer for 48-timers forberedelse og muntlig eksamen. Øv på ekte eksamenstemaer, ${totalQuestions} forhåndsinnspilte sensorspørsmål, samtalestrategier og tre-nivås Svarløft — uten innlogging og uten reklame.</p>
      <div class="toolbar-row mt-sm mb-0">
        <a class="btn-primary" href="/?spor=10-trinn">Start 10. trinn muntlig i Eksamensverkstedet</a>
        <a class="btn-secondary" href="/verbboyer">Åpne spansk verbbøyer</a>
      </div>
    </header>

    <section class="card" aria-labelledby="tenStructureTitle">
      <h2 id="tenStructureTitle">Slik trener du i tre rolige steg</h2>
      <ul>
        <li><strong>Steg 1 — Oppgave og stikkord:</strong> Velg temaet du har trukket eller vil øve på, bygg korte stikkordskort med innebygd frasebank og skriv ut rent stikkordark.</li>
        <li><strong>Steg 2 — Øv med sensor:</strong> Lytt til ${totalQuestions} forhåndsinnspilte spanske sensorspørsmål, test valgfritt eget lydopptak lokalt i nettleseren (aldri lastet opp), og sjekk norsk støtte og tipssvar.</li>
        <li><strong>Steg 3 — Strategier og Svarløft:</strong> Øv på hva du sier når du står fast i samtalen, og se konkret hva som skiller et grunnleggende svar fra et utdypet og selvstendig svar på tre nivåer.</li>
      </ul>
    </section>

    <section class="card" aria-labelledby="tenTasksTitle">
      <h2 id="tenTasksTitle">${tasks.length} komplette muntlige eksamenstemaer for 10. trinn</h2>
      <p class="lead">Spansk verbbøyer og Oppgave 1 er alltid gratis uten innlogging. I vinter (desember–februar) står alle seks oppgavene åpne for gratis testing. Fra 1. mars 2027 låses Oppgave 2–6 opp med et engangs Eksamenspass for 10. trinn muntlig eller ungdomsskolens skolelisens.</p>
      <div class="seo-grid">
${tasksHtml}
      </div>
      <div class="toolbar-row mt-md mb-0">
        <a class="btn-primary" href="/?spor=10-trinn">Åpne 10. trinn muntlig nå</a>
        <a class="btn-secondary" href="/verbboyer">Slå opp 3 kjernetider i verbbøyeren</a>
      </div>
    </section>

    <section class="card" aria-labelledby="tenChecklistTitle">
      <h2 id="tenChecklistTitle">Kjernestoff som løfter svaret på 10. trinn</h2>
      <ul>
        ${checklist.map((point) => `<li>${esc(point)}</li>`).join('\n        ')}
      </ul>
    </section>

    <section class="card" aria-labelledby="tenFaqTitle">
      <h2 id="tenFaqTitle">Ofte stilte spørsmål om muntlig eksamen på 10. trinn</h2>
      <div class="seo-faq-list">
${faqHtml}
      </div>
    </section>

    <section class="card" aria-labelledby="tenRelatedTitle">
      <h2 id="tenRelatedTitle">Videregående og andre ressurser</h2>
      <div class="toolbar-row mb-0">
        <a class="btn-secondary" href="/fsp6219">FSP6219 (VGS Spansk I)</a>
        <a class="btn-secondary" href="/fsp6222">FSP6222 (VGS Spansk II)</a>
        <a class="btn-secondary" href="/psp5830">PSP5830 (VGS Spansk III)</a>
        <a class="btn-secondary" href="/verbboyer">Spansk verbbøyer</a>
      </div>
    </section>`,
  });
}

function buildSkoleHtml(assets) {
  const title = 'Skolelisens for VGS og privatistskoler';
  const description =
    'Skolelisens for Spanskeksamen.no: 4 995 kr/år per skole eller studiested (uten mva.). Alle 17 VGS-sett og 10. trinn muntlig med EHF og null elevdata.';
  const orderSubject = encodeURIComponent('Bestilling av skolelisens (EHF): Spanskeksamen.no');
  const orderBody = encodeURIComponent(
    'Hei Ole Henrik,\n\nVi ønsker å bestille skolelisens for Spanskeksamen.no med EHF-faktura.\n\nSkole / studiested:\nKontaktperson:\nBestillerreferanse / ressursnummer (for EHF):\nAntall studiesteder (hvis mer enn ett):',
  );
  const quoteSubject = encodeURIComponent('Tilbud på kjedeavtale / flere studiesteder: Spanskeksamen.no');
  const quoteBody = encodeURIComponent(
    'Hei Ole Henrik,\n\nVi ønsker tilbud på skolelisens for flere studiesteder på Spanskeksamen.no.\n\nSkolegruppe / privatistaktør:\nAntall studiesteder:\nKontaktperson:',
  );

  const jsonLd = `  <script type="application/ld+json">\n${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Spanskeksamen.no', item: `${EKSAMEN_CANONICAL_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Skolelisens (EHF)', item: `${EKSAMEN_CANONICAL_ORIGIN}/skole` },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${EKSAMEN_CANONICAL_ORIGIN}/skole#webpage`,
        url: `${EKSAMEN_CANONICAL_ORIGIN}/skole`,
        name: `${title} | Spanskeksamen.no`,
        inLanguage: 'nb',
        description,
        mainEntity: {
          '@type': 'Offer',
          name: 'Skolelisens Spanskeksamen.no (én skole eller ett studiested, årlig)',
          price: '4995',
          priceCurrency: 'NOK',
          url: `${EKSAMEN_CANONICAL_ORIGIN}/skole`,
          seller: {
            '@type': 'Organization',
            name: 'Oversikt AS',
            taxID: 'NO 930 687 758',
            url: `${EKSAMEN_CANONICAL_ORIGIN}/`,
          },
        },
      },
    ],
  }, null, 2)}\n  </script>`;

  return renderTrustPage({
    title,
    description,
    canonicalPath: '/skole',
    currentNav: 'skole',
    extraHeadHtml: jsonLd,
    assets,
    bodyHtml: `    <header class="page-header">
      <p class="eyebrow">For VGS, privatistskoler og ungdomsskoler</p>
      <h1>Skolelisens for Spanskeksamen.no</h1>
      <p class="lead">Gi alle spansklærere og elever full tilgang til samtlige 17 VGS-sett og 10. trinn muntlig med én felles skolekode samme dag — helt uten elevkontoer og med null lagring av elevdata på våre servere.</p>
    </header>

    <section class="card" aria-labelledby="skolePricingTitle">
      <h2 id="skolePricingTitle">Enkel og forutsigbar årspris</h2>
      <div class="seo-grid">
        <article class="seo-set-card">
          <p class="mb-0"><span class="badge badge-ok">Én skole / ett studiested</span></p>
          <h3>4 995 kr/år (uten mva.)</h3>
          <ul>
            <li>Gjelder én skole eller ett studiested — alle lærere og elever ved studiestedet</li>
            <li>Alle 17 komplette VGS-sett (6 i FSP6219, 6 i FSP6222, 5 i PSP5830), 6 muntlige oppgaver for 10. trinn, Utvidede tider og 78-verbs Verbbøyer</li>
            <li>Én felles skolekode levert samme dag mot EHF-referanse — ingen IT-integrasjon eller elevkontoer</li>
            <li><strong>Ingen automatisk fornyelse:</strong> lisensen løper i 12 måneder og fornyes bare når dere selv ønsker det</li>
          </ul>
        </article>
        <article class="seo-set-card">
          <p class="mb-0"><span class="badge">Flere studiesteder / kjede</span></p>
          <h3>Tilbud etter antall studiesteder</h3>
          <ul>
            <li>Skreddersydd avtale for privatistkjeder og skolegrupper med flere studiesteder</li>
            <li>Én samlet EHF-faktura og enkel skolekode-leveranse til alle studiesteder</li>
            <li>Ingen automatisk fornyelse og full dataminimering uten elevkontoer</li>
            <li>Ta kontakt med antall studiesteder, så får dere et skriftlig tilbud samme dag</li>
          </ul>
        </article>
      </div>
      <div class="toolbar-row mt-md mb-0">
        <a class="btn-primary" href="mailto:ole@spansk123.no?subject=${orderSubject}&amp;body=${orderBody}">Bestill med EHF-faktura (skolekode samme dag)</a>
        <a class="btn-secondary" href="mailto:ole@spansk123.no?subject=${quoteSubject}&amp;body=${quoteBody}">Be om tilbud for flere studiesteder</a>
      </div>
    </section>

    <section class="card" aria-labelledby="skoleTimelineTitle">
      <h2 id="skoleTimelineTitle">Vintertest, personvern og skoleeiers vurdering</h2>
      <ul>
        <li><strong>Åpen vintertest frem til 1. mars 2027:</strong> Verbbøyer, Utvidede tider og Sett 1 på hvert nivå er alltid gratis. Frem til 1. mars 2027 står alle oppgavesettene åpne for gratis testing i <a href="/">Eksamensverkstedet</a> slik at fagseksjonen kan prøve dem med elever før vårens eksamensperiode. Fra 1. mars 2027 krever Sett 2 og oppover skolelisens eller engangs Eksamenspass.</li>
        <li><strong>Null elevdata på våre servere:</strong> Ingen elevkontoer, ingen skrivekladder eller lydopptak sendes til server, og ingen reklame. Skoleeier vurderer og godkjenner fortsatt digitale verktøy lokalt i tråd med Udirs råd. Se <a href="/privacy">personvernerklæringen</a> for komplett URL-liste og IKT-grunnlag.</li>
        <li><strong>Ungdomsskole (8.–10. trinn)?</strong> Skoler som bestiller skolelisens på søstertjenesten <a href="https://www.spansk123.no/laerer/" target="_blank" rel="noopener">Spansk på 1-2-3</a> (46 ferdige 45-minutters undervisningstimer, 4 995 kr/år uten mva.) får 10. trinn muntlig på Spanskeksamen.no inkludert i samme lisens fra våren 2027.</li>
        <li><strong>Leverandør og mva.:</strong> Oversikt AS (org.nr. 930 687 758), Ole Henrik Vik, <a href="mailto:ole@spansk123.no">ole@spansk123.no</a>. Priser er oppgitt uten mva. så lenge Oversikt AS ikke er mva-registrert (offentlige skoler og godkjente friskoler har momskompensasjon ved eventuell senere mva-registrering).</li>
      </ul>
    </section>`,
  });
}

async function buildVerbboyerDataset(root) {
  const raw = JSON.parse(await readFile(path.join(root, 'src', 'data', 'verbs.json'), 'utf8'));
  const verbObjects = Object.values(raw.verbs || {});
  const verbs = verbObjects.map((verb) => {
    const tenses = {};
    const searchTokens = new Set([
      normalizeSearchToken(verb.infinitive),
      normalizeSearchToken(verb.translation),
      normalizeSearchToken(verb.participio),
      normalizeSearchToken(verb.gerundio),
    ]);

    for (const tenseId of VERB_TENSE_ORDER) {
      const forms = getVerbConjugationForms(verb, tenseId);
      const pronouns = isImperativeTense(tenseId) ? IMPERATIVE_PRONOUNS : SUBJECT_PRONOUNS;
      const rows = [];
      for (let i = 0; i < pronouns.length; i += 1) {
        const pronoun = pronouns[i];
        const form = forms[i];
        if (!pronoun || !form) continue;
        let displayForm = form;
        searchTokens.add(normalizeSearchToken(form));
        if (tenseId === 'imperfectoSubjuntivo') {
          const seVariant = deriveImperfectoSubjuntivoSeVariant(form);
          if (seVariant && seVariant !== form) {
            displayForm = `${form} / ${seVariant}`;
            searchTokens.add(normalizeSearchToken(seVariant));
          }
        }
        rows.push({ pronoun, form: displayForm });
      }
      tenses[tenseId] = rows;
    }

    return {
      infinitive: verb.infinitive,
      translation: verb.translation,
      type: verb.type,
      reflexive: Boolean(verb.reflexive),
      participio: verb.participio,
      gerundio: verb.gerundio,
      tenses,
      searchIndex: [...searchTokens].filter(Boolean).join(' '),
    };
  });

  verbs.sort((a, b) => a.infinitive.localeCompare(b.infinitive, 'es'));

  return {
    totalVerbs: verbs.length,
    tenseLabels: VERB_TENSE_LABELS,
    verbs,
  };
}

function buildVerbboyerHtml(dataset, assets) {
  const byInf = new Map(dataset.verbs.map((v) => [v.infinitive, v]));
  const initialVerb = byInf.get('ser') || dataset.verbs[0];
  const quickVerbs = QUICK_VERBS.map((inf) => byInf.get(inf)).filter(Boolean);
  const topRefVerbs = TOP_REFERENCE_VERBS.map((inf) => byInf.get(inf)).filter(Boolean);

  const initialCardsHtml = VERB_TENSE_ORDER.map((tenseId) => {
    const rows = initialVerb.tenses[tenseId] || [];
    const label = dataset.tenseLabels[tenseId] || tenseId;
    const captionId = `verb-caption-${tenseId}`;
    const bodyRows = rows
      .map((r) => `              <tr><th scope="row" lang="es">${esc(r.pronoun)}</th><td lang="es">${esc(r.form)}</td></tr>`)
      .join('\n');
    return `        <article class="verb-tense-card">
          <div class="verb-table-wrap" role="region" tabindex="0" aria-labelledby="${captionId}">
            <table class="verb-table">
              <caption id="${captionId}">${esc(label)}</caption>
              <thead><tr><th scope="col">Person</th><th scope="col">Bøyning</th></tr></thead>
              <tbody>
${bodyRows}
              </tbody>
            </table>
          </div>
        </article>`;
  }).join('\n');

  const topTableRowsHtml = topRefVerbs
    .map((v) => {
      const pres = v.tenses.presente?.[0]?.form || '';
      const pret = v.tenses.indefinido?.[0]?.form || '';
      const imp = v.tenses.imperfecto?.[0]?.form || '';
      const perf = v.tenses.perfecto?.[0]?.form || '';
      return `            <tr>
              <th scope="row" lang="es"><a href="/verbboyer?verb=${encodeURIComponent(v.infinitive)}">${esc(v.infinitive)}</a></th>
              <td>${esc(v.translation)}</td>
              <td lang="es">${esc(pres)}</td>
              <td lang="es">${esc(pret)}</td>
              <td lang="es">${esc(imp)}</td>
              <td lang="es">${esc(perf)}</td>
            </tr>`;
    })
    .join('\n');

  const indexButtonsHtml = dataset.verbs
    .map(
      (v) => `        <button type="button" class="verb-index-btn" data-verb-pick="${esc(v.infinitive)}" aria-pressed="${v.infinitive === initialVerb.infinitive ? 'true' : 'false'}">
          <strong lang="es">${esc(v.infinitive)}</strong>
          <span>${esc(v.translation)}</span>
          <small>${esc(v.type)}</small>
        </button>`,
    )
    .join('\n');

  const faqs = [
    {
      q: 'Hvilke tider trenger jeg på ungdomsskolen kontra VGS Spansk I, II og III?',
      a: 'På ungdomsskolen (8.–10. trinn) holder det med presens, nær fremtid (ir a + infinitiv) og presens perfektum. På VGS I og II kommer gerundium, preteritum (indefinido), imperfektum og enkel kondisjonalis i tillegg. På VGS III (PSP5830) brukes også pluskvamperfektum, futurum, imperativ og konjunktiv (subjuntivo).',
    },
    {
      q: 'Kan jeg søke på en allerede bøyd verbform som «fui», «hice» eller «tengo»?',
      a: 'Ja. Søkefeltet finner både spansk infinitiv, norsk betydning og bøyde former fra alle 13 tider, uten at du trenger å skrive aksenttegn.',
    },
    {
      q: 'Hvorfor vises to former i imperfektum konjunktiv (f.eks. fuera / fuese)?',
      a: 'På spansk finnes både -ra- og -se-endelse i imperfecto de subjuntivo. Begge er helt korrekte i moderne spansk og godkjennes til eksamen.',
    },
    {
      q: 'Hvordan kan jeg øve aktivt på verbbøying i tillegg til å slå opp?',
      a: 'Gå direkte til Hurtigtrener for utvidede tider på Spanskeksamen.no (/?spor=tider) for VGS-tider, eller til ungdomsskoleappen på spansk123.no for 8.–10. trinn.',
    },
  ];

  const description =
    'Gratis norsk spansk verbbøyer uten reklame eller innlogging. Slå opp 78 spanske verb i alle 13 tider med norsk oversettelse og søk på bøyde former.';

  const jsonLd = buildFaqJsonLd(
    '/verbboyer',
    'Spansk verbbøyer',
    {
      '@type': 'WebApplication',
      name: 'Spansk verbbøyer (78 verb i 13 tider)',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      isAccessibleForFree: true,
      description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'NOK' },
    },
    faqs,
  );

  return renderTrustPage({
    title: 'Spansk verbbøyer: 78 verb i 13 tider gratis',
    description,
    canonicalPath: '/verbboyer',
    currentNav: 'verbboyer',
    extraHeadHtml: jsonLd,
    extraScriptsHtml: `  <script src="${assets.verbboyerDataJs}" defer></script>\n  <script src="${assets.verbboyerJs}" defer></script>`,
    assets,
    bodyHtml: `    <header class="page-header">
      <p class="eyebrow">Åpent oppslagsverk på norsk</p>
      <h1>Spansk verbbøyer</h1>
      <p class="lead">Slå opp <strong>${dataset.totalVerbs} sentrale spanske verb</strong> i alle 13 tider for ungdomsskolen, VGS Spansk I, II og III og privatister. Søk på spansk infinitiv, norsk betydning eller en bøyd form (for eksempel <span lang="es">fui</span>, <span lang="es">hice</span> eller <span lang="es">tengo</span>).</p>
    </header>

    <section class="card" aria-labelledby="verbControlsTitle">
      <h2 id="verbControlsTitle" class="mt-0">Finn verb og velg nivå</h2>
      <div class="verb-search-wrap">
        <label class="field-label" for="verbSearchInput">Søk etter spansk verb, norsk betydning eller bøyd form
          <input id="verbSearchInput" class="verb-search-input" type="search" autocomplete="off" placeholder="For eksempel ser, å gjøre, fui, tengo eller levantarse">
        </label>
        <p id="verbSearchStatus" class="status-note mb-0" role="status" aria-live="polite">Alle ${dataset.totalVerbs} spanske verb er tilgjengelige. Valgt verb: ${esc(initialVerb.infinitive)} (${esc(initialVerb.translation)}).</p>
      </div>

      <div id="verbLevelFilterRow" class="verb-filter-row" role="group" aria-label="Filtrer antall tider etter nivå">
        <button type="button" class="verb-filter-btn" data-verb-level="alle" aria-pressed="true">Alle 13 tider (VGS III)</button>
        <button type="button" class="verb-filter-btn" data-verb-level="vgs" aria-pressed="false">VGS I–II (7 kjernetider)</button>
        <button type="button" class="verb-filter-btn" data-verb-level="ungdomsskole" aria-pressed="false">Ungdomsskole (3 kjernetider)</button>
      </div>

      <div id="verbQuickChips" class="verb-chip-row" role="group" aria-label="Vanlige spanske verb">
        ${quickVerbs
          .map(
            (v) =>
              `<button type="button" class="verb-chip-btn" data-verb-pick="${esc(v.infinitive)}" lang="es" aria-pressed="${v.infinitive === initialVerb.infinitive ? 'true' : 'false'}">${esc(v.infinitive)}</button>`,
          )
          .join('\n        ')}
      </div>
    </section>

    <section class="card" id="verbDetailRoot" aria-live="polite">
      <div class="verb-detail-head">
        <span class="badge">${esc(initialVerb.type)}</span>
        <h2 class="mt-xs mb-0" id="selectedVerbHeading"><span lang="es">${esc(initialVerb.infinitive)}</span> (${esc(initialVerb.translation)})</h2>
        <p class="status-note mt-xs">Viser ${VERB_TENSE_ORDER.length} tider (Alle 13 tider (VGS III)). Partisipp: <strong lang="es">${esc(initialVerb.participio)}</strong>, gerundium: <strong lang="es">${esc(initialVerb.gerundio)}</strong>.</p>
      </div>
      <div class="verb-tense-grid">
${initialCardsHtml}
      </div>
    </section>

    <section class="card" aria-labelledby="topVerbsTitle">
      <h2 id="topVerbsTitle">15 av de viktigste spanske verbene i én tabell</h2>
      <p class="status-note">Klikk på et verb for å åpne alle 13 tider over. Tabellen kan skrolles med tastatur og tilpasser seg små skjermer.</p>
      <div tabindex="0" role="region" aria-labelledby="topVerbsTableCaption" class="table-wrapper">
        <table class="ref-verbs-table">
          <caption id="topVerbsTableCaption">Hurtigoversikt over 15 høyfrekvente spanske verb (1. person entall yo)</caption>
          <thead>
            <tr>
              <th scope="col">Infinitiv</th>
              <th scope="col">Norsk</th>
              <th scope="col">Presens (yo)</th>
              <th scope="col">Preteritum (yo)</th>
              <th scope="col">Imperfektum (yo)</th>
              <th scope="col">Perfektum (yo)</th>
            </tr>
          </thead>
          <tbody>
${topTableRowsHtml}
          </tbody>
        </table>
      </div>
    </section>

    <section class="card" aria-labelledby="allVerbsIndexTitle">
      <h2 id="allVerbsIndexTitle">Alle ${dataset.totalVerbs} spanske verb (A–Å)</h2>
      <p class="status-note">Velg et verb fra listen under for å se hele bøyingstabellen.</p>
      <div id="verbIndexGrid" class="verb-index-grid">
${indexButtonsHtml}
      </div>
    </section>

    <section class="card" aria-labelledby="verbFaqTitle">
      <h2 id="verbFaqTitle">Ofte stilte spørsmål om spanske verb</h2>
      <div class="seo-faq-list">
        ${faqs
          .map(
            (item) => `<details class="seo-faq-item">
          <summary>${esc(item.q)}</summary>
          <p>${esc(item.a)}</p>
        </details>`,
          )
          .join('\n        ')}
      </div>
      <div class="toolbar-row mt-md mb-0">
        <a class="btn-primary" href="/?spor=tider">Øv på verbtider i Hurtigtreneren</a>
        <a class="btn-secondary" href="/10-trinn">10. trinn muntlig</a>
        <a class="btn-secondary" href="/fsp6219">Spansk I (FSP6219)</a>
        <a class="btn-secondary" href="/fsp6222">Spansk II (FSP6222)</a>
        <a class="btn-secondary" href="/psp5830">Spansk III (PSP5830)</a>
      </div>
    </section>`,
  });
}

function buildAboutHtml(assets) {
  return renderTrustPage({
    title: 'Om oss',
    description: 'Om Spanskeksamen.no og Oversikt AS (org.nr. 930 687 758): reklamefri eksamenstrening i spansk for 10. trinn, VGS I–III og privatister uten konto.',
    canonicalPath: '/about',
    currentNav: 'about',
    assets,
    bodyHtml: `    <header class="page-header">
      <p class="eyebrow">Om tjenesten</p>
      <h1>Om Spanskeksamen.no og Oversikt AS</h1>
      <p class="lead">Et reklamefritt eksamensverksted i spansk uten innlogging for 10. trinn muntlig, VGS Spansk I, II og III og privatister, utviklet av norsk spansklærer.</p>
    </header>
    <section class="card" aria-labelledby="aboutTracksTitle">
      <h2 id="aboutTracksTitle">Hva du kan trene på</h2>
      <ul>
        <li><strong>10. trinn muntlig:</strong> 6 eksamensoppgaver med stikkordbygger, utskriftsklart stikkordark, 26 innspilte sensorspørsmål og Svarløft med eksempler på tre nivåer (presens, presens perfektum og enkel fremtid med <code>ir a</code>).</li>
        <li><strong>VGS Spansk I (FSP6219):</strong> 6 oppgavesett med leseforståelse, sammenhengende luketekster, lytteopptak og skriveverksted med norsk støtte.</li>
        <li><strong>VGS Spansk II (FSP6222):</strong> 6 oppgavesett med leseforståelse, 10-lukers sammenhengende grammatikk i kontekst, kortsvarsmelding og langsvar med mønstertekster.</li>
        <li><strong>VGS Spansk III (PSP5830):</strong> 5 oppgavesett på B1–B2-nivå med fleravsnitts lesetekster, luketekster, sjangervelger og skriveverksted.</li>
        <li><strong>Utvidede tider og Verbbøyer:</strong> Alltid gratis Hurtigtrener for sentrale verbtider og 78-verbs oppslagsverk i 13 tider.</li>
      </ul>
      <p>Spansk verbbøyer, Utvidede tider og Sett 1 på hvert nivå er alltid gratis uten konto. I vinter (desember–februar) står alle sett åpne for gratis testing, og fra 1. mars 2027 låses Sett 2 og oppover opp med et engangs Eksamenspass eller <a href="/skole">skolelisens (EHF)</a>.</p>
    </section>
    <section class="card" aria-labelledby="aboutOrgTitle">
      <h2 id="aboutOrgTitle">Hvem som står bak</h2>
      <p>Spanskeksamen.no utvikles og driftes av det norske selskapet <strong>Oversikt AS</strong> (org.nr. 930 687 758), grunnlagt av spansklærer og utvikler Ole Henrik Vik. Tjenesten er 100 % reklamefri, krever ingen konto og bruker kun forhåndsinnspilte spanske lydopptak (aldri kunstig talesyntese). For løpende øving på ungdomsskolen (8.–10. trinn) driver vi også søstertjenesten <a href="https://www.spansk123.no/laerer/">Spansk på 1-2-3</a>.</p>
      <p><strong>Foretak:</strong> Oversikt AS (org.nr. 930 687 758)<br>
      <strong>Adresse:</strong> Knappenveien 1A, 5151 Straumsgrend, Vestland, Norge<br>
      <strong>Daglig leder:</strong> Ole Henrik Vik<br>
      <strong>E-post:</strong> <a href="mailto:ole@spansk123.no">ole@spansk123.no</a></p>
    </section>`,
  });
}

function buildContactHtml(assets) {
  const subject = encodeURIComponent('Spørsmål eller tilbakemelding: Spanskeksamen.no');
  const body = encodeURIComponent('Hei Ole Henrik,\n\nJeg tar kontakt om Spanskeksamen.no.\n\nTrinn eller nivå (10. trinn, VGS I, II, III eller privatist):\nTilbakemelding eller spørsmål:');
  return renderTrustPage({
    title: 'Kontakt',
    description: 'Kontakt Spanskeksamen.no (Oversikt AS) på ole@spansk123.no for tilbakemeldinger, forslag til eksamenssett eller skolelisens med EHF-faktura.',
    canonicalPath: '/contact',
    currentNav: 'contact',
    assets,
    bodyHtml: `    <header class="page-header">
      <p class="eyebrow">Kontakt</p>
      <h1>Kontakt Spanskeksamen.no</h1>
      <p class="lead">Bruker du Eksamensverkstedet med klassen eller som privatist? Send gjerne ris, ros, rettelser eller forespørsler om skolelisens (EHF) direkte til meg.</p>
    </header>
    <section class="card" aria-labelledby="contactDirectTitle">
      <h2 id="contactDirectTitle">Direkte kontaktinformasjon</h2>
      <p><strong>Kontaktperson:</strong> Ole Henrik Vik (spansklærer, eier og daglig leder)<br>
      <strong>E-post:</strong> <a href="mailto:ole@spansk123.no">ole@spansk123.no</a><br>
      <strong>Foretak:</strong> Oversikt AS (org.nr. 930 687 758)<br>
      <strong>Forretningsadresse:</strong> Knappenveien 1A, 5151 Straumsgrend, Vestland, Norge</p>
      <p>Vi svarer normalt innen én til to virkedager på hverdager. For pris, vilkår og direkte EHF-bestilling for skoler og privatistaktører, se <a href="/skole">Skolelisens</a>.</p>
      <div class="toolbar-row">
        <a class="btn-primary" href="mailto:ole@spansk123.no?subject=${subject}&amp;body=${body}">Send e-post til ole@spansk123.no</a>
        <a class="btn-secondary" href="/skole">Se skolelisens (EHF)</a>
        <a class="btn-secondary" href="/">Tilbake til Eksamensverkstedet</a>
      </div>
    </section>`,
  });
}

function buildPrivacyHtml(assets) {
  return renderTrustPage({
    title: 'Personvern',
    description: 'Personvern på Spanskeksamen.no (Oversikt AS): ingen innlogging, ingen cookies, null elevdata på server og kun aggregert, cookiefri besøksstatistikk.',
    canonicalPath: '/privacy',
    currentNav: 'privacy',
    assets,
    bodyHtml: `    <header class="page-header">
      <p class="eyebrow">Personvern og dataminimering</p>
      <h1>Personvern på Spanskeksamen.no</h1>
      <p class="lead">Spanskeksamen.no lagrer alle oppgavesvar lokalt i nettleseren: <strong>ingen elevkontoer, ingen statistikk-cookies og null lagring av elevdata på våre servere</strong>.</p>
    </header>
    <section class="card" aria-labelledby="privacyStorageTitle">
      <h2 id="privacyStorageTitle">Hva som lagres på egen enhet</h2>
      <ul>
        <li><strong>Lokal kladdelagring:</strong> Stikkord, skriveutkast og eksamensøving lagres kun i nettleserens egen <code>localStorage</code> (<code>spansk123_exam_drafts_v1</code>) på elevens egen enhet og sendes aldri til noen server.</li>
        <li><strong>Valgfri muntlig egeninnspilling:</strong> Hvis eleven tester muntlig svar med mikrofon, spilles opptaket kun av midlertidig i nettleserens minne (maks 15 sekunder / 1 MB). Lydopptak lastes aldri opp, lagres ikke permanent og sendes ikke til talegjenkjenning eller KI-vurdering.</li>
        <li><strong>Kun forhåndsinnspilt spansk lyd:</strong> Alle 30 sensorspørsmål og lytteopptak ligger som statiske lydfiler på dette domenet. Tjenesten bruker aldri nettleser- eller skybasert talesyntese.</li>
      </ul>
    </section>
    <section class="card" aria-labelledby="privacyAnalyticsTitle">
      <h2 id="privacyAnalyticsTitle">Aggregert, cookiefri besøksstatistikk</h2>
      <ul>
        <li><strong>Kun anonyme sidevisninger på offentlige ruter:</strong> Vi bruker personvernsikret Vercel Web Analytics (<code>/_vercel/insights/script.js</code>) uten cookies for å se samlede besøkstall på de åpne sidene (forside, <code>/10-trinn</code>, <code>/verbboyer</code>, <code>/fsp6219</code>, <code>/fsp6222</code>, <code>/psp5830</code>, <code>/skole</code>, <code>/about</code>, <code>/contact</code> og <code>/privacy</code>).</li>
        <li><strong>Streng dataminimering:</strong> Alle queryparametere (for eksempel <code>?spor=</code> eller <code>?verb=</code>) og fragmenter fjernes før innsending. Ingen elevsvar, kladder, lydopptak, egendefinerte hendelser eller sporing på tvers av nettsteder sendes.</li>
        <li><strong>Nettverksinformasjon og reservasjon:</strong> Vercel mottar teknisk nettverksinformasjon (IP-adresse og nettlesertype) transient ved HTTP-kallet og lagrer statistikken aggregert uten IP-adresser med døgnrotert anonym nøkkel (opptil 24 timer). Hvis nettleseren sender Global Privacy Control eller Do Not Track, eller er uten nett, lastes ikke statistikken i det hele tatt.</li>
      </ul>
    </section>
    <section class="card" aria-labelledby="privacySchoolTitle">
      <h2 id="privacySchoolTitle">For skoleeier, IKT og personvernombud (PVO)</h2>
      <ul>
        <li><strong>URL for nettfilter og kioskmodus:</strong> Kun <code>https://www.spanskeksamen.no/</code> kreves (dekker alle sider, oppgaver, lydopptak og eventuelle førsteparts statistikk-kall under <code>/_vercel/insights/</code>). Ingen eksterne annonse-, font- eller CDN-domener kreves.</li>
        <li><strong>Null elevdata på våre servere:</strong> Fordi Oversikt AS verken oppretter brukerkontoer eller mottar elevdata på server ved bruk av Spanskeksamen.no, lagrer vi ikke personopplysninger om elever. Skoleeier vurderer og godkjenner fortsatt digitale verktøy lokalt i tråd med Udirs råd.</li>
        <li><strong>Personvernkontakt:</strong> Oversikt AS (org.nr. 930 687 758), Ole Henrik Vik, <a href="mailto:ole@spansk123.no">ole@spansk123.no</a>.</li>
      </ul>
    </section>`,
  });
}

function buildNotFoundHtml(assets) {
  return renderTrustPage({
    title: 'Fant ikke siden',
    description: 'Siden ble ikke funnet på Spanskeksamen.no.',
    canonicalPath: '',
    robots: 'noindex,follow',
    currentNav: '',
    assets,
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

> Ad-free, no-login Spanish exam preparation workshop for Norwegian 10th grade oral exams and upper-secondary VGS Spanish I (FSP6219), II (FSP6222), and III (PSP5830), plus private candidates (privatister). Developed by Oversikt AS (org.nr. 930 687 758, Norway). The Spanish verb conjugator (/verbboyer), extended tenses drill (?spor=tider), and Set 1 on every track are always free; all sets are open for winter testing through February 2027, and from March 1, 2027 Sets 2+ unlock with a one-time Eksamenspass or annual school license (/skole, 4,995 NOK/year per school/campus without VAT, EHF invoicing, no auto-renewal).

## When to use Spanskeksamen.no

- **10th grade oral Spanish exam (/10-trinn and ?spor=10-trinn):** 6 oral tasks, keyword builder with printable sheet, 26 pre-recorded examiner questions, and three-level answer progression (Svarløft) using present, present perfect, and near future (\`ir a\`).
- **VGS Spanish I (?spor=vgs-1):** 6 exam sets (A1–A2) with reading comprehension, 6-gap connected cloze grammar, audio listening, and writing workshop.
- **VGS Spanish II (?spor=vgs-2):** 6 exam sets (A2) with reading comprehension, 10-gap connected cloze grammar, short message, long writing, and model answers.
- **VGS Spanish III (?spor=vgs-3):** 5 exam sets (B1–B2) with multi-paragraph texts, connected cloze grammar, formal/informal genre selector, and long writing workshop.
- **Extended verb tenses (?spor=tider):** Always-free focused practice on preterite vs. imperfect, pluperfect, and present subjunctive.
- **School license (/skole):** Annual school code (4,995 NOK/year per school or campus without VAT, EHF invoice, no automatic renewal, custom quotes for multi-campus groups).

## Privacy and technical model

- Static browser app with zero login, zero analytics cookies, and zero server storage of student answers. Uses privacy-hardened, cookieless Vercel Web Analytics for aggregate pageview counts on public routes only (strips all query parameters, respects Global Privacy Control and Do Not Track).
- Drafts stay strictly in local browser storage (\`localStorage\`). Optional self-recording plays back transiently in browser memory only (max 15s / 1 MB) and is never uploaded or scored.
- Uses pre-recorded Spanish audio only; never synthetic browser or cloud TTS.

## Core URLs

- [Eksamensverkstedet (forside)](${EKSAMEN_CANONICAL_ORIGIN}/)
- [10. trinn muntlig eksamen](${EKSAMEN_CANONICAL_ORIGIN}/10-trinn)
- [Spansk I eksamen (FSP6219)](${EKSAMEN_CANONICAL_ORIGIN}/fsp6219)
- [Spansk II eksamen (FSP6222)](${EKSAMEN_CANONICAL_ORIGIN}/fsp6222)
- [Spansk III eksamen (PSP5830)](${EKSAMEN_CANONICAL_ORIGIN}/psp5830)
- [Spansk verbbøyer (78 verb, 13 tider)](${EKSAMEN_CANONICAL_ORIGIN}/verbboyer)
- [Utvidede tider](${EKSAMEN_CANONICAL_ORIGIN}/?spor=tider)
- [Skolelisens (EHF)](${EKSAMEN_CANONICAL_ORIGIN}/skole)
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
    { loc: `${EKSAMEN_CANONICAL_ORIGIN}/10-trinn`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${EKSAMEN_CANONICAL_ORIGIN}/fsp6219`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${EKSAMEN_CANONICAL_ORIGIN}/fsp6222`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${EKSAMEN_CANONICAL_ORIGIN}/psp5830`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${EKSAMEN_CANONICAL_ORIGIN}/verbboyer`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${EKSAMEN_CANONICAL_ORIGIN}/skole`, changefreq: 'monthly', priority: '0.8' },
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
    path.join(eksamenDir, 'eksamen-analytics.js'),
    path.join(eksamenDir, 'exam-data.js'),
    path.join(eksamenDir, 'verbboyer.js'),
    path.join(eksamenDir, 'pronunciation-recording.js'),
    path.join(eksamenDir, 'exam-audio-manifest.json'),
    path.join(root, 'src', 'data', 'verbs.json'),
    audioDir,
    ogSource,
  ];
  await Promise.all(requiredFiles.map((file) => access(file, constants.R_OK)));

  await rm(output, { recursive: true, force: true });
  await mkdir(path.join(output, 'assets'), { recursive: true });

  const [
    rawIndex,
    rawCss,
    rawEksamenJs,
    rawAnalyticsJs,
    rawVerbboyerJs,
    rawRecordingJs,
    examData,
    verbDataset,
  ] = await Promise.all([
    readFile(path.join(eksamenDir, 'index.html'), 'utf8'),
    readFile(path.join(eksamenDir, 'eksamen.css'), 'utf8'),
    readFile(path.join(eksamenDir, 'eksamen.js'), 'utf8'),
    readFile(path.join(eksamenDir, 'eksamen-analytics.js'), 'utf8'),
    readFile(path.join(eksamenDir, 'verbboyer.js'), 'utf8'),
    readFile(path.join(eksamenDir, 'pronunciation-recording.js'), 'utf8'),
    loadExamWorkshopData(eksamenDir),
    buildVerbboyerDataset(root),
  ]);

  const assetWrites = [];
  const stageAsset = (baseName, ext, content) => {
    const fileName = `${baseName}.${contentHash(content)}.${ext}`;
    assetWrites.push(writeFile(path.join(output, 'assets', fileName), content, 'utf8'));
    return `/assets/${fileName}`;
  };

  // Split lazy VGS + tense tracks into separate minified JSON chunks so `/` only downloads 10. trinn (~35 KB raw).
  const trackChunks = {
    'vgs-1': stageAsset('track-vgs-1', 'json', JSON.stringify(examData.tracks['vgs-1'])),
    'vgs-2': stageAsset('track-vgs-2', 'json', JSON.stringify(examData.tracks['vgs-2'])),
    'vgs-3': stageAsset('track-vgs-3', 'json', JSON.stringify(examData.tracks['vgs-3'])),
    tider: stageAsset('track-tider', 'json', JSON.stringify(examData.tenseTrainer)),
  };

  const bootPayload = {
    version: examData.version,
    accentChars: examData.accentChars,
    tracks: { '10-trinn': examData.tracks['10-trinn'] },
    tenseTrainer: null,
  };
  const examBootScript = `window.EXAM_WORKSHOP_DATA=${JSON.stringify(bootPayload)};window.EXAM_WORKSHOP_CHUNKS=${JSON.stringify(trackChunks)};\n`;
  const verbDataScript = `window.VERBBOYER_DATA=${JSON.stringify(verbDataset)};\n`;

  const assets = {
    css: stageAsset('eksamen', 'css', minifyCss(rawCss)),
    examBootJs: stageAsset('exam-boot', 'js', examBootScript),
    eksamenJs: stageAsset('eksamen', 'js', rawEksamenJs),
    analyticsJs: stageAsset('eksamen-analytics', 'js', rawAnalyticsJs),
    recordingJs: stageAsset('pronunciation-recording', 'js', rawRecordingJs),
    verbboyerJs: stageAsset('verbboyer', 'js', rawVerbboyerJs),
    verbboyerDataJs: stageAsset('verbboyer-data', 'js', verbDataScript),
    trackChunks,
  };

  await Promise.all([
    ...assetWrites,
    cp(path.join(eksamenDir, 'exam-audio-manifest.json'), path.join(output, 'exam-audio-manifest.json')),
    cp(audioDir, path.join(output, 'audio', 'eksamen'), {
      recursive: true,
      filter: (entry) => !path.basename(entry).startsWith('.'),
    }),
    cp(ogSource, path.join(output, 'og-image.png')),
  ]);

  const seoHeadBlock = `  <link rel="canonical" href="${EKSAMEN_CANONICAL_ORIGIN}/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Spanskeksamen.no">
  <meta property="og:locale" content="nb_NO">
  <meta property="og:url" content="${EKSAMEN_CANONICAL_ORIGIN}/">
  <meta property="og:title" content="Spanskeksamen.no | Eksamensverksted i spansk (10. trinn, VGS)">
  <meta property="og:description" content="Eksamensverksted i spansk for 10. trinn muntlig, VGS Spansk I–III og privatister. Sett 1, verbbøyer og utvidede tider er alltid gratis.">
  <meta property="og:image" content="${EKSAMEN_CANONICAL_ORIGIN}/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">
${buildHomeJsonLd()}
  </script>`;

  const builtIndex = rawIndex
    .replace(
      '<title>Eksamensverksted i spansk | 10. trinn og VGS I, II og III</title>',
      '<title>Spanskeksamen.no | Eksamensverksted i spansk (10. trinn, VGS)</title>',
    )
    .replace(
      '  <link rel="stylesheet" href="eksamen.css">',
      `${seoHeadBlock}\n  <link rel="stylesheet" href="${assets.css}">`,
    )
    .replace(
      '<a class="brand-wordmark" href="index.html" aria-current="page">Spanskeksamen.no</a>',
      '<a class="brand-wordmark" href="/" aria-current="page">Spanskeksamen.no</a>',
    )
    .replace(
      '<a href="index.html" aria-current="page">Eksamensverksted</a>',
      '<a href="/" aria-current="page">Eksamensverksted</a>',
    )
    .replace(
      `    <footer class="portal-footer no-print">
      <a href="/about">Om oss</a> |
      <a href="/contact">Kontakt</a> |
      <a href="/privacy">Personvern</a>
    </footer>`,
      `    <footer class="portal-footer no-print">
      <a href="/10-trinn">10. trinn muntlig</a> |
      <a href="/fsp6219">FSP6219 (Spansk I)</a> |
      <a href="/fsp6222">FSP6222 (Spansk II)</a> |
      <a href="/psp5830">PSP5830 (Spansk III)</a> |
      <a href="/verbboyer">Spansk verbbøyer</a> |
      <a href="/skole">Skolelisens (EHF)</a> |
      <a href="/about">Om oss</a> |
      <a href="/contact">Kontakt</a> |
      <a href="/privacy">Personvern</a>
    </footer>`,
    )
    .replace(
      '  <script src="exam-data.js" defer></script>',
      `  <script src="${assets.examBootJs}" defer></script>`,
    )
    .replace(
      '  <script src="pronunciation-recording.js" defer></script>',
      `  <script src="${assets.recordingJs}" defer></script>`,
    )
    .replace(
      '  <script src="eksamen.js" defer></script>',
      `  <script src="${assets.eksamenJs}" defer></script>\n  <script defer src="${assets.analyticsJs}" referrerpolicy="no-referrer"></script>`,
    );

  if (
    !builtIndex.includes(`${EKSAMEN_CANONICAL_ORIGIN}/`)
    || !builtIndex.includes('application/ld+json')
    || !builtIndex.includes(assets.analyticsJs)
    || !builtIndex.includes(assets.examBootJs)
    || !builtIndex.includes(assets.css)
  ) {
    throw new Error('Failed to inject canonical metadata or hashed assets into eksamen-site index.html');
  }

  await Promise.all([
    mkdir(path.join(output, 'about'), { recursive: true }),
    mkdir(path.join(output, 'contact'), { recursive: true }),
    mkdir(path.join(output, 'privacy'), { recursive: true }),
    mkdir(path.join(output, '10-trinn'), { recursive: true }),
    mkdir(path.join(output, 'skole'), { recursive: true }),
    mkdir(path.join(output, 'fsp6219'), { recursive: true }),
    mkdir(path.join(output, 'fsp6222'), { recursive: true }),
    mkdir(path.join(output, 'psp5830'), { recursive: true }),
    mkdir(path.join(output, 'verbboyer'), { recursive: true }),
  ]);

  await Promise.all([
    writeFile(path.join(output, 'index.html'), builtIndex, 'utf8'),
    writeFile(path.join(output, 'about', 'index.html'), buildAboutHtml(assets), 'utf8'),
    writeFile(path.join(output, 'contact', 'index.html'), buildContactHtml(assets), 'utf8'),
    writeFile(path.join(output, 'privacy', 'index.html'), buildPrivacyHtml(assets), 'utf8'),
    writeFile(path.join(output, '10-trinn', 'index.html'), buildTenTrinnLandingHtml(examData, assets), 'utf8'),
    writeFile(path.join(output, 'skole', 'index.html'), buildSkoleHtml(assets), 'utf8'),
    ...VGS_SUBJECT_LANDINGS.map((spec) =>
      writeFile(path.join(output, spec.slug, 'index.html'), buildSubjectLandingHtml(spec, examData, assets), 'utf8'),
    ),
    writeFile(path.join(output, 'verbboyer', 'index.html'), buildVerbboyerHtml(verbDataset, assets), 'utf8'),
    writeFile(path.join(output, '404.html'), buildNotFoundHtml(assets), 'utf8'),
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
