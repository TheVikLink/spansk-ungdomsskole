(function () {
  'use strict';

  const DATA = window.VERBBOYER_DATA;
  const searchInput = document.getElementById('verbSearchInput');
  const filterRow = document.getElementById('verbLevelFilterRow');
  const quickRow = document.getElementById('verbQuickChips');
  const resultCountEl = document.getElementById('verbSearchStatus');
  const verbListEl = document.getElementById('verbIndexGrid');
  const detailRoot = document.getElementById('verbDetailRoot');

  if (!DATA || !Array.isArray(DATA.verbs) || !detailRoot) return;

  const PRESETS = {
    alle: {
      label: 'Alle 13 tider (VGS III)',
      tenses: [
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
      ],
    },
    vgs: {
      label: 'VGS I–II (7 kjernetider)',
      tenses: ['presente', 'futuro', 'perfecto', 'gerundio', 'indefinido', 'imperfecto', 'condicional'],
    },
    ungdomsskole: {
      label: 'Ungdomsskole (3 kjernetider)',
      tenses: ['presente', 'futuro', 'perfecto'],
    },
  };

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function el(tag, props, ...children) {
    const node = document.createElement(tag);
    if (props) {
      for (const [key, val] of Object.entries(props)) {
        if (val === undefined || val === null) continue;
        if (key === 'className') node.className = val;
        else if (key === 'textContent') node.textContent = val;
        else if (key === 'dataset' && typeof val === 'object') {
          for (const [dk, dv] of Object.entries(val)) node.dataset[dk] = dv;
        } else if (key.startsWith('on') && typeof val === 'function') {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else {
          node.setAttribute(key, String(val));
        }
      }
    }
    for (const child of children.flat(Infinity)) {
      if (child === undefined || child === null || child === false) continue;
      node.append(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
  }

  const verbsByInfinitive = new Map(DATA.verbs.map((v) => [v.infinitive, v]));
  const params = new URLSearchParams(window.location.search);
  const requestedVerb = normalizeText(params.get('verb'));
  const requestedLevel = normalizeText(params.get('niva'));

  let activeLevel = PRESETS[requestedLevel] ? requestedLevel : 'alle';
  let selectedVerb =
    DATA.verbs.find((v) => normalizeText(v.infinitive) === requestedVerb) ||
    verbsByInfinitive.get('ser') ||
    DATA.verbs[0];
  let searchQuery = '';

  function syncUrlState() {
    if (typeof history?.replaceState !== 'function') return;
    try {
      const next = new URL(window.location.href);
      next.searchParams.set('verb', selectedVerb.infinitive);
      if (activeLevel === 'alle') next.searchParams.delete('niva');
      else next.searchParams.set('niva', activeLevel);
      history.replaceState(null, '', next.pathname + next.search + next.hash);
    } catch {
      // Ignore history errors in restricted environments.
    }
  }

  function matchesVerb(verb, rawQuery) {
    const q = normalizeText(rawQuery);
    if (!q) return true;
    if (normalizeText(verb.infinitive).includes(q)) return true;
    if (normalizeText(verb.translation).includes(q)) return true;
    if (normalizeText(verb.type).includes(q)) return true;
    return Boolean(verb.searchIndex && verb.searchIndex.includes(q));
  }

  function renderVerbDetail() {
    const preset = PRESETS[activeLevel] || PRESETS.alle;
    const tenseIds = preset.tenses.filter((id) => selectedVerb.tenses[id]);

    const head = el(
      'div',
      { className: 'verb-detail-head' },
      el(
        'div',
        null,
        el('span', { className: 'badge', textContent: selectedVerb.type }),
        el(
          'h2',
          { className: 'mt-xs mb-0', id: 'selectedVerbHeading' },
          el('span', { lang: 'es', textContent: selectedVerb.infinitive }),
          document.createTextNode(` (${selectedVerb.translation})`),
        ),
        el(
          'p',
          { className: 'status-note mt-xs' },
          `Viser ${tenseIds.length} tider (${preset.label}). Partisipp: `,
          el('strong', { lang: 'es', textContent: selectedVerb.participio }),
          document.createTextNode(', gerundium: '),
          el('strong', { lang: 'es', textContent: selectedVerb.gerundio }),
          document.createTextNode('.'),
        ),
      ),
    );

    const grid = el(
      'div',
      { className: 'verb-tense-grid' },
      tenseIds.map((tenseId) => {
        const rows = selectedVerb.tenses[tenseId] || [];
        const tenseLabel = DATA.tenseLabels[tenseId] || tenseId;
        const captionId = `verb-caption-${tenseId}`;
        return el(
          'article',
          { className: 'verb-tense-card' },
          el(
            'div',
            { className: 'verb-table-wrap', role: 'region', tabindex: '0', 'aria-labelledby': captionId },
            el(
              'table',
              { className: 'verb-table' },
              el('caption', { id: captionId, textContent: tenseLabel }),
              el(
                'thead',
                null,
                el(
                  'tr',
                  null,
                  el('th', { scope: 'col', textContent: 'Person' }),
                  el('th', { scope: 'col', textContent: 'Bøyning' }),
                ),
              ),
              el(
                'tbody',
                null,
                rows.map((row) =>
                  el(
                    'tr',
                    null,
                    el('th', { scope: 'row', lang: 'es', textContent: row.pronoun }),
                    el('td', { lang: 'es', textContent: row.form }),
                  ),
                ),
              ),
            ),
          ),
        );
      }),
    );

    detailRoot.replaceChildren(head, grid);
  }

  function renderFilterButtons() {
    if (!filterRow) return;
    filterRow.querySelectorAll('[data-verb-level]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.verbLevel === activeLevel ? 'true' : 'false');
    });
  }

  function renderQuickChips() {
    if (!quickRow) return;
    quickRow.querySelectorAll('[data-verb-pick]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.verbPick === selectedVerb.infinitive ? 'true' : 'false');
    });
  }

  function renderVerbIndex() {
    if (!verbListEl) return;
    const matched = DATA.verbs.filter((v) => matchesVerb(v, searchQuery));
    if (resultCountEl) {
      resultCountEl.textContent = searchQuery.trim()
        ? `Viser ${matched.length} av ${DATA.verbs.length} verb for «${searchQuery.trim()}».`
        : `Alle ${DATA.verbs.length} spanske verb er tilgjengelige. Valgt verb: ${selectedVerb.infinitive} (${selectedVerb.translation}).`;
    }

    if (matched.length === 0) {
      verbListEl.replaceChildren(
        el('p', {
          className: 'status-note',
          textContent: 'Ingen verb matchet søket. Prøv et annet spansk verb, en norsk betydning eller en bøyd form som «fui» eller «tengo».',
        }),
      );
      return;
    }

    verbListEl.replaceChildren(
      ...matched.map((verb) =>
        el(
          'button',
          {
            type: 'button',
            className: 'verb-index-btn',
            dataset: { verbPick: verb.infinitive },
            'aria-pressed': verb.infinitive === selectedVerb.infinitive ? 'true' : 'false',
            onClick: () => selectVerb(verb.infinitive, { scrollToDetail: true }),
          },
          el('strong', { lang: 'es', textContent: verb.infinitive }),
          el('span', { textContent: verb.translation }),
          el('small', { textContent: verb.type }),
        ),
      ),
    );
  }

  function selectVerb(infinitive, { scrollToDetail = false } = {}) {
    const found = verbsByInfinitive.get(infinitive);
    if (!found) return;
    selectedVerb = found;
    syncUrlState();
    renderVerbDetail();
    renderQuickChips();
    renderVerbIndex();
    if (scrollToDetail && typeof detailRoot.scrollIntoView === 'function') {
      detailRoot.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (filterRow) {
    filterRow.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-verb-level]');
      if (!btn || !PRESETS[btn.dataset.verbLevel]) return;
      activeLevel = btn.dataset.verbLevel;
      syncUrlState();
      renderFilterButtons();
      renderVerbDetail();
    });
  }

  if (quickRow) {
    quickRow.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-verb-pick]');
      if (!btn) return;
      selectVerb(btn.dataset.verbPick, { scrollToDetail: false });
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      searchQuery = event.target.value || '';
      const matched = DATA.verbs.filter((v) => matchesVerb(v, searchQuery));
      if (matched.length === 1 && matched[0].infinitive !== selectedVerb.infinitive) {
        selectedVerb = matched[0];
        renderVerbDetail();
        renderQuickChips();
      }
      renderVerbIndex();
    });
  }

  renderFilterButtons();
  renderQuickChips();
  renderVerbDetail();
  renderVerbIndex();
})();
