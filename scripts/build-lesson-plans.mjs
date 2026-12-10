import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { isFreeLessonId } from '../src/domain/school-license.js';

const readData = file => JSON.parse(readFileSync(path.join('data', file), 'utf8'));
const words = new Map(readData('vocabulary-canonical-review.json').entries.map(word => [word.id, word]));
const packs = new Map(readData('culture-packages.json').packages.map(pack => [pack.id, pack]));
const recognition = readData('vocabulary-recognition-theme.json');
const themes = readData('lesson-themes.json');
const culture = readData('lesson-culture.json');
const check = process.argv.includes('--check');

function save(relative, content) {
  const file = path.join('undervisning', relative);
  if (check) {
    if (readFileSync(file, 'utf8') !== content) throw Error('Må bygges på nytt: ' + file);
    return;
  }
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, content);
}

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function slug(name) {
  return name.toLowerCase().replaceAll('æ', 'ae').replaceAll('ø', 'o').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
}

const PUBLIC_ORIGIN = 'https://www.spansk123.no';
const OG_IMAGE_URL = `${PUBLIC_ORIGIN}/og-image.png`;
const FAVICON_LINK = '<meta name="theme-color" content="#dc2626"><link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 192 192\'%3E%3Crect width=\'192\' height=\'192\' rx=\'36\' fill=\'%23dc2626\'/%3E%3Ctext x=\'96\' y=\'122\' text-anchor=\'middle\' font-size=\'96\'%3E%F0%9F%87%AA%F0%9F%87%B8%3C/text%3E%3C/svg%3E">';

