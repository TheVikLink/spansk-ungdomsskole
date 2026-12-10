const searchInput = document.getElementById('lessonSearchInput');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const gradeFilterButtons = [...document.querySelectorAll('[data-grade-filter]')];
const topicFilterButtons = [...document.querySelectorAll('[data-topic-filter]')];
const resultCount = document.getElementById('catalogCount');
const catalogEmpty = document.getElementById('catalogEmpty');
const catalogResetBtn = document.getElementById('catalogResetBtn');
const catalogItems = [...document.querySelectorAll('.catalog li[data-lesson-id]')];
const catalogSections = [...document.querySelectorAll('.catalog-section')];
const licensePanel = document.getElementById('licensePanel');
const lockedNotice = document.getElementById('lockedNotice');

let activeFilter = 'all';
let activeGradeFilter = resolveInitialGradeFilter();
let activeTopicFilter = 'all';
let pendingLockedLesson = '';

function resolveInitialGradeFilter() {
  const trinn = new URLSearchParams(window.location.search).get('trinn');
  if (trinn === '8' || trinn === '9' || trinn === '10-vgs1') return trinn;
  return 'all';
}

function syncGradeFilterButtons() {
  for (const candidate of gradeFilterButtons) {
    candidate.setAttribute('aria-pressed', candidate.dataset.gradeFilter === activeGradeFilter ? 'true' : 'false');
  }
}

function syncTopicFilterButtons() {
  for (const candidate of topicFilterButtons) {
    candidate.setAttribute('aria-pressed', candidate.dataset.topicFilter === activeTopicFilter ? 'true' : 'false');
  }
}

function searchableTextForItem(item) {
  const topic = item.querySelector('small')?.textContent || '';
  const title = item.querySelector('strong')?.textContent || '';
  const id = item.dataset.lessonId || '';
  return `${topic} ${title} ${id}`.toLowerCase();
}

function applyCatalogFilter() {
  const query = (searchInput?.value || '').trim().toLowerCase();
  let visibleTotal = 0;
  let freeVisible = 0;

  for (const item of catalogItems) {
    const isFree = item.dataset.free === 'true';
    const group = item.dataset.group;
    const grade = item.dataset.grade || '';
    const topicGroup = item.dataset.topicGroup || '';
    const matchesFilter = activeFilter === 'all'
      || (activeFilter === 'free' && isFree)
      || (activeFilter === 'theme' && group === 'theme')
      || (activeFilter === 'culture' && group === 'culture');
    const matchesGrade = activeGradeFilter === 'all' || grade === activeGradeFilter;
    const matchesTopic = activeTopicFilter === 'all' || topicGroup === activeTopicFilter;
    const text = searchableTextForItem(item);
    const matchesQuery = !query || text.includes(query);
    const visible = matchesFilter && matchesGrade && matchesTopic && matchesQuery;
    item.hidden = !visible;
    if (visible) {
      visibleTotal += 1;
      if (isFree) freeVisible += 1;
    }
  }

  for (const section of catalogSections) {
    const hasVisible = [...section.querySelectorAll('li[data-lesson-id]')].some((li) => !li.hidden);
    section.hidden = !hasVisible;
    const heading = section.querySelector('h2');
    if (heading) {
      if (!heading.dataset.defaultTitle) heading.dataset.defaultTitle = heading.textContent || '';
      if (heading.dataset.defaultTitle === 'Gratis prøvetimer') {
        if (activeFilter === 'culture') heading.textContent = 'Gratis prøvetime i kultur og hverdagsliv';
        else if (activeFilter === 'theme') heading.textContent = 'Gratis prøvetimer i glosetemaer';
        else heading.textContent = heading.dataset.defaultTitle;
      }
    }
  }

  if (resultCount) {
    const freeNote = freeVisible > 0 && (activeFilter === 'theme' || activeFilter === 'culture')
      ? ` (inkludert ${freeVisible} gratis ${freeVisible === 1 ? 'prøvetime' : 'prøvetimer'})`
      : '';
    resultCount.textContent = visibleTotal === catalogItems.length
      ? `Viser alle ${catalogItems.length} undervisningstimer`
      : `Viser ${visibleTotal} av ${catalogItems.length} undervisningstimer${freeNote}`;
  }
  if (catalogEmpty) {
    catalogEmpty.hidden = visibleTotal > 0;
  }
}