function document(title, css, body, bodyClass = '', seo = {}) {
  const bodyAttr = bodyClass ? ` class="${escape(bodyClass)}"` : '';
  const headParts = [];
  if (seo.description) headParts.push(`<meta name="description" content="${escape(seo.description)}">`);
  if (seo.robots) headParts.push(`<meta name="robots" content="${escape(seo.robots)}">`);
  if (seo.canonical) headParts.push(`<link rel="canonical" href="${escape(seo.canonical)}">`);
  if (seo.canonical && seo.description) {
    headParts.push(
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="Spansk på 1-2-3">',
      '<meta property="og:locale" content="nb_NO">',
      `<meta property="og:url" content="${escape(seo.canonical)}">`,
      `<meta property="og:title" content="${escape(title)}">`,
      `<meta property="og:description" content="${escape(seo.description)}">`,
      `<meta property="og:image" content="${OG_IMAGE_URL}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta name="twitter:card" content="summary_large_image">',
    );
  }
  if (seo.jsonLd) {
    headParts.push(`<script type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>`);
  }
  const extraHead = headParts.length ? `\n${headParts.join('\n')}` : '';
  return `<!doctype html>
<html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${FAVICON_LINK}
<title>${escape(title)}</title>${extraHead}<link rel="stylesheet" href="${css}"></head>
<body${bodyAttr}><main>${body}</main></body></html>
`;
}

const list = items => '<ol>' + items.map(item => `<li>${escape(item)}</li>`).join('') + '</ol>';
const writeLines = '<div class="write-line" aria-hidden="true"></div><div class="write-line" aria-hidden="true"></div>';
const nav = '<nav><a href="../index.html">Alle undervisningstimer</a></nav>';
const audioSpeedControls = '<div class="audio-speed" role="group" aria-label="Avspillingskontroll" data-audio-speed><span class="audio-speed-label">Hastighet:</span><button type="button" class="speed-btn" data-rate="1" aria-pressed="true">1x (normal)</button><button type="button" class="speed-btn" data-rate="0.75" aria-pressed="false">0,75x</button><button type="button" class="speed-btn" data-rate="0.5" aria-pressed="false">0,5x</button><button type="button" class="speed-btn" data-audio-back="-5">↺ -5 sek</button><button type="button" class="speed-btn" data-audio-restart>⏮ Fra start</button></div>';
const printNav = '<nav class="no-print print-nav" aria-label="Navigasjon og utskrift"><a href="index.html">Tilbake til lærersiden</a><a href="../index.html">Alle undervisningstimer</a><button type="button" class="btn-secondary print-action-btn" onclick="window.print()">Skriv ut</button></nav>';

function nonEmptyText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function validateInfoGap(lesson, id) {
  const { infoGap } = lesson;
  if (!infoGap) {
    throw Error('Mangler infoGap for ' + id);
  }

  if (!Array.isArray(infoGap.headers) || infoGap.headers.length < 2 || infoGap.headers.length > 5
      || !infoGap.headers.every(nonEmptyText)
      || !Array.isArray(infoGap.rows) || infoGap.rows.length < 2 || infoGap.rows.length > 6
      || !Array.isArray(infoGap.phrases) || infoGap.phrases.length === 0 || !infoGap.phrases.every(nonEmptyText)
      || !nonEmptyText(infoGap.introA) || !nonEmptyText(infoGap.introB)) {
    throw Error('Ugyldig infoGap-oppsett for ' + id);
  }

  const goalA = nonEmptyText(infoGap.goalA) ? infoGap.goalA : infoGap.goal;
  const goalB = nonEmptyText(infoGap.goalB) ? infoGap.goalB : infoGap.goal;
  if (!nonEmptyText(goalA) || !nonEmptyText(goalB)) {
    throw Error('Mangler sluttmål i infoGap for ' + id);
  }

  let aOwn = 0;
  let bOwn = 0;
  for (const row of infoGap.rows) {
    if (!Array.isArray(row) || row.length !== infoGap.headers.length) {
      throw Error('Ugyldig radlengde i infoGap for ' + id);
    }
    for (const cell of row) {
      if (nonEmptyText(cell)) continue;
      if (cell && typeof cell === 'object' && !Array.isArray(cell)) {
        const keys = Object.keys(cell);
        if (keys.length === 1 && keys[0] === 'A' && nonEmptyText(cell.A)) {
          aOwn += 1;
          continue;
        }
        if (keys.length === 1 && keys[0] === 'B' && nonEmptyText(cell.B)) {
          bOwn += 1;
          continue;
        }
      }
      throw Error('Ugyldig celle i infoGap for ' + id);
    }
  }
  if (aOwn < 1 || bOwn < 1) {
    throw Error('infoGap må ha hemmelig informasjon for både A og B i ' + id);
  }
  return infoGap;
}

function renderSinglePartnerCard(lesson, escapedTitle, side) {
  const { infoGap } = lesson;
  const goalA = nonEmptyText(infoGap.goalA) ? infoGap.goalA : infoGap.goal;
  const goalB = nonEmptyText(infoGap.goalB) ? infoGap.goalB : infoGap.goal;
  const headersHtml = infoGap.headers.map(h => `<th scope="col">${escape(h)}</th>`).join('');
  const phrasesHtml = infoGap.phrases.map(p => `<li>${escape(p)}</li>`).join('');
  const intro = side === 'A' ? infoGap.introA : infoGap.introB;
  const goalText = side === 'A' ? goalA : goalB;
  const rowsHtml = infoGap.rows.map(row => {
    const cellsHtml = row.map((cell, colIndex) => {
      if (typeof cell === 'string') {
        return colIndex === 0 ? `<th scope="row">${escape(cell)}</th>` : `<td>${escape(cell)}</td>`;
      }
      const ownValue = cell[side];
      if (ownValue !== undefined) {
        return `<td class="gap-given">${escape(ownValue)}</td>`;
      }
      return '<td class="gap-blank" aria-label="Fyll inn svar fra partner"><span class="gap-write-line" aria-hidden="true"></span></td>';
    }).join('');
    return `<tr>${cellsHtml}</tr>`;
  }).join('');

  return `<article class="info-gap-card" data-side="${side}"><div class="card-head"><small>Samtalekort ${side}</small><h2>${escapedTitle}</h2></div><p class="card-intro">${escape(intro)}</p><div class="gap-table-wrap"><table class="gap-table"><thead><tr>${headersHtml}</tr></thead><tbody>${rowsHtml}</tbody></table></div><div class="card-phrases"><strong>Hjelp på spansk:</strong><ul lang="es">${phrasesHtml}</ul></div><p class="card-goal"><strong>Til slutt:</strong> ${escape(goalText)}</p></article>`;
}

function renderPartnerCards(lesson, escapedTitle, id) {
  validateInfoGap(lesson, id);
  return `<div class="pair pair-infogap">${renderSinglePartnerCard(lesson, escapedTitle, 'A')}<div class="cut-line" aria-hidden="true"><span>Klipp langs linjen</span></div>${renderSinglePartnerCard(lesson, escapedTitle, 'B')}</div>`;
}

function verifyCoverage(expected, actual) {
  if (expected.size !== actual.length || actual.some(key => !expected.has(key)) || new Set(actual).size !== actual.length) {
    throw Error('Temaene i undervisningstimene avviker fra innholdskatalogen.');
  }
}

const VGS_PRACTICE_VOCAB_CATEGORIES = new Set([
  'teknologi-medier',
  'helse-livsstil',
  'utdanning-arbeid',
  'hverdagsliv-bolig',
  'reise-transport',
  'følelser-relasjoner',
  'klima-miljø',
  'samfunn-politikk',
  'kultur-identitet',
  'argumentasjon',
  'økonomi-forbruk',
  'medier-kildekritikk',
  'arbeidsliv-fremtid',
  'kollokasjoner-verb',
  'kollokasjoner-preposisjoner',
  'samfunn-historie',
  'drøfting-nyansering',
]);

verifyCoverage(
  new Set([...words.values()].map(word => word.kategori).filter(cat => !VGS_PRACTICE_VOCAB_CATEGORIES.has(cat))),
  themes.filter(l => l.category).map(l => l.category),
);
verifyCoverage(new Set(packs.keys()), culture.map(l => l.pack));
verifyCoverage(new Set([recognition.id]), themes.filter(l => l.theme).map(l => l.theme));

function vocabularyPairsFor(lesson) {
  if (lesson.pack) return packs.get(lesson.pack).vocabulary.map(word => ({ es: word.es, nb: word.no }));
  const entries = lesson.ids.map(id => words.get(id));
  if (entries.includes(undefined) || new Set(lesson.ids).size !== entries.length
      || (lesson.category && !entries.some(word => word.kategori === lesson.category))
      || (lesson.theme && !lesson.ids.every(id => recognition.starterIds.includes(id)))) {
    throw Error('Ugyldige glose-ID-er for ' + lesson.title);
  }
  return entries.map(word => ({ es: word.spansk, nb: word.norsk.replace(/\s*\([a-z]\)$/u, '') }));
}

function formatTopicLabel(topic) {
  if (topic === 'Kapittel 8: Tareas de casa') return 'Ukens husarbeid';
  if (topic === 'familie-setninger') return 'Familie (setninger)';
  return topic ? topic[0].toLocaleUpperCase('nb') + topic.slice(1) : topic;
}

const GRADE_LABELS = {
  '8': '8. trinn',
  '9': '9. trinn',
  '10-vgs1': '10. trinn',
};

const LESSON_GRADE_BY_ID = {
  'wordkeys-recognizable': '8',
  'hilsener': '8',
  'tall': '8',
  'farger': '8',
  'ukedager': '8',
  'familie': '8',
  'skole': '8',
  'dyr': '8',
  'mat-og-drikke': '8',
  'klokka': '8',
  'hobbyer': '8',
  'kropp': '8',
  'klaer': '8',
  'fag': '8',
  'bursdag': '8',
  'egenskaper': '8',
  'familie-setninger': '9',
  'gustar': '9',
  'hjem': '9',
  'mobler': '9',
  'rutiner': '9',
  'husarbeid': '9',
  'kapittel-8-tareas-de-casa': '9',
  'utseende': '9',
  'personlighet': '9',
  'vaer': '9',
  'land': '9',
  'personer': '9',
  'verb': '9',
  'hoytider': '9',
  'jul-spania-chile': '9',
  'fremtid': '10-vgs1',
  'bindeord': '10-vgs1',
  'tid': '10-vgs1',
  'tidsuttrykk': '10-vgs1',
  'reise': '10-vgs1',
  'yrker': '10-vgs1',
  'teknologi': '10-vgs1',
  'kultur': '10-vgs1',
  'ord-og-uttrykk': '10-vgs1',
  'un-dia-en-colombia': '10-vgs1',
  'un-dia-en-espana': '10-vgs1',
  'un-dia-en-guinea-ecuatorial': '10-vgs1',
  'un-dia-en-honduras': '10-vgs1',
  'un-dia-en-mexico': '10-vgs1',
  'un-dia-en-peru': '10-vgs1',
};

const LESSON_TOPIC_GROUP_BY_ID = {
  'wordkeys-recognizable': 'hverdag',
  'hilsener': 'hverdag',
  'tall': 'hverdag',
  'farger': 'hverdag',
  'ukedager': 'hverdag',
  'skole': 'hverdag',
  'klokka': 'hverdag',
  'fag': 'hverdag',
  'rutiner': 'hverdag',
  'husarbeid': 'hverdag',
  'kapittel-8-tareas-de-casa': 'hverdag',
  'tid': 'hverdag',
  'tidsuttrykk': 'hverdag',
  'bindeord': 'hverdag',
  'ord-og-uttrykk': 'hverdag',
  'verb': 'hverdag',
  'familie': 'familie',
  'familie-setninger': 'familie',
  'bursdag': 'familie',
  'egenskaper': 'familie',
  'hjem': 'familie',
  'mobler': 'familie',
  'utseende': 'familie',
  'personlighet': 'familie',
  'personer': 'familie',
  'yrker': 'familie',
  'dyr': 'mat-fritid',
  'mat-og-drikke': 'mat-fritid',
  'hobbyer': 'mat-fritid',
  'kropp': 'mat-fritid',
  'klaer': 'mat-fritid',
  'gustar': 'mat-fritid',
  'vaer': 'mat-fritid',
  'fremtid': 'mat-fritid',
  'teknologi': 'mat-fritid',
  'hoytider': 'reise-kultur',
  'jul-spania-chile': 'reise-kultur',
  'land': 'reise-kultur',
  'reise': 'reise-kultur',
  'kultur': 'reise-kultur',
  'un-dia-en-colombia': 'reise-kultur',
  'un-dia-en-espana': 'reise-kultur',
  'un-dia-en-guinea-ecuatorial': 'reise-kultur',
  'un-dia-en-honduras': 'reise-kultur',
  'un-dia-en-mexico': 'reise-kultur',
  'un-dia-en-peru': 'reise-kultur',
};

const freeLessons = [];
const paidThemes = [];
const paidCulture = [];
const directories = new Set();

for (const lesson of [...themes, ...culture]) {
  const id = lesson.pack || lesson.theme || slug(lesson.category);
  const vocabularyPairs = vocabularyPairsFor(lesson);
  const vocabulary = vocabularyPairs.map(word => word.es);
  if (directories.has(id)) throw Error('Duplikat: ' + id);
  directories.add(id);
  if (vocabulary.length < 5 || vocabulary.length > 10 || lesson.script.length < 4
      || lesson.writing.length !== 3 || lesson.questions.length !== 3 || lesson.cards.length !== 2) {
    throw Error('Ufullstendig undervisningstime: ' + id);
  }

  const free = isFreeLessonId(id);
  const topic = formatTopicLabel(lesson.category || packs.get(lesson.pack)?.title || recognition.title);
  const group = lesson.pack ? 'culture' : 'theme';
  const level = (id === 'wordkeys-recognizable' || id === 'hilsener' || id === 'tall') ? 'A0–A1' : 'A1';
  const grade = LESSON_GRADE_BY_ID[id];
  if (!grade || !GRADE_LABELS[grade]) {
    throw Error('Mangler klassetrinn-mapping i LESSON_GRADE_BY_ID for: ' + id);
  }
  const topicGroup = LESSON_TOPIC_GROUP_BY_ID[id] || 'hverdag';
  const title = escape(lesson.title);
  const goal = escape(lesson.goal);
  const audio = lesson.pack === 'un-dia-en-mexico' ? 'marked-oaxaca.mp3' : id + '.mp3';
  const script = lesson.script.map((line, i) => (i % 2 ? 'B: ' : 'A: ') + line).join('\n');
  save(id + '/lyttemanus.txt', `${lesson.title}

Lydfil: ${audio}
To stemmer. Rolig tempo med korte pauser. Les bare replikkene.

${script}
`);

  save(id + '/partnerkort.html', document(lesson.title, '../time.css', printNav + renderPartnerCards(lesson, title, id), '', { robots: 'noindex,follow' }));
  save(id + '/partnerkort-a.html', document(`${lesson.title} – Samtalekort A`, '../time.css', printNav + '<div class="pair pair-infogap pair-single">' + renderSinglePartnerCard(lesson, title, 'A') + '</div>', '', { robots: 'noindex,follow' }));
  save(id + '/partnerkort-b.html', document(`${lesson.title} – Samtalekort B`, '../time.css', printNav + '<div class="pair pair-infogap pair-single">' + renderSinglePartnerCard(lesson, title, 'B') + '</div>', '', { robots: 'noindex,follow' }));

  const worksheetWriting = lesson.writing.map(([prompt]) => `<li><p>${escape(prompt)}</p>${writeLines}</li>`).join('');
  const worksheetListening = lesson.questions.map(([question]) => `<li><p>${escape(question)}</p>${writeLines}</li>`).join('');
  const worksheetBody = `${printNav}
<article class="worksheet">
<header class="worksheet-head"><div class="worksheet-meta"><span>Navn: ___________________________</span><span>Dato: ______________</span></div><p>Spansk A1 / Elevark</p><h1>${title}</h1><p>${goal}</p></header>
<section><h2>1. Gloser for timen</h2><ul class="worksheet-vocab">${vocabularyPairs.map(({ es, nb }) => `<li><strong lang="es">${escape(es)}</strong> – ${escape(nb)}</li>`).join('')}</ul></section>
<section><h2>2. Skriv på spansk</h2><ol class="worksheet-list">${worksheetWriting}</ol></section>
<section><h2>3. Lytteøvelse</h2><p>Lytt to ganger og skriv svarene på linjene.</p><ol class="worksheet-list">${worksheetListening}</ol></section>
<p class="worksheet-foot">4. Snakk i par: Læreren deler ut Samtalekort A og B.</p>
</article>`;
  save(id + '/arbeidsark.html', document(`${lesson.title} (Elevark)`, '../time.css', worksheetBody, '', { robots: 'noindex,follow' }));

  const route = lesson.pack ? 'gloser/' + lesson.pack : 'time/' + lesson.ids.join(',');
  const studentGlossHref = lesson.pack
    ? `../../index.html?fra=elev#${escape(route)}`
    : `../../index.html?fra=elev&amp;time=${encodeURIComponent(id)}#${escape(route)}`;
  const teacherGlossHref = lesson.pack
    ? `../../index.html?fra=undervisning#${escape(route)}`
    : `../../index.html?fra=undervisning&amp;time=${encodeURIComponent(id)}#${escape(route)}`;
  const studentVocabChips = `<div class="lesson-vocab-box"><ul class="lesson-vocab-chips" lang="es">${vocabulary.map(word => `<li>${escape(word)}</li>`).join('')}</ul></div>`;
  const teacherVocabChips = `<div class="lesson-vocab-box"><ul class="lesson-vocab-chips" lang="es">${vocabularyPairs.map(({ es, nb }) => `<li data-nb="${escape(nb)}">${escape(es)}</li>`).join('')}</ul><div class="lesson-vocab-actions no-print"><button type="button" class="btn-secondary btn-compact" data-toggle-teacher-nb aria-pressed="false">Vis norsk betydning</button></div></div>`;
  const examplesList = list(lesson.writing.map(([, example]) => example));
  const studentWriting = lesson.writing.map(([prompt], i) => `<label>${escape(prompt)}<textarea rows="2" lang="es" autocomplete="off" data-draft-key="write-${i}"></textarea></label>`).join('\n');
  const studentListening = lesson.questions.map(([question], i) => `<label>${i + 1}. ${escape(question)}<textarea rows="2" autocomplete="off" data-draft-key="listen-${i}"></textarea></label>`).join('\n');

  const studentBody = `<nav><a href="../../index.html">Til øvingsappen</a></nav>
<header class="role-header role-header-student"><div class="role-strip"><span class="role-badge role-badge-student">Elevside</span><span class="role-meta">Spansk A1, 45 minutter, uten fasit</span></div><h1>${title}</h1><p class="lesson-goal">${goal}</p></header>
<section id="steg-1"><h2>1. Øv på glosene (10 min)</h2>
${studentVocabChips}
<p class="lesson-gloss-row"><a class="btn-primary lesson-gloss-cta" target="_blank" rel="noopener" href="${studentGlossHref}">Åpne glosene</a> <span>Åpnes i ny fane. Prøv å si svaret før du snur kortet, og gå tilbake hit når økten er ferdig.</span></p></section>
<section id="steg-2" data-writing data-lesson-id="${id}"><h2>2. Skriv på spansk (8 min)</h2><p>Skriv et svar i alle tre feltene under – da dukker eksempelsvarene opp slik at du kan sammenligne.</p>
<p class="accent-hint">Tips: Hold inne a, e, i, o, u, n eller ? og ! på tastaturet for spanske tegn, eller klikk på knappene under.</p>
<div class="accent-bar" role="group" aria-label="Spanske tegn" data-accent-bar></div>
${studentWriting}
<details hidden><summary>Sammenlign etter at du har skrevet</summary><div lang="es">${examplesList}</div><p>Andre forståelige formuleringer er også mulige.</p></details></section>
<section id="steg-3" data-listening><h2>3. Lytteøvelse (7 min)</h2><p>Lytt først etter hva samtalen handler om. Lytt en gang til og skriv svarene under.</p>
<audio controls preload="metadata" aria-label="Lytt til samtalen" src="${audio}" onerror="this.hidden=true;this.nextElementSibling.textContent='Opptaket kan ikke spilles av. Læreren leser samtalen to ganger.'"></audio>
<p role="status">Spill av opptaket eller lytt når læreren spiller av i klasserommet.</p>
${audioSpeedControls}
${studentListening}
<div class="draft-bar"><p class="draft-note">Svarene dine lagres automatisk bare lokalt i denne nettleseren (aldri i skyen).</p><button type="button" class="btn-secondary btn-clear-draft" data-clear-draft>Tøm svar på denne siden</button><p class="draft-status" role="status" data-draft-status></p></div>
</section>
<section id="steg-4"><h2>4. Snakk i par (15 min)</h2><p>Du får Samtalekort A eller Samtalekort B av læreren. Hold kortet skjult for partneren din, still spørsmål på spansk og lytt til svaret. Bytt roller når dere er ferdige.</p></section>
<section id="steg-5"><h2>5. Hent fram ordene igjen (5 min)</h2><p>Legg bort kortene. Si én ny setning med to av ordene. La partneren stille et spørsmål. Neste spansktime kan du åpne spansk123.no i samme nettleser og bruke «Repeter gloser» på Start – fremgangen lagres automatisk lokalt på enheten, uten konto.</p></section>
<script src="../writing.js" defer></script>`;
  save(id + '/elev.html', document(`${lesson.title} (Elevside)`, '../time.css', studentBody, 'role-student', { robots: 'noindex,follow' }));

  const schoolActivityId = lesson.category ? `vocabulary.${id}.v1` : 'vocabulary.all.v1';
  const teacherNav = '<nav><a href="../index.html">Alle undervisningstimer</a><a href="elev.html?laerer=1">Åpne elevsiden</a></nav>';
  const stepJumpNav = '<nav class="lesson-steps-nav no-print" aria-label="Hopp til del i timen"><a href="#steg-1">1. Gloser (10 min)</a><a href="#steg-2">2. Skriv (8 min)</a><a href="#steg-3">3. Lytt (7 min)</a><a href="#steg-4">4. Snakk i par (15 min)</a><a href="#steg-5">5. Hent fram (5 min)</a></nav>';
  const teacherBody = `${teacherNav}
<header class="role-header role-header-teacher"><div class="role-strip"><span class="role-badge role-badge-teacher">Lærerside</span><span class="role-meta">Spansk A1, 45 minutter</span></div><h1>${title}</h1><p class="lesson-goal">${goal}</p><p class="role-hint">Inneholder fasit, lyttemanus og utskrifter. Bruk Tavlemodus eller del elevlenken når klassen ser på skjermen.</p></header>
${stepJumpNav}
<section class="teacher-toolbar" aria-labelledby="teacherToolsTitle">
<h2 id="teacherToolsTitle">Del og skriv ut til klassen</h2>
<p>Del elevsiden digitalt uten fasit og uten partnerkort, vis klassen fra tavla, eller skriv ut elevark og samtalekort på papir.</p>
<div class="package-actions">
<button type="button" class="btn-primary" data-copy-student-link data-lesson-id="${id}" data-free="${free ? 'true' : 'false'}">Kopier elevlenke (uten fasit)</button>
<button type="button" class="btn-secondary" data-open-qr data-lesson-id="${id}" data-free="${free ? 'true' : 'false'}">Vis QR-kode</button>
<button type="button" class="btn-secondary" data-open-board>Tavlemodus</button>
<a class="btn-secondary" href="elev.html?laerer=1">Forhåndsvis elevside</a>
</div>
<div class="toolbar-print-row">
<span class="toolbar-row-label">Utskrift og PDF:</span>
<a class="btn-secondary" href="arbeidsark.pdf">Skriv ut elevark (PDF)</a>
<a class="btn-secondary" href="partnerkort.pdf">Skriv ut partnerkortene (A4)</a>
<a class="btn-secondary" href="partnerkort-a.pdf">Samtalekort A (PDF)</a>
<a class="btn-secondary" href="partnerkort-b.pdf">Samtalekort B (PDF)</a>
</div>
<p class="toolbar-status" role="status" data-student-link-status></p>
</section>
<section id="steg-1" data-step-minutes="10"><h2>1. Øv på glosene (10 min)</h2>
${teacherVocabChips}
<p class="lesson-gloss-row"><a class="btn-primary lesson-gloss-cta" target="_blank" rel="noopener" href="${teacherGlossHref}">Åpne glosene</a> <span>Åpnes i ny fane. Elevene prøver å si svaret før de snur kortet.</span></p></section>
<section id="steg-2" data-step-minutes="8"><h2>2. Skriv på spansk (8 min)</h2><p>Elevene skriver svarene i skriveboksene på elevsiden eller på utskrevet elevark før de sammenligner med eksemplene.</p>
${list(lesson.writing.map(([prompt]) => prompt))}
<details><summary>Eksempelsvar</summary><div lang="es">${examplesList}</div><p>Andre forståelige formuleringer er også mulige.</p></details></section>
<section id="steg-3" data-step-minutes="7"><h2>3. Lytteøvelse (7 min)</h2><p>Spill av lytteøvelsen høyt for klassen to ganger. Elevene svarer i skriveboksene på elevsiden eller på utskrevet <a href="arbeidsark.pdf">elevark (PDF)</a> (<a href="arbeidsark.html">vis i nettleseren</a>).</p>
${list(lesson.questions.map(([question]) => question))}
<audio controls preload="metadata" aria-label="Lytt til samtalen" src="${audio}" onerror="this.hidden=true;this.nextElementSibling.textContent='Opptaket kan ikke spilles av. Les lyttemanuset høyt to ganger.'"></audio>
<p role="status">Klar for avspilling i klasserommet.</p>
${audioSpeedControls}</section>
<section id="steg-4" data-step-minutes="15" data-board-phrases="${escape(JSON.stringify(lesson.infoGap.phrases))}"><h2>4. Snakk i par (15 min)</h2><p><a href="partnerkort.pdf">Skriv ut partnerkortene (A4)</a> for papirbruk (ett ark per par, klipp mellom A og B), eller del digitale enkeltkort i Classroom: <a href="partnerkort-a.pdf">Samtalekort A (PDF)</a> og <a href="partnerkort-b.pdf">Samtalekort B (PDF)</a> (<a href="partnerkort.html">vis begge i nettleseren</a>).</p></section>
<section id="steg-5" data-step-minutes="5"><h2>5. Hent fram ordene igjen (5 min)</h2><p>Legg bort kortene. Elevene sier én ny setning med to av ordene og lar partneren stille et spørsmål. Etter timen kan elevene lagre fremgangen i sin egen Google Drive eller OneDrive med ett klikk, helt uten konto.</p></section>
<details><summary>For læreren: manus, fasit og forberedelse</summary><p>Skriv ut partnerkortene før timen (og elevarket hvis klassen jobber på papir). Elevsiden inneholder ikke denne seksjonen, ikke lyttemanuset og ikke partnerkortene.</p>
<details class="transcript-details"><summary>Vis lyttemanus her</summary><pre class="transcript-box" lang="es">${escape(script)}</pre><p><a href="lyttemanus.txt" target="_blank" rel="noopener">Åpne lyttemanus som ren tekstfil (ny fane)</a></p></details>
<h3>Fasit til lytteøvelsen</h3>
${list(lesson.questions.map(([, answer]) => answer))}
<p>Lytt etter om begge kan stille et spørsmål, forstå partnerens svar og bruke opplysningen til å løse oppgaven.</p></details>
<script src="../teacher.js" defer></script>
<script src="../analytics.js" defer></script>`;
  const titleEnd = /[.!?]$/u.test(lesson.title) ? '' : '.';
  const teacherSeo = free
    ? {
        description: `Gratis 45-minutters spansktime (${GRADE_LABELS[grade]}, ${level}): ${lesson.title}${titleEnd} Inkluderer ${vocabulary.length} gloser, skriveøkt, lyttedialog, elevark og A4-samtalekort.`,
        canonical: `${PUBLIC_ORIGIN}/undervisning/${id}/index.html`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Spansk på 1-2-3', item: `${PUBLIC_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Undervisningstimer', item: `${PUBLIC_ORIGIN}/undervisning/` },
                { '@type': 'ListItem', position: 3, name: lesson.title, item: `${PUBLIC_ORIGIN}/undervisning/${id}/index.html` },
              ],
            },
            {
              '@type': 'LearningResource',
              name: `${lesson.title} (45-minutters spansktime)`,
              description: lesson.goal,
              url: `${PUBLIC_ORIGIN}/undervisning/${id}/index.html`,
              inLanguage: ['nb', 'es'],
              educationalLevel: `${GRADE_LABELS[grade]} (${level})`,
              learningResourceType: 'Lesson plan',
              timeRequired: 'PT45M',
              isAccessibleForFree: true,
              provider: {
                '@type': 'Organization',
                name: 'Oversikt AS',
                taxID: 'NO 930 687 758',
                url: `${PUBLIC_ORIGIN}/`,
              },
            },
          ],
        },
      }
    : { robots: 'noindex,follow' };
  const teacherTitle = free ? `${lesson.title} – Gratis spansktime | Spansk på 1-2-3` : `${lesson.title} (Lærerside)`;
  save(id + '/index.html', document(teacherTitle, '../time.css', teacherBody, 'role-teacher', teacherSeo));

  const entry = {
    id,
    title,
    topic,
    group,
    topicGroup,
    free,
    goal: lesson.goal,
    vocabPreview: vocabulary.slice(0, 4).join(', '),
    vocabCount: vocabulary.length,
    level,
    grade,
  };
  if (free) freeLessons.push(entry);
  else if (lesson.pack) paidCulture.push(entry);
  else paidThemes.push(entry);
}

const renderCatalogSection = (heading, entries, listClass = 'catalog') => {
  entries.sort((a, b) => a.topic.localeCompare(b.topic, 'nb'));
  const links = entries.map(({ id, title, topic, group: groupKind, topicGroup, free, goal, vocabPreview, vocabCount, level, grade }) => {
    const badgeClass = free ? 'lesson-badge badge-free' : 'lesson-badge badge-paid';
    const badgeLabel = free ? 'Gratis prøve' : 'Skolelisens';
    const gradeLabel = GRADE_LABELS[grade];
    return `<li data-lesson-id="${id}" data-group="${groupKind}" data-topic-group="${topicGroup}" data-grade="${grade}" data-free="${free ? 'true' : 'false'}" data-goal="${escape(goal)}" data-vocab-preview="${escape(vocabPreview)}" data-vocab-count="${vocabCount}" data-level="${escape(level)}"><a href="${id}/index.html"><span class="card-top"><small>${escape(topic)}</small><span class="${badgeClass}">${badgeLabel}</span></span><strong>${title}</strong><span class="card-goal-snippet">${escape(goal)}</span><span class="card-meta">45 min, ${escape(gradeLabel)}, ${escape(level)} (${vocabCount} gloser)</span></a></li>`;
  }).join('\n');
  return `<section class="catalog-section"><h2>${heading}</h2><ul class="${listClass}">${links}</ul></section>`;
};