for (const btn of filterButtons) {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter || 'all';
    for (const candidate of filterButtons) {
      candidate.setAttribute('aria-pressed', candidate === btn ? 'true' : 'false');
    }
    applyCatalogFilter();
  });
}

for (const btn of gradeFilterButtons) {
  btn.addEventListener('click', () => {
    activeGradeFilter = btn.dataset.gradeFilter || 'all';
    syncGradeFilterButtons();
    applyCatalogFilter();
  });
}

for (const btn of topicFilterButtons) {
  btn.addEventListener('click', () => {
    activeTopicFilter = btn.dataset.topicFilter || 'all';
    syncTopicFilterButtons();
    applyCatalogFilter();
  });
}

if (searchInput) {
  searchInput.addEventListener('input', applyCatalogFilter);
}

if (catalogResetBtn) {
  catalogResetBtn.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    activeFilter = 'all';
    activeGradeFilter = 'all';
    activeTopicFilter = 'all';
    for (const candidate of filterButtons) {
      candidate.setAttribute('aria-pressed', candidate.dataset.filter === 'all' ? 'true' : 'false');
    }
    syncGradeFilterButtons();
    syncTopicFilterButtons();
    applyCatalogFilter();
    searchInput?.focus();
  });
}

syncGradeFilterButtons();
syncTopicFilterButtons();

function updateCardBadges(active) {
  for (const item of catalogItems) {
    const badge = item.querySelector('.lesson-badge');
    if (!badge) continue;
    if (item.dataset.free === 'true') {
      badge.textContent = 'Gratis prøve';
      badge.className = 'lesson-badge badge-free';
    } else if (active) {
      badge.textContent = 'Åpen med skolekode';
      badge.className = 'lesson-badge badge-active';
    } else {
      badge.textContent = 'Skolelisens';
      badge.className = 'lesson-badge badge-paid';
    }
  }
}