const sections = [
  renderCatalogSection('Gratis prøvetimer', freeLessons, 'catalog catalog-featured-2x2'),
  renderCatalogSection('Glosetemaer', paidThemes),
  renderCatalogSection('Kultur og hverdagsliv', paidCulture),
];

const orderSubject = encodeURIComponent('Demo eller prøvekode: Spansk på 1-2-3 (46 undervisningstimer)');
const orderBody = encodeURIComponent('Hei Ole Henrik,\n\nSkolen vår ønsker en prøvekode eller kort demo for de 46 undervisningstimene i spansk for ungdomsskolen.\n\nSkolenavn:\nKontaktperson:\nAntall spanskgrupper:');
const catalogDescription = '46 ferdige 45-minutters spansktimer for ungdomsskolen (8.–10. trinn, A0–A1) med lyd, elevark og A4-samtalekort. 4 gratis prøvetimer og skolekode uten konto.';
const catalogSeo = {
  description: catalogDescription,
  canonical: `${PUBLIC_ORIGIN}/undervisning/`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Spansk på 1-2-3', item: `${PUBLIC_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Undervisningstimer i spansk', item: `${PUBLIC_ORIGIN}/undervisning/` },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${PUBLIC_ORIGIN}/undervisning/#catalog`,
        url: `${PUBLIC_ORIGIN}/undervisning/`,
        name: '46 undervisningstimer i spansk | Spansk på 1-2-3',
        inLanguage: 'nb',
        description: catalogDescription,
        mainEntity: {
          '@type': 'Offer',
          name: 'Skolelisens for 46 undervisningstimer i spansk (første år)',
          price: '4995',
          priceCurrency: 'NOK',
          url: `${PUBLIC_ORIGIN}/undervisning/`,
          seller: {
            '@type': 'Organization',
            name: 'Oversikt AS',
            taxID: 'NO 930 687 758',
            url: `${PUBLIC_ORIGIN}/`,
          },
        },
      },
    ],
  },
};
save('index.html', document('46 undervisningstimer i spansk | Spansk på 1-2-3', 'time.css', `<div class="brand-topbar"><a class="brand-wordmark" href="../index.html">Spansk på 1-2-3</a><nav class="top-nav" aria-label="Hovednavigasjon"><a href="../index.html">Øvingsapp</a><a href="../laerer/index.html">For lærere</a><a href="index.html" aria-current="page">Undervisningstimer</a></nav></div>
<header class="portal-header"><h1>Undervisningstimer i spansk</h1><p>46 ferdige 45-minutters opplegg for ungdomsskolen (8., 9. og 10. trinn, A0–A1) med gloseøkt, skriving, lytteøvelse, utskrivbart elevark og A4-samtalekort med informasjonskløft.</p></header>
<section class="package-hero" aria-labelledby="packageTitle">
<h2 id="packageTitle">46 ferdige undervisningstimer – låses opp med skolekode uten elevkontoer</h2>
<ul class="package-highlights">
<li>46 komplette 45-minutters timer (lærer- og elevside for 8.–10. trinn)</li>
<li>46 lyttedialoger med 1x, 0,75x og 0,5x hastighet</li>
<li>46 utskrivbare elevark og A4-samtalekort (PDF) med Tavlemodus</li>
<li>Null elevdata på våre servere – ingen Feide-oppsett eller kontoer trengs</li>
</ul>
<p class="package-price"><strong>Fire prøvetimer er åpne for alle.</strong> Hele samlingen på 46 undervisningstimer koster <strong>4 995 kr første år</strong> (deretter 4 995 kr per år for små skoler inntil 50 spanskelever eller 7 900 kr per år for større skoler, uten mva.). De 42 låste timene låses opp umiddelbart med skolens skolekode i feltet nedenfor.</p>
<div class="package-actions">
<a class="btn-primary" href="wordkeys-recognizable/index.html">Prøv gratis time nå</a>
<a class="btn-secondary" href="mailto:ole@spansk123.no?subject=${orderSubject}&amp;body=${orderBody}">Be om prøvekode eller demo</a>
</div>
</section>
<div id="lockedNotice" class="notice-banner" role="status" hidden></div>
<section id="licensePanel" class="license-card" aria-label="Aktiver skolekode"></section>
<section class="catalog-controls" aria-label="Søk og filtrer undervisningstimer">
<label for="lessonSearchInput" class="sr-only">Søk i alle 46 undervisningstimer</label>
<input type="search" id="lessonSearchInput" placeholder="Søk etter tema, f.eks. familie eller jul">
<div class="filter-row" role="group" aria-label="Filtrer timer">
<button type="button" class="filter-btn" data-filter="all" aria-pressed="true">Alle (${themes.length + culture.length})</button>
<button type="button" class="filter-btn" data-filter="free" aria-pressed="false">Gratis prøvetimer (${freeLessons.length})</button>
<button type="button" class="filter-btn" data-filter="theme" aria-pressed="false">Glosetemaer (${themes.length})</button>
<button type="button" class="filter-btn" data-filter="culture" aria-pressed="false">Kultur og hverdagsliv (${culture.length})</button>
</div>
<div class="filter-row filter-row-spaced" role="group" aria-label="Filtrer etter klassetrinn">
<button type="button" class="filter-btn" data-grade-filter="all" aria-pressed="true">Alle trinn</button>
<button type="button" class="filter-btn" data-grade-filter="8" aria-pressed="false">8. trinn</button>
<button type="button" class="filter-btn" data-grade-filter="9" aria-pressed="false">9. trinn</button>
<button type="button" class="filter-btn" data-grade-filter="10-vgs1" aria-pressed="false">10. trinn</button>
</div>
<div class="filter-row filter-row-spaced" role="group" aria-label="Filtrer etter læreboktema">
<button type="button" class="filter-btn" data-topic-filter="all" aria-pressed="true">Alle temaer</button>
<button type="button" class="filter-btn" data-topic-filter="hverdag" aria-pressed="false">Hverdag og rutiner</button>
<button type="button" class="filter-btn" data-topic-filter="familie" aria-pressed="false">Familie og venner</button>
<button type="button" class="filter-btn" data-topic-filter="mat-fritid" aria-pressed="false">Mat og fritid</button>
<button type="button" class="filter-btn" data-topic-filter="reise-kultur" aria-pressed="false">Reise og kultur</button>
</div>
<p id="catalogCount" class="catalog-count" aria-live="polite"></p>
<div id="catalogEmpty" class="catalog-empty" role="status" hidden><p>Ingen undervisningstimer matchet søket.</p><button type="button" class="btn-secondary" id="catalogResetBtn">Nullstill søk og filter</button></div>
</section>
${sections.join('\n')}
<footer class="portal-footer"><a href="/laerer/">For lærere</a> | <a href="/about">Om oss</a> | <a href="/contact">Kontakt</a> | <a href="/privacy">Personvern</a> | <a href="/besoksstatistikk.html">Besøksstatistikk</a></footer>
<script src="analytics.js" defer></script>
<script src="pakke.js" defer></script>`, '', catalogSeo));