function showLockedLessonBanner(lessonId) {
  if (!lockedNotice) return;
  const matching = catalogItems.find((li) => li.dataset.lessonId === lessonId);
  const topic = matching?.querySelector('small')?.textContent?.trim() || '';
  const title = matching?.querySelector('strong')?.textContent?.trim() || lessonId;
  const fullLabel = topic && topic !== title ? `${topic} – ${title}` : title;
  const goal = matching?.dataset.goal?.trim() || '';
  const vocabPreview = matching?.dataset.vocabPreview?.trim() || '';
  const vocabCount = matching?.dataset.vocabCount?.trim() || '';
  const level = matching?.dataset.level?.trim() || 'A1';

  lockedNotice.replaceChildren();
  const header = document.createElement('div');
  header.className = 'notice-banner-head';
  const headingWrap = document.createElement('div');
  const badge = document.createElement('span');
  badge.className = 'locked-preview-badge';
  badge.textContent = `Smakebit, 45 min (${level})`;
  const heading = document.createElement('strong');
  heading.textContent = `«${fullLabel}» inngår i Skolelisensen (46 undervisningstimer).`;
  headingWrap.append(badge, heading);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'notice-close-btn';
  closeBtn.setAttribute('aria-label', 'Lukk varsel');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', () => {
    lockedNotice.hidden = true;
  });
  header.append(headingWrap, closeBtn);
  lockedNotice.append(header);

  if (goal || vocabPreview) {
    const previewBox = document.createElement('div');
    previewBox.className = 'locked-preview-box';
    if (goal) {
      const goalLine = document.createElement('p');
      const goalLabel = document.createElement('strong');
      goalLabel.textContent = 'Læringsmål: ';
      goalLine.append(goalLabel, document.createTextNode(goal));
      previewBox.append(goalLine);
    }
    if (vocabPreview) {
      const vocabLine = document.createElement('p');
      const vocabLabel = document.createElement('strong');
      vocabLabel.textContent = vocabCount
        ? `Eksempel på gloser (4 av ${vocabCount}): `
        : 'Eksempel på gloser: ';
      const spanishSpan = document.createElement('span');
      spanishSpan.lang = 'es';
      spanishSpan.textContent = vocabPreview;
      vocabLine.append(vocabLabel, spanishSpan);
      previewBox.append(vocabLine);
    }
    lockedNotice.append(previewBox);
  }

  const copy = document.createElement('p');
  copy.textContent = 'Med aktiv skolelisens eller prøvekode låser du opp komplett lærerside og elevside, lyttedialog med 1x, 0,75x og 0,5x hastighet, utskrivbart elevark og A4-samtalekort med informasjonskløft.';
  lockedNotice.append(copy);

  const actions = document.createElement('div');
  actions.className = 'locked-preview-actions';

  const codeBtn = document.createElement('button');
  codeBtn.type = 'button';
  codeBtn.className = 'btn-primary';
  codeBtn.textContent = 'Skriv inn skolekode';
  codeBtn.addEventListener('click', () => {
    const details = document.getElementById('licenseDisclosure');
    if (details) details.open = true;
    const input = document.getElementById('licenseCodeInput');
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      input.focus();
    }
  });

  const sampleLink = document.createElement('a');
  sampleLink.className = 'btn-secondary';
  sampleLink.href = 'tall/index.html';
  sampleLink.textContent = 'Prøv gratis time (Tall)';

  const orderLink = document.createElement('a');
  orderLink.className = 'btn-secondary';
  const subject = encodeURIComponent(`Skolelisens eller prøvekode (${fullLabel})`);
  const body = encodeURIComponent(`Hei Ole Henrik,\n\nSkolen vår ønsker informasjon om skolelisens eller en prøvekode til de 46 undervisningstimene (så på timen «${fullLabel}»).\n\nSkolenavn:\nKontaktperson:`);
  orderLink.href = `mailto:ole@spansk123.no?subject=${subject}&body=${body}`;
  orderLink.textContent = 'Be om skolelisens eller prøvekode';

  actions.append(codeBtn, sampleLink, orderLink);
  lockedNotice.append(actions);
  lockedNotice.hidden = false;
  lockedNotice.scrollIntoView?.({ block: 'nearest' });
}

function trackLicenseActivation(data) {
  if (typeof window.va !== 'function') return;
  const type = typeof data?.id === 'string' && data.id.startsWith('demo-') ? 'demo' : 'school';
  window.va('event', { name: 'license_activate', data: { type } });
}

function renderLicensePanel(state, initialMessage = '', isError = false) {
  const packageHero = document.querySelector('.package-hero');
  if (packageHero) packageHero.hidden = Boolean(state?.active);
  if (!licensePanel) return;
  licensePanel.replaceChildren();

  if (state?.active) {
    const title = document.createElement('h2');
    title.textContent = `Aktiv skolelisens: ${state.school}`;
    const info = document.createElement('p');
    info.textContent = `Alle 46 undervisningstimer, 46 lytteøvelser, elevark og utskrivbare A/B-kort er låst opp på denne enheten til og med ${state.expiresAt}.`;
    const actions = document.createElement('div');
    actions.className = 'package-actions';
    const unlockedMatch = pendingLockedLesson
      ? catalogItems.find((li) => li.dataset.lessonId === pendingLockedLesson)
      : null;
    if (unlockedMatch) {
      const topic = unlockedMatch.querySelector('small')?.textContent?.trim() || '';
      const lessonTitle = unlockedMatch.querySelector('strong')?.textContent?.trim() || pendingLockedLesson;
      const fullLabel = topic && topic !== lessonTitle ? `${topic} – ${lessonTitle}` : lessonTitle;
      const openLessonLink = document.createElement('a');
      openLessonLink.className = 'btn-primary';
      openLessonLink.href = `${pendingLockedLesson}/index.html`;
      openLessonLink.textContent = `Åpne «${fullLabel}» nå`;
      actions.append(openLessonLink);
    }
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-secondary';
    btn.textContent = 'Fjern skolekode fra denne enheten';
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      await fetch('/api/license/deactivate', { method: 'POST', credentials: 'same-origin' });
      pendingLockedLesson = '';
      updateCardBadges(false);
      renderLicensePanel({ active: false, enforcePaywall: state.enforcePaywall }, 'Skolekoden er fjernet fra denne nettleseren.');
    });
    actions.append(btn);
    licensePanel.className = 'license-card license-active';
    licensePanel.append(title, info, actions);
    return;
  }

  licensePanel.className = 'license-card';
  const details = document.createElement('details');
  details.id = 'licenseDisclosure';
  details.className = 'license-disclosure';
  if (initialMessage || pendingLockedLesson) details.open = true;
  const summary = document.createElement('summary');
  summary.textContent = 'Har skolen skolekode eller prøvekode?';
  const desc = document.createElement('p');
  desc.textContent = 'Skriv inn skolekode for å låse opp alle 46 timer, lyttedialoger, elevark og A/B-kort. Ingen elevkontoer kreves.';
  const form = document.createElement('form');
  form.className = 'license-form';
  const label = document.createElement('label');
  label.htmlFor = 'licenseCodeInput';
  label.className = 'sr-only';
  label.textContent = 'Skolekode';
  const input = document.createElement('input');
  input.id = 'licenseCodeInput';
  input.type = 'text';
  input.placeholder = 'Lim inn skolekode eller prøvekode (SP123....)';
  input.autocomplete = 'off';
  input.required = true;
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'btn-primary';
  submit.textContent = 'Lås opp alle 46 timer';
  const status = document.createElement('p');
  status.className = isError ? 'license-status error' : 'license-status';
  status.setAttribute('role', 'status');
  status.textContent = initialMessage;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const code = input.value.trim();
    if (!code) {
      status.className = 'license-status error';
      status.textContent = 'Skriv inn en skolekode før du aktiverer.';
      input.focus();
      return;
    }
    submit.disabled = true;
    status.className = 'license-status';
    status.textContent = 'Kontrollerer skolekode …';
    try {
      const response = await fetch('/api/license/activate', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ code }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.active) {
        status.className = 'license-status error';
        status.textContent = data.error || 'Ugyldig skolekode.';
        submit.disabled = false;
        return;
      }
      if (lockedNotice) lockedNotice.hidden = true;
      updateCardBadges(true);
      renderLicensePanel(data);
      trackLicenseActivation(data);
    } catch {
      status.className = 'license-status error';
      status.textContent = 'Fikk ikke kontakt med serveren. Prøv igjen.';
      submit.disabled = false;
    }
  });

  form.append(label, input, submit);
  details.append(summary, desc, form, status);
  licensePanel.append(details);
}

async function initLicensePortal() {
  applyCatalogFilter();
  if (!window.location.protocol.startsWith('http')) return;

  const params = new URLSearchParams(window.location.search);
  const queryCode = params.get('kode');
  const lockedLesson = params.get('las');
  pendingLockedLesson = lockedLesson || '';

  if (queryCode) {
    params.delete('kode');
    const cleanQuery = params.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ''}`);
    try {
      const response = await fetch('/api/license/activate', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ code: queryCode }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.active) {
        if (lockedNotice) lockedNotice.hidden = true;
        updateCardBadges(true);
        renderLicensePanel(data);
        trackLicenseActivation(data);
        return;
      }
      renderLicensePanel({ active: false }, data.error || 'Skolekoden i lenken var ugyldig eller utløpt.', true);
      return;
    } catch {}
  }

  try {
    const response = await fetch('/api/license/status', { credentials: 'same-origin', cache: 'no-store' });
    if (!response.ok) return;
    const status = await response.json();
    updateCardBadges(Boolean(status.active));
    renderLicensePanel(status);
    if (!status.active && lockedLesson) {
      showLockedLessonBanner(lockedLesson);
    }
  } catch {
    // Plain static server without Express API routes; keep clean static portal.
  }
}

void initLicensePortal();
