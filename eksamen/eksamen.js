(function () {
  'use strict';

  const DATA = window.EXAM_WORKSHOP_DATA;
  const CHUNKS = window.EXAM_WORKSHOP_CHUNKS || null;
  const STORAGE_KEY = 'spansk123_exam_drafts_v1';
  const root = document.getElementById('workshopRoot');
  const trackTabs = [...document.querySelectorAll('.track-tab[data-track]')];

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function next() {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getShuffledOptions(seedKey, options, correctIndex) {
    const list = Array.isArray(options) ? options : [];
    const indices = list.map((_, idx) => idx);
    const rand = mulberry32(hashSeed(String(seedKey || 'seed')));
    for (let i = indices.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = indices[i];
      indices[i] = indices[j];
      indices[j] = tmp;
    }
    return {
      options: indices.map((origIdx) => list[origIdx]),
      correctIndex: indices.indexOf(correctIndex),
      originalIndices: indices,
    };
  }

  window.EXAM_WORKSHOP_SHUFFLE = getShuffledOptions;

  const ACCENT_MAP = {
    a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', n: 'ñ',
    A: 'Á', E: 'É', I: 'Í', O: 'Ó', U: 'Ú', N: 'Ñ',
    '?': '¿', '!': '¡',
  };

  function insertCharacter(input, char) {
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    input.setRangeText(char, start, end, 'end');
    if (input.selectionEnd === input.value.length) {
      input.scrollLeft = input.scrollWidth;
      if (input.tagName === 'TEXTAREA') input.scrollTop = input.scrollHeight;
    }
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function setupAccentInput(inputElement) {
    if (!inputElement || inputElement.dataset.accentInputReady === 'true') return;
    inputElement.dataset.accentInputReady = 'true';
    const longPressTimers = new Map();
    const canHandle = (e) => !inputElement.disabled && !inputElement.readOnly && !e.isComposing && !e.ctrlKey && !e.metaKey && !e.altKey;

    inputElement.addEventListener('keypress', (e) => {
      if (ACCENT_MAP[e.key] && canHandle(e)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);

    inputElement.addEventListener('keydown', (e) => {
      const key = e.key;
      const physicalKey = e.code || key;
      if (!ACCENT_MAP[key] || !canHandle(e)) return;

      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.repeat) return;

      if (longPressTimers.has(physicalKey)) {
        clearTimeout(longPressTimers.get(physicalKey));
        longPressTimers.delete(physicalKey);
      }

      const start = inputElement.selectionStart ?? inputElement.value.length;
      const plainCharacter = e.shiftKey ? key.toUpperCase() : key;
      insertCharacter(inputElement, plainCharacter);
      const insertedPosition = start + 1;

      const timer = setTimeout(() => {
        const value = inputElement.value;
        const insertedChar = value.charAt(insertedPosition - 1);
        if (insertedChar === plainCharacter && !inputElement.disabled && !inputElement.readOnly) {
          const selectionStart = inputElement.selectionStart;
          const selectionEnd = inputElement.selectionEnd;
          inputElement.setRangeText(ACCENT_MAP[key], insertedPosition - 1, insertedPosition, 'preserve');
          inputElement.selectionStart = selectionStart;
          inputElement.selectionEnd = selectionEnd;
          if (inputElement.selectionEnd === inputElement.value.length) {
            inputElement.scrollLeft = inputElement.scrollWidth;
            if (inputElement.tagName === 'TEXTAREA') inputElement.scrollTop = inputElement.scrollHeight;
          }
          inputElement.dispatchEvent(new Event('input', { bubbles: true }));
        }
        longPressTimers.delete(physicalKey);
      }, 400);
      longPressTimers.set(physicalKey, timer);
    }, true);

    inputElement.addEventListener('keyup', (e) => {
      const physicalKey = e.code || e.key;
      if (!longPressTimers.has(physicalKey)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      clearTimeout(longPressTimers.get(physicalKey));
      longPressTimers.delete(physicalKey);
    }, true);

    inputElement.addEventListener('blur', () => {
      for (const timer of longPressTimers.values()) clearTimeout(timer);
      longPressTimers.clear();
    });
  }

  window.EXAM_WORKSHOP_SETUP_ACCENT_INPUT = setupAccentInput;

  if (!DATA || !root) return;

  const TRACK_LABELS = {
    '10-trinn': '10. trinn (muntlig)',
    'vgs-1': 'VGS Spansk I',
    'vgs-2': 'VGS Spansk II',
    'vgs-3': 'VGS Spansk III',
    tider: 'Utvidede tider',
  };
  const TRACK_HEADER_COPY = {
    '10-trinn': {
      eyebrow: 'Eksamensverkstedet for norsk skole',
      title: 'Eksamensverksted i spansk',
      lead: 'Bygg stikkord, øv på uforberedte sensorspørsmål, se hvordan du bygger ut enkle svar til mer selvstendige svar, og tren på skriftlig Del 1 og Del 2. Alle notater lagres bare lokalt i din nettleser og sendes aldri til skyen.',
      docTitle: 'Spanskeksamen.no | Eksamensverksted i spansk (10. trinn, VGS)',
    },
    'vgs-1': {
      eyebrow: 'Fagkode FSP6219 (LK20) — VGS Spansk I og privatist',
      title: 'VGS Spansk I (FSP6219)',
      lead: '6 komplette prøveeksamener på A1–A2-nivå med lesing, luketekster, skriving med kommenterte mønstertekster, lytting og Svarløft. Alt lagres bare lokalt i nettleseren.',
      docTitle: 'VGS Spansk I (FSP6219) | Spanskeksamen.no',
    },
    'vgs-2': {
      eyebrow: 'Fagkode FSP6222 (LK20) — VGS Spansk II og privatist',
      title: 'VGS Spansk II (FSP6222)',
      lead: '6 komplette prøveeksamener på A2-nivå med lesing, 10-lukers grammatikk, kortsvar, langsvar, kommenterte mønstertekster og Svarløft. Alt lagres bare lokalt i nettleseren.',
      docTitle: 'VGS Spansk II (FSP6222) | Spanskeksamen.no',
    },
    'vgs-3': {
      eyebrow: 'Fagkode PSP5830 (LK20) — VGS Spansk III og privatist',
      title: 'VGS Spansk III (PSP5830)',
      lead: '5 komplette prøveeksamener på B1–B2-nivå med lesing, luketekster, formelt/uformelt sjangervalg, lytting og Svarløft. Alt lagres bare lokalt i nettleseren.',
      docTitle: 'VGS Spansk III (PSP5830) | Spanskeksamen.no',
    },
    tider: {
      eyebrow: 'Alltid gratis — uten innlogging',
      title: 'Hurtigtrener for spanske verbtider',
      lead: 'Øv målrettet på gerundium, preteritum, imperfektum, pluskvamperfektum og konjunktiv i kontekst.',
      docTitle: 'Utvidede verbtider | Spanskeksamen.no',
    },
  };
  const headerEyebrowEl = document.getElementById('workshopHeaderEyebrow');
  const headerTitleEl = document.getElementById('workshopHeaderTitle');
  const headerLeadEl = document.getElementById('workshopHeaderLead');
  const initialDocTitle = typeof document !== 'undefined' ? document.title : '';
  const trackLoadPromises = new Map();
  const trackLoadErrors = new Map();

  let activeTrack = resolveInitialTrack();
  let pendingInitialHash =
    typeof window !== 'undefined' && window.location && typeof window.location.hash === 'string'
      ? window.location.hash.replace(/^#/u, '')
      : '';
  let selectedTaskId = DATA.tracks?.['10-trinn']?.tasks?.[0]?.id || '';
  let tenTrinnStep = 'oppgave';
  let selectedVgsSetByTrack = {
    'vgs-1': DATA.tracks?.['vgs-1']?.sets?.[0]?.id || '',
    'vgs-2': DATA.tracks?.['vgs-2']?.sets?.[0]?.id || '',
    'vgs-3': DATA.tracks?.['vgs-3']?.sets?.[0]?.id || '',
  };
  const selectedWritingGenreBySet = {};
  let selectedTenseCategoryId = DATA.tenseTrainer?.categories?.[0]?.id || '';
  let activeTextarea = null;

  function isTrackLoaded(trackId) {
    if (trackId === 'tider') {
      return Boolean(DATA.tenseTrainer && Array.isArray(DATA.tenseTrainer.categories));
    }
    return Boolean(DATA.tracks && DATA.tracks[trackId]);
  }

  function ensureTrackLoaded(trackId, { forceRetry = false } = {}) {
    if (isTrackLoaded(trackId)) return Promise.resolve(true);
    const chunkUrl = CHUNKS && CHUNKS[trackId];
    if (!chunkUrl || typeof fetch !== 'function') return Promise.resolve(false);
    if (forceRetry) trackLoadErrors.delete(trackId);
    if (trackLoadPromises.has(trackId)) return trackLoadPromises.get(trackId);

    const request = fetch(chunkUrl, { credentials: 'same-origin' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((payload) => {
        if (trackId === 'tider') {
          DATA.tenseTrainer = payload;
          if (!selectedTenseCategoryId) {
            selectedTenseCategoryId = payload?.categories?.[0]?.id || '';
          }
        } else {
          if (!DATA.tracks) DATA.tracks = {};
          DATA.tracks[trackId] = payload;
          if (trackId === '10-trinn') {
            if (!selectedTaskId) selectedTaskId = payload?.tasks?.[0]?.id || '';
          } else if (!selectedVgsSetByTrack[trackId]) {
            selectedVgsSetByTrack[trackId] = payload?.sets?.[0]?.id || '';
          }
        }
        trackLoadErrors.delete(trackId);
        trackLoadPromises.delete(trackId);
        if (activeTrack === trackId) render();
        return true;
      })
      .catch(() => {
        trackLoadPromises.delete(trackId);
        trackLoadErrors.set(trackId, true);
        if (activeTrack === trackId) render();
        return false;
      });

    trackLoadPromises.set(trackId, request);
    return request;
  }

  function prefetchTrack(trackId) {
    if (!trackId || isTrackLoaded(trackId) || trackLoadPromises.has(trackId) || trackLoadErrors.has(trackId)) return;
    ensureTrackLoaded(trackId);
  }

  let timerState = {
    presetSeconds: 180,
    remainingSeconds: 180,
    running: false,
    intervalId: null,
  };

  let examinerState = {
    questionIndex: 0,
    showHelp: false,
    showTip: false,
    showQuestionEs: false,
  };

  let quizAnswers = {};
  let tenseAnswers = {};
  let strategyAnswers = {};

  // Persistent module-scope audio player (never recreated on quiz/button state changes)
  const examAudio = typeof Audio === 'function' ? new Audio() : null;
  if (examAudio) {
    examAudio.preload = 'metadata';
    examAudio.preservesPitch = true;
  }

  let audioPlayback = {
    activeSrc: null,
    playing: false,
    rate: 1,
    errorText: '',
    listeners: new Set(),
    playCounts: {},
    examModeBySrc: {},
  };

  function notifyAudioListeners() {
    for (const fn of audioPlayback.listeners) {
      try {
        fn();
      } catch {
        // Ignore detached UI listeners.
      }
    }
  }

  function stopExamAudio() {
    if (examAudio) {
      try {
        examAudio.pause();
        examAudio.currentTime = 0;
      } catch {
        // Ignore media reset errors in headless environments.
      }
    }
    audioPlayback.playing = false;
    audioPlayback.errorText = '';
    notifyAudioListeners();
    window.PronunciationRecording?.clear?.();
  }

  if (examAudio) {
    examAudio.addEventListener('ended', () => {
      audioPlayback.playing = false;
      notifyAudioListeners();
    });
    examAudio.addEventListener('pause', () => {
      if (audioPlayback.playing) {
        audioPlayback.playing = false;
        notifyAudioListeners();
      }
    });
    examAudio.addEventListener('play', () => {
      audioPlayback.playing = true;
      audioPlayback.errorText = '';
      notifyAudioListeners();
    });
    examAudio.addEventListener('error', () => {
      audioPlayback.playing = false;
      audioPlayback.errorText = 'Kunne ikke spille av lydfilen. Prøv igjen eller bruk teksten hvis den er tilgjengelig.';
      notifyAudioListeners();
    });
  }

  function togglePlayExamAudio(src, { allowExamMode = false } = {}) {
    if (!examAudio || !src) return;
    const examMode = Boolean(allowExamMode && audioPlayback.examModeBySrc[src]);
    const usedPlays = audioPlayback.playCounts[src] || 0;

    if (audioPlayback.activeSrc === src && !examAudio.paused) {
      examAudio.pause();
      return;
    }

    const isFreshPlay = audioPlayback.activeSrc !== src || examAudio.currentTime === 0 || examAudio.ended;
    if (examMode && isFreshPlay && usedPlays >= 2) {
      audioPlayback.errorText = 'Prøvemodus: Du har brukt begge avspillingene (2 av 2).';
      notifyAudioListeners();
      return;
    }

    if (audioPlayback.activeSrc !== src) {
      examAudio.src = src;
      audioPlayback.activeSrc = src;
    }
    examAudio.playbackRate = audioPlayback.rate;
    examAudio.preservesPitch = true;
    audioPlayback.errorText = '';

    if (isFreshPlay) {
      audioPlayback.playCounts[src] = usedPlays + 1;
    }

    window.PronunciationRecording?.pause?.();
    const p = examAudio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        audioPlayback.playing = false;
        audioPlayback.errorText = 'Kunne ikke starte lydavspilling. Sjekk lydinnstillingene eller prøv igjen.';
        notifyAudioListeners();
      });
    }
    notifyAudioListeners();
  }

  function setExamAudioRate(rate) {
    audioPlayback.rate = rate;
    if (examAudio) {
      examAudio.playbackRate = rate;
      examAudio.preservesPitch = true;
    }
    notifyAudioListeners();
  }

  function rewindExamAudio(seconds) {
    if (!examAudio || !audioPlayback.activeSrc) return;
    try {
      examAudio.currentTime = Math.max(0, (examAudio.currentTime || 0) - seconds);
    } catch {
      // Ignore seek errors when media metadata is not loaded.
    }
  }

  function resolveInitialTrack() {
    const params = new URLSearchParams(window.location.search);
    const spor = params.get('spor');
    if (spor === '10-trinn' || spor === 'vgs-1' || spor === 'vgs-2' || spor === 'vgs-3' || spor === 'tider') {
      return spor;
    }
    try {
      const level = String(localStorage.getItem('spansk123_practiceLevel') || '').trim().toLowerCase();
      if (level === 'vgs3' || level === 'vgs-3' || level === 'b1' || level === 'b1-b2' || level === 'b1_b2' || level === 'b2') return 'vgs-3';
      if (level === 'vgs2' || level === 'vgs-2' || level === 'a2') return 'vgs-2';
      if (level === 'vgs1' || level === 'vgs-1' || level === 'a1-a2' || level === 'a1_a2') return 'vgs-1';
    } catch {
      // Ignore storage access errors in restricted contexts.
    }
    return '10-trinn';
  }

  function loadDrafts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveDraftValue(key, value) {
    try {
      const all = loadDrafts();
      if (value === '' || value === false) {
        delete all[key];
      } else {
        all[key] = value;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {
      // Ignore storage quota errors in restricted environments.
    }
  }

  function clearDraftPrefix(prefix) {
    try {
      const all = loadDrafts();
      for (const key of Object.keys(all)) {
        if (key.startsWith(prefix)) delete all[key];
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {
      // Ignore storage errors.
    }
  }

  function appendChildren(parent, ...children) {
    for (const child of children.flat(Infinity)) {
      if (child === undefined || child === null || child === false) continue;
      parent.append(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return parent;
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
    return appendChildren(node, ...children);
  }

  function insertTextAtCursor(textarea, text, { focusTarget = true } = {}) {
    if (!textarea) return;
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? start;
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);
    const spacer = before.length > 0 && !/[\s\n]$/.test(before) && text.length > 2 ? ' ' : '';
    const inserted = spacer + text;
    textarea.value = before + inserted + after;
    const caret = start + inserted.length;
    if (focusTarget) {
      textarea.focus();
      textarea.setSelectionRange(caret, caret);
    }
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function createAccentHint(id) {
    return el('p', {
      id,
      className: 'accent-hint no-print',
      textContent:
        'Tips: Hold inne a, e, i, o, u, n eller ? og ! på tastaturet for spanske tegn (f.eks. a → á), eller klikk på knappene under.',
    });
  }

  function createAccentBar(defaultTextareaGetter, { preferDefault = false } = {}) {
    const bar = el('div', { className: 'accent-bar no-print', role: 'toolbar', 'aria-label': 'Spanske spesialtegn' });
    const buttons = DATA.accentChars.map((ch, idx) =>
      el('button', {
        type: 'button',
        className: 'accent-btn',
        tabindex: idx === 0 ? '0' : '-1',
        textContent: ch,
        'aria-label': `Sett inn ${ch}`,
        onMousedown: (e) => e.preventDefault(),
        onKeydown: (e) => {
          let nextIdx = -1;
          if (e.key === 'ArrowRight') nextIdx = (idx + 1) % buttons.length;
          else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + buttons.length) % buttons.length;
          else if (e.key === 'Home') nextIdx = 0;
          else if (e.key === 'End') nextIdx = buttons.length - 1;
          if (nextIdx === -1) return;
          e.preventDefault();
          buttons.forEach((b, i) => b.setAttribute('tabindex', i === nextIdx ? '0' : '-1'));
          buttons[nextIdx].focus();
        },
        onClick: () => {
          const target = !preferDefault && activeTextarea && document.body.contains(activeTextarea)
            ? activeTextarea
            : defaultTextareaGetter();
          insertTextAtCursor(target, ch);
        },
      }),
    );
    bar.append(...buttons);
    return bar;
  }

  function createConfirmClearControl(labelText, onConfirm) {
    const holder = el('span', { className: 'toolbar-row mb-0' });

    const renderInitial = (focusButton) => {
      const btn = el('button', {
        type: 'button',
        className: 'btn-secondary',
        textContent: labelText,
        onClick: () => renderPending(),
      });
      holder.replaceChildren(btn);
      if (focusButton) btn.focus();
    };

    const renderPending = () => {
      const confirmBtn = el('button', {
        type: 'button',
        className: 'btn-accent',
        dataset: { confirmClear: 'pending' },
        textContent: 'Bekreft tømming',
        onClick: () => {
          onConfirm();
          renderInitial(true);
        },
      });
      const cancelBtn = el('button', {
        type: 'button',
        className: 'btn-secondary',
        textContent: 'Avbryt',
        onClick: () => renderInitial(true),
      });
      holder.replaceChildren(confirmBtn, cancelBtn);
      confirmBtn.focus();
    };

    renderInitial(false);
    return holder;
  }

  function renderSectionJumpNav(links) {
    return el(
      'nav',
      { className: 'section-jump-nav no-print', 'aria-label': 'Hopp til del i oppgaven' },
      links.map((item) =>
        el('a', {
          className: 'section-jump-link',
          href: `#${item.id}`,
          textContent: item.label,
        }),
      ),
    );
  }

  function renderExamAudioPlayer({ src, variantLabel = '', allowExamMode = false, idleHint = '' }) {
    if (!src) {
      return el('p', {
        className: 'status-note',
        textContent:
          idleHint ||
          'Lydopptak kommer. Les høyt selv eller la lærer eller læringspartner lese teksten i mellomtiden.',
      });
    }

    const box = el('div', { className: 'audio-player-box' });
    const playBtn = el('button', {
      type: 'button',
      className: 'btn-primary',
      onClick: () => togglePlayExamAudio(src, { allowExamMode }),
    });
    const rate1Btn = el('button', {
      type: 'button',
      className: 'btn-secondary audio-rate-btn',
      textContent: '1x',
      onClick: () => setExamAudioRate(1),
    });
    const rateSlowBtn = el('button', {
      type: 'button',
      className: 'btn-secondary audio-rate-btn',
      textContent: '0,75x',
      onClick: () => setExamAudioRate(0.75),
    });
    const rewindBtn = el('button', {
      type: 'button',
      className: 'btn-secondary',
      textContent: '-5 sek',
      onClick: () => rewindExamAudio(5),
    });

    const playCounterBadge = allowExamMode ? el('span', { className: 'variant-pill' }) : null;
    const examCheckbox = allowExamMode
      ? el('input', {
          type: 'checkbox',
          checked: audioPlayback.examModeBySrc[src] ? 'true' : null,
          onChange: (e) => {
            audioPlayback.examModeBySrc[src] = e.target.checked;
            audioPlayback.errorText = '';
            sync();
          },
        })
      : null;
    if (examCheckbox) {
      examCheckbox.checked = Boolean(audioPlayback.examModeBySrc[src]);
    }

    const statusLine = el('p', { className: 'audio-status-line', role: 'status', 'aria-live': 'polite' });

    const sync = () => {
      const isThisPlaying = audioPlayback.activeSrc === src && audioPlayback.playing;
      const examMode = Boolean(allowExamMode && audioPlayback.examModeBySrc[src]);
      const usedPlays = audioPlayback.playCounts[src] || 0;

      playBtn.textContent = isThisPlaying ? 'Pause lyd' : 'Spill av lyd';
      rate1Btn.setAttribute('aria-pressed', audioPlayback.rate === 1 ? 'true' : 'false');
      rateSlowBtn.setAttribute('aria-pressed', audioPlayback.rate === 0.75 ? 'true' : 'false');

      if (allowExamMode) {
        rewindBtn.classList.toggle('hidden', examMode);
        playCounterBadge.textContent = examMode
          ? `Avspilling ${Math.min(usedPlays, 2)} av 2`
          : `Avspillinger: ${usedPlays}`;
      }

      if (audioPlayback.errorText && audioPlayback.activeSrc === src) {
        statusLine.className = 'audio-status-line is-error';
        statusLine.textContent = audioPlayback.errorText;
      } else if (isThisPlaying) {
        statusLine.className = 'audio-status-line';
        statusLine.textContent = `Spiller av (${audioPlayback.rate === 0.75 ? '0,75x' : '1x'} hastighet).`;
      } else {
        statusLine.className = 'audio-status-line';
        statusLine.textContent = allowExamMode
          ? 'Lytt gjennom opptaket før du sjekker transkripsjonen.'
          : 'Lytt først og svar høyt før du sjekker spørsmålet på spansk.';
      }
    };

    audioPlayback.listeners.add(sync);

    if (variantLabel || allowExamMode) {
      box.append(
        el(
          'div',
          { className: 'audio-player-head' },
          variantLabel ? el('span', { className: 'variant-pill', textContent: variantLabel }) : null,
          playCounterBadge,
          allowExamMode
            ? el('label', { className: 'exam-mode-toggle' }, examCheckbox, el('span', { textContent: 'Prøvemodus (maks 2 avspillinger)' }))
            : null,
        ),
      );
    }

    box.append(
      el('div', { className: 'audio-controls-row' }, playBtn, rate1Btn, rateSlowBtn, rewindBtn),
      statusLine,
    );

    sync();
    return box;
  }

  function formatTimer(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function stopTimer() {
    if (timerState.intervalId) {
      clearInterval(timerState.intervalId);
      timerState.intervalId = null;
    }
    timerState.running = false;
  }

  function updateTrackTabs() {
    for (const tab of trackTabs) {
      tab.setAttribute('aria-pressed', tab.dataset.track === activeTrack ? 'true' : 'false');
    }
  }

  function updatePageHeaderForTrack(trackId) {
    const copy = TRACK_HEADER_COPY[trackId] || TRACK_HEADER_COPY['10-trinn'];
    if (headerEyebrowEl) headerEyebrowEl.textContent = copy.eyebrow;
    if (headerTitleEl) headerTitleEl.textContent = copy.title;
    if (headerLeadEl) headerLeadEl.textContent = copy.lead;
    if (typeof document !== 'undefined') {
      document.title = trackId === '10-trinn' ? (initialDocTitle || copy.docTitle) : copy.docTitle;
    }
  }

  function scrollToPendingInitialHash() {
    if (!pendingInitialHash) return;
    const hashId = pendingInitialHash;
    pendingInitialHash = '';
    if (!/^section-[a-z0-9-]+$/u.test(hashId)) return;
    const target = document.getElementById(hashId);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ block: 'start' });
    }
  }

  function switchTrack(nextTrack) {
    if (nextTrack === activeTrack) return;
    pendingInitialHash = '';
    stopTimer();
    stopExamAudio();
    activeTrack = nextTrack;
    examinerState = { questionIndex: 0, showHelp: false, showTip: false, showQuestionEs: false };
    updateTrackTabs();
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('spor', nextTrack);
      url.hash = '';
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history errors on file:// if restricted.
    }
    render();
  }

  function renderExaminerTrainer(questions, titleText, sectionId = 'section-sensor') {
    const sectionEl = el('section', {
      className: 'card examiner-section no-print',
      id: sectionId,
      'aria-labelledby': 'examinerTitle',
    });
    sectionEl.append(
      el('h2', { id: 'examinerTitle', textContent: titleText || 'Sensorsamtale: Øv på uforberedte spørsmål' }),
      el('p', {
        className: 'lead',
        textContent: 'Svar høyt på spansk før du sjekker norsk oversettelse eller eksempelsvar.',
      }),
    );

    const box = el('div', { className: 'examiner-box' });
    sectionEl.append(box);

    function updateExaminerBox(focusAction) {
      const safeIdx = Math.min(examinerState.questionIndex, questions.length - 1);
      const current = questions[safeIdx];
      const hasAudio = Boolean(current.audioSrc);
      const showEsText = !hasAudio || examinerState.showQuestionEs;

      const badge = el('span', {
        className: 'badge',
        textContent: `Sensorspørsmål ${safeIdx + 1} av ${questions.length}`,
      });

      const esQuestionEl = el('p', {
        className: `examiner-question-es ${showEsText ? '' : 'hidden'}`.trim(),
        lang: 'es',
        textContent: current.es,
      });

      const audioBlock = renderExamAudioPlayer({
        src: current.audioSrc,
        allowExamMode: false,
        idleHint:
          'Lydopptak kommer. Les spørsmålet høyt selv eller la lærer eller læringspartner stille det som en ekte sensorsamtale.',
      });

      const helpBox = el('p', {
        className: `quiz-feedback ok ${examinerState.showHelp ? '' : 'hidden'}`.trim(),
        role: 'status',
        'aria-live': 'polite',
        textContent: `Norsk betydning: ${current.no}`,
      });

      const tipBox = el(
        'p',
        {
          className: `quiz-feedback ok ${examinerState.showTip ? '' : 'hidden'}`.trim(),
          role: 'status',
          'aria-live': 'polite',
        },
        document.createTextNode('Eksempelsvar: '),
        el('span', { lang: 'es', textContent: current.tipEs }),
      );

      const toggleEsBtn = hasAudio
        ? el('button', {
            type: 'button',
            className: 'btn-secondary',
            textContent: examinerState.showQuestionEs ? 'Skjul spørsmålet på spansk' : 'Vis spørsmålet på spansk',
            onClick: () => {
              examinerState.showQuestionEs = !examinerState.showQuestionEs;
              esQuestionEl.classList.toggle('hidden', !examinerState.showQuestionEs);
              toggleEsBtn.textContent = examinerState.showQuestionEs
                ? 'Skjul spørsmålet på spansk'
                : 'Vis spørsmålet på spansk';
            },
          })
        : null;

      const helpBtn = el('button', {
        type: 'button',
        className: 'btn-secondary',
        textContent: examinerState.showHelp ? 'Skjul norsk hjelp' : 'Vis norsk hjelp',
        onClick: () => {
          examinerState.showHelp = !examinerState.showHelp;
          helpBox.classList.toggle('hidden', !examinerState.showHelp);
          helpBtn.textContent = examinerState.showHelp ? 'Skjul norsk hjelp' : 'Vis norsk hjelp';
        },
      });

      const tipBtn = el('button', {
        type: 'button',
        className: 'btn-secondary',
        textContent: examinerState.showTip ? 'Skjul eksempelsvar' : 'Vis tipssvar på spansk',
        onClick: () => {
          examinerState.showTip = !examinerState.showTip;
          tipBox.classList.toggle('hidden', !examinerState.showTip);
          tipBtn.textContent = examinerState.showTip ? 'Skjul eksempelsvar' : 'Vis tipssvar på spansk';
        },
      });

      const prevBtn = el('button', {
        type: 'button',
        className: 'btn-secondary',
        textContent: 'Forrige spørsmål',
        disabled: safeIdx === 0 ? 'true' : null,
        onClick: () => {
          if (safeIdx > 0) {
            stopExamAudio();
            examinerState = {
              questionIndex: safeIdx - 1,
              showHelp: false,
              showTip: false,
              showQuestionEs: false,
            };
            updateExaminerBox(safeIdx - 1 > 0 ? 'prev' : 'next');
          }
        },
      });

      const nextBtn = el('button', {
        type: 'button',
        className: 'btn-primary',
        textContent: safeIdx === questions.length - 1 ? 'Start spørsmål på nytt' : 'Neste sensorspørsmål',
        onClick: () => {
          stopExamAudio();
          const nextIdx = safeIdx === questions.length - 1 ? 0 : safeIdx + 1;
          examinerState = {
            questionIndex: nextIdx,
            showHelp: false,
            showTip: false,
            showQuestionEs: false,
          };
          updateExaminerBox('next');
        },
      });

      const recordHost = el('div', { className: 'examiner-self-record-host' });
      const mountSelfRecord = () => {
        window.PronunciationRecording?.mount?.(recordHost, {
          beforeStart: () => {
            if (examAudio) {
              try {
                examAudio.pause();
                examAudio.currentTime = 0;
              } catch {}
            }
            audioPlayback.playing = false;
            audioPlayback.errorText = '';
            notifyAudioListeners();
          },
        });
      };
      const selfRecordDetails = el(
        'details',
        {
          className: 'examiner-self-record',
          onToggle: () => {
            if (selfRecordDetails.open) {
              mountSelfRecord();
            } else {
              window.PronunciationRecording?.clear?.();
            }
          },
        },
        el('summary', { textContent: 'Øv på å svare høyt: midlertidig selvinspilling (valgfritt, maks 15 sek)' }),
        recordHost,
      );

      box.replaceChildren(
        badge,
        esQuestionEl,
        audioBlock,
        helpBox,
        tipBox,
        el('div', { className: 'toolbar-row mt-md mb-0' }, toggleEsBtn, helpBtn, tipBtn, prevBtn, nextBtn),
        selfRecordDetails,
      );

      if (focusAction === 'prev' && !prevBtn.disabled) prevBtn.focus();
      else if (focusAction === 'next') nextBtn.focus();
    }

    updateExaminerBox(null);
    return sectionEl;
  }

  function renderConversationStrategiesSection(strategies, insertPhraseIntoOutline) {
    if (!strategies) return null;

    const sectionEl = el('section', {
      className: 'card strategies-section no-print',
      id: 'section-samtalestrategier',
      'aria-labelledby': 'strategiesTitle',
    });

    const insertStatusEl = el('p', {
      className: 'strategy-insert-status hidden',
      role: 'status',
      'aria-live': 'polite',
    });

    appendChildren(
      sectionEl,
      el('h2', { id: 'strategiesTitle', textContent: strategies.title }),
      el('p', { className: 'lead', textContent: strategies.subtitle }),
      strategies.lk20Note ? el('p', { className: 'exam-context-note', textContent: strategies.lk20Note }) : null,
      insertStatusEl,
    );

    const categoryGrid = el(
      'div',
      { className: 'strategy-grid' },
      (strategies.categories || []).map((cat) =>
        el(
          'article',
          { className: 'strategy-card', dataset: { strategyCategory: cat.id } },
          el('h3', { textContent: cat.title }),
          el('p', { className: 'status-note mt-0', textContent: cat.when }),
          el(
            'div',
            { className: 'strategy-phrase-list' },
            (cat.phrases || []).map((phrase) =>
              el(
                'button',
                {
                  type: 'button',
                  className: 'strategy-phrase-btn',
                  dataset: { strategyPhrase: phrase.es },
                  onClick: () => {
                    const targetLabel = insertPhraseIntoOutline(phrase.es);
                    insertStatusEl.classList.remove('hidden');
                    insertStatusEl.textContent = `Lagt til i stikkordarket (${targetLabel}): «${phrase.es}»`;
                  },
                },
                el('span', { className: 'strategy-phrase-es', lang: 'es', textContent: phrase.es }),
                el('span', { className: 'strategy-phrase-no', textContent: phrase.no }),
              ),
            ),
          ),
        ),
      ),
    );
    sectionEl.append(categoryGrid);

    const scenarios = strategies.scenarios || [];
    if (scenarios.length > 0) {
      const drillWrap = el('div', { className: 'strategy-drill-wrap' });
      drillWrap.append(
        el('h3', { textContent: 'Øv på situasjoner: Hva sier du til sensor når...' }),
        el('p', {
          className: 'status-note',
          textContent: 'Velg svaret som best holder samtalen i gang på spansk.',
        }),
      );

      const shuffledScenarios = scenarios.map((sc, idx) => {
        const key = `10-trinn:strategy:${idx}`;
        return {
          sc,
          idx,
          key,
          shuffled: getShuffledOptions(key, sc.options, sc.correctIndex),
        };
      });

      const scoreStrong = el('strong', { role: 'status', 'aria-live': 'polite' });
      const resetBtn = el('button', {
        type: 'button',
        className: 'btn-secondary',
        textContent: 'Nullstill situasjonsøving',
      });
      const scoreRow = el('div', { className: 'toolbar-row mb-0 hidden' }, scoreStrong, resetBtn);
      const repainters = [];

      const updateStrategyScore = () => {
        let answered = 0;
        let correct = 0;
        for (const entry of shuffledScenarios) {
          const chosen = strategyAnswers[entry.key];
          if (typeof chosen === 'number') {
            answered += 1;
            if (chosen === entry.shuffled.correctIndex) correct += 1;
          }
        }
        if (answered > 0) {
          scoreRow.classList.remove('hidden');
          scoreStrong.textContent = `Samtalestrategier: ${correct} av ${scenarios.length} riktige (${answered} besvart).`;
        } else {
          scoreRow.classList.add('hidden');
          scoreStrong.textContent = '';
        }
      };

      resetBtn.addEventListener('click', () => {
        shuffledScenarios.forEach((entry) => delete strategyAnswers[entry.key]);
        repainters.forEach((fn) => fn());
        updateStrategyScore();
      });

      shuffledScenarios.forEach(({ sc, idx, key, shuffled }) => {
        const qBox = el('div', { className: 'quiz-question', dataset: { strategyScenario: String(idx + 1) } });
        qBox.append(el('strong', { textContent: `${idx + 1}. ${sc.situation}` }));

        const opts = el('div', { className: 'quiz-options' });
        const feedbackEl = el('div', { className: 'quiz-feedback hidden', role: 'status', 'aria-live': 'polite' });
        const optionButtons = [];

        const paintScenario = () => {
          const chosen = strategyAnswers[key];
          const hasChosen = typeof chosen === 'number';
          optionButtons.forEach((btn, oIdx) => {
            btn.className = 'quiz-option-btn';
            if (hasChosen && chosen === oIdx) {
              btn.classList.add(oIdx === shuffled.correctIndex ? 'selected-correct' : 'selected-wrong');
            }
          });
          if (hasChosen) {
            const isRight = chosen === shuffled.correctIndex;
            const tagPrefix = sc.strategyTag ? `[${sc.strategyTag}] ` : '';
            feedbackEl.className = `quiz-feedback ${isRight ? 'ok' : 'wrong'}`;
            feedbackEl.textContent = `${tagPrefix}${isRight ? 'Riktig!' : `Bedre strategi: ${shuffled.options[shuffled.correctIndex]}`} ${sc.explanation}`;
          } else {
            feedbackEl.className = 'quiz-feedback hidden';
            feedbackEl.textContent = '';
          }
        };

        repainters.push(paintScenario);

        shuffled.options.forEach((optText, oIdx) => {
          const btn = el('button', {
            type: 'button',
            className: 'quiz-option-btn',
            lang: 'es',
            textContent: optText,
            onClick: () => {
              strategyAnswers[key] = oIdx;
              paintScenario();
              updateStrategyScore();
              btn.focus();
            },
          });
          optionButtons.push(btn);
          opts.append(btn);
        });

        paintScenario();
        qBox.append(opts, feedbackEl);
        drillWrap.append(qBox);
      });

      updateStrategyScore();
      drillWrap.append(scoreRow);
      sectionEl.append(drillWrap);
    }

    return sectionEl;
  }

  function renderGradeCompass(
    compass,
    {
      title = 'Svarløft: Slik bygger du ut svaret',
      leadPrefix = 'Sammenlign tre svar på samme spørsmål: ',
      disclaimer = 'Eksemplene viser hvordan du kan utvide et kort svar med begrunnelse, bindeord og tidsformskifte. På eksamen gjør sensor alltid en helhetsvurdering av hele samtalen, forståelsen og uttalen.',
    } = {},
  ) {
    if (!compass) return null;
    return el(
      'section',
      { className: 'card compass-section no-print', id: 'section-kompass', 'aria-labelledby': 'compassTitle' },
      el('h2', { id: 'compassTitle', textContent: title }),
      el(
        'p',
        { className: 'lead' },
        document.createTextNode(leadPrefix),
        el('span', { lang: 'es', textContent: `«${compass.questionEs}»` }),
      ),
      el('p', {
        className: 'status-note',
        textContent: disclaimer,
      }),
      el(
        'div',
        { className: 'compass-grid' },
        compass.levels.map((lvl, index) =>
          el(
            'article',
            { className: `compass-card ${index === 2 ? 'grade-high' : ''}` },
            el('h3', { textContent: lvl.grade }),
            el('small', { textContent: lvl.label }),
            el('p', { className: 'compass-spanish', lang: 'es', textContent: lvl.spanish }),
            el('p', { className: 'status-note', textContent: lvl.norwegianWhy }),
            el(
              'ul',
              { className: 'compass-highlights' },
              lvl.highlights.map((h) => el('li', { textContent: h })),
            ),
          ),
        ),
      ),
    );
  }

  function renderTenTrinnTrack() {
    const track = DATA.tracks['10-trinn'];
    const tasks = track.tasks;
    const task = tasks.find((t) => t.id === selectedTaskId) || tasks[0];
    const drafts = loadDrafts();
    const prefix = `10trinn:${task.id}:`;

    const outlineFields = [
      { key: 'intro', label: '1. Innledning og nåtid (presens)', placeholder: 'Stikkord på spansk: Hvem du er, hverdag og hovedpoeng...' },
      { key: 'pastFuture', label: '2. Erfaring (presens perfektum) og planer (ir a + infinitiv)', placeholder: 'F.eks. Esta semana he... / El sábado voy a...' },
      { key: 'culture', label: '3. Kulturpoeng og sammenligning med Spania eller Latin-Amerika', placeholder: 'F.eks. En cambio, en España...' },
      { key: 'closing', label: '4. Avslutning og nøkkelord til samtale', placeholder: 'En conclusión... / Viktige ord jeg vil huske...' },
    ];

    const textareaRefs = [];
    const mirrorRefs = [];

    const timerDisplayEl = el('span', {
      className: 'timer-display',
      id: 'examTimerDisplay',
      textContent: formatTimer(timerState.remainingSeconds),
    });

    const timerStatusEl = el('span', {
      className: 'status-note mb-0',
      role: 'status',
      'aria-live': 'polite',
      textContent: '',
    });

    const timerStartBtn = el('button', {
      type: 'button',
      className: 'btn-primary',
      textContent: timerState.running ? 'Pause' : 'Start timer',
      onClick: () => {
        if (timerState.running) {
          stopTimer();
          timerStartBtn.textContent = 'Start timer';
          timerStatusEl.textContent = 'Timer satt på pause.';
          return;
        }
        timerState.running = true;
        timerStartBtn.textContent = 'Pause';
        timerStatusEl.textContent = '';
        timerState.intervalId = setInterval(() => {
          if (timerState.remainingSeconds > 0) {
            timerState.remainingSeconds -= 1;
            const live = document.getElementById('examTimerDisplay');
            if (live) live.textContent = formatTimer(timerState.remainingSeconds);
          } else {
            stopTimer();
            timerStartBtn.textContent = 'Start timer';
            timerStatusEl.textContent = 'Tiden er ute.';
          }
        }, 1000);
      },
    });

    const container = el('div');

    const stepDefs = [
      { id: 'oppgave', label: '1. Oppgave og stikkord' },
      { id: 'sensor', label: '2. Øv med sensor' },
      { id: 'strategier', label: '3. Strategier og Svarløft' },
    ];
    const stepBar = el(
      'nav',
      { className: 'exam-step-tabs no-print', 'aria-label': 'Steg i muntlig eksamensforberedelse' },
      stepDefs.map((step) =>
        el('button', {
          type: 'button',
          className: 'exam-step-tab',
          dataset: { examStep: step.id },
          'aria-pressed': tenTrinnStep === step.id ? 'true' : 'false',
          textContent: step.label,
          onClick: () => {
            tenTrinnStep = step.id;
            render();
          },
        }),
      ),
    );

    const stepPaneOppgave = el('div', {
      className: 'exam-step-pane',
      dataset: { stepPane: 'oppgave' },
      hidden: tenTrinnStep !== 'oppgave' ? '' : null,
    });
    const stepPaneSensor = el('div', {
      className: 'exam-step-pane',
      dataset: { stepPane: 'sensor' },
      hidden: tenTrinnStep !== 'sensor' ? '' : null,
    });
    const stepPaneStrategier = el('div', {
      className: 'exam-step-pane',
      dataset: { stepPane: 'strategier' },
      hidden: tenTrinnStep !== 'strategier' ? '' : null,
    });

    container.append(stepBar);

    stepPaneOppgave.append(
      el(
        'section',
        { className: 'rule-banner no-print' },
        el('strong', { textContent: track.tensesRuleTitle }),
        el('span', { textContent: track.tensesRuleBody }),
      ),
      el(
        'section',
        { className: 'card no-print' },
        el('div', { className: 'toolbar-row' },
          el('div', null,
            el('span', { className: 'badge', textContent: track.badge }),
            el('h2', { className: 'mt-xs', textContent: track.title }),
          ),
          el('button', {
            type: 'button',
            className: 'btn-accent',
            textContent: 'Trekk tilfeldig eksamensoppgave',
            onClick: () => {
              stopExamAudio();
              const others = tasks.filter((t) => t.id !== task.id);
              const pick = others[Math.floor(Math.random() * others.length)] || tasks[0];
              selectedTaskId = pick.id;
              examinerState = { questionIndex: 0, showHelp: false, showTip: false, showQuestionEs: false };
              render();
            },
          }),
        ),
        el('p', { className: 'lead', textContent: track.subtitle }),
        el(
          'div',
          { className: 'topic-selector-grid', role: 'group', 'aria-label': 'Velg eksamenstema for 10. trinn' },
          tasks.map((t) =>
            el(
              'button',
              {
                type: 'button',
                className: 'topic-card-btn',
                'aria-pressed': t.id === task.id ? 'true' : 'false',
                onClick: () => {
                  stopExamAudio();
                  selectedTaskId = t.id;
                  examinerState = { questionIndex: 0, showHelp: false, showTip: false, showQuestionEs: false };
                  render();
                },
              },
              el('small', { textContent: t.themeBadge }),
              el('strong', { textContent: t.title }),
              el('span', { lang: 'es', textContent: t.spanishTitle }),
            ),
          ),
        ),
      ),
    );

    const taskCard = el(
      'section',
      { className: 'card', id: 'section-oppgave' },
      el('p', { className: 'print-only eyebrow mb-0', textContent: 'Spanskeksamen.no — Eksamensark 10. trinn muntlig (LK20)' }),
      el('span', { className: 'badge badge-ok', textContent: task.themeBadge }),
      el('h2', { className: 'mt-xs', textContent: task.title }),
      el('p', { lang: 'es', className: 'status-note', textContent: task.spanishTitle }),
      el('p', { className: 'font-semibold', textContent: task.prompt }),
      el('h3', { textContent: 'Dette bør du ha med i presentasjonen' }),
      el('ul', null, task.bulletPoints.map((b) => el('li', { textContent: b }))),
      el('p', { className: 'status-note', textContent: task.allowedTensesNote }),
      el(
        'details',
        { className: 'no-print' },
        el('summary', { textContent: 'Tips til 48-timers forberedelse' }),
        el('ul', null, task.prepGuide.map((g) => el('li', { textContent: g }))),
      ),
    );
    stepPaneOppgave.append(taskCard);

    const outlineCard = el('section', { className: 'card-white', id: 'section-stikkord' });
    outlineCard.append(
      el('h3', { textContent: 'Stikkord og disposisjonsbygger' }),
      el('p', {
        className: 'status-note no-print',
        textContent:
          'Klikk i et felt og skriv stikkordene dine på spansk, eller sett inn forslag fra frasebanken ved siden av. Notatene lagres automatisk lokalt i denne nettleseren.',
      }),
      createAccentHint('tenTrinnAccentHint'),
      createAccentBar(() => textareaRefs[0]),
    );

    for (const f of outlineFields) {
      const storageId = `${prefix}${f.key}`;
      const mirror = el('div', {
        className: 'print-mirror',
        'aria-hidden': 'true',
        dataset: { mirrorField: f.key },
      });
      const ta = el('textarea', {
        rows: '3',
        lang: 'es',
        placeholder: f.placeholder,
        'aria-describedby': 'tenTrinnAccentHint',
        'data-draft-field': f.key,
        onFocus: (e) => {
          activeTextarea = e.target;
        },
        onInput: (e) => {
          saveDraftValue(storageId, e.target.value);
          mirror.textContent = e.target.value.trim() ? e.target.value : '—';
        },
      });
      setupAccentInput(ta);
      const initialVal = typeof drafts[storageId] === 'string' ? drafts[storageId] : '';
      ta.value = initialVal;
      mirror.textContent = initialVal.trim() ? initialVal : '—';
      textareaRefs.push(ta);
      mirrorRefs.push(mirror);
      outlineCard.append(el('label', { className: 'field-label' }, f.label, ta, mirror));
    }

    outlineCard.append(
      el(
        'div',
        { className: 'print-only print-lk20-box' },
        el('strong', { textContent: 'Huskeliste til muntlig vurdering (LK20):' }),
        el(
          'ul',
          { className: 'mb-0 mt-xs' },
          task.checklist.map((item) => el('li', { textContent: item })),
        ),
      ),
      el(
        'div',
        { className: 'toolbar-row no-print mb-0' },
        el('button', {
          type: 'button',
          className: 'btn-primary',
          textContent: 'Skriv ut stikkordark',
          onClick: () => window.print(),
        }),
        createConfirmClearControl('Tøm notater', () => {
          clearDraftPrefix(prefix);
          textareaRefs.forEach((ta, i) => {
            ta.value = '';
            mirrorRefs[i].textContent = '—';
          });
        }),
      ),
    );

    const phraseCard = el('section', { className: 'card-white phrase-bank-card no-print' });
    phraseCard.append(
      el('h3', { textContent: 'Klikkbar frase- og bindeordsbank' }),
      el('p', {
        className: 'status-note',
        textContent: 'Klikk på en setningsstarter for å sette den inn i feltet du skriver i.',
      }),
    );
    for (const grp of task.phraseBank) {
      phraseCard.append(
        el(
          'div',
          { className: 'phrase-group' },
          el('p', { className: 'phrase-group-title', textContent: grp.group }),
          el(
            'div',
            { className: 'phrase-chips' },
            grp.phrases.map((phrase) =>
              el('button', {
                type: 'button',
                className: 'phrase-chip',
                lang: 'es',
                textContent: phrase,
                onClick: () => {
                  const target = activeTextarea && document.body.contains(activeTextarea)
                    ? activeTextarea
                    : textareaRefs[0];
                  insertTextAtCursor(target, phrase);
                },
              }),
            ),
          ),
        ),
      );
    }

    const timerAndChecklist = el('section', { className: 'card-white no-print' });
    timerAndChecklist.append(
      el('h3', { textContent: 'Øv på tid og sjekk kvaliteten' }),
      el(
        'div',
        { className: 'timer-box' },
        el('div', null, el('div', { className: 'status-note', textContent: 'Presentasjonstimer' }), timerDisplayEl, timerStatusEl),
        el(
          'div',
          { className: 'toolbar-row mb-0' },
          el('button', {
            type: 'button',
            className: 'btn-secondary',
            textContent: '3 min',
            onClick: () => {
              stopTimer();
              timerState.presetSeconds = 180;
              timerState.remainingSeconds = 180;
              timerDisplayEl.textContent = formatTimer(180);
              timerStartBtn.textContent = 'Start timer';
              timerStatusEl.textContent = 'Satt til 3 minutter.';
            },
          }),
          el('button', {
            type: 'button',
            className: 'btn-secondary',
            textContent: '5 min',
            onClick: () => {
              stopTimer();
              timerState.presetSeconds = 300;
              timerState.remainingSeconds = 300;
              timerDisplayEl.textContent = formatTimer(300);
              timerStartBtn.textContent = 'Start timer';
              timerStatusEl.textContent = 'Satt til 5 minutter.';
            },
          }),
          timerStartBtn,
          el('button', {
            type: 'button',
            className: 'btn-secondary',
            textContent: 'Nullstill',
            onClick: () => {
              stopTimer();
              timerState.remainingSeconds = timerState.presetSeconds;
              timerDisplayEl.textContent = formatTimer(timerState.remainingSeconds);
              timerStartBtn.textContent = 'Start timer';
              timerStatusEl.textContent = 'Nullstilt.';
            },
          }),
        ),
      ),
      el('h4', { className: 'my-xs', textContent: 'Egenvurdering før eksamen' }),
      el(
        'ul',
        { className: 'checklist' },
        task.checklist.map((item, idx) => {
          const checkKey = `${prefix}check:${idx}`;
          const cb = el('input', {
            type: 'checkbox',
            onChange: (e) => saveDraftValue(checkKey, e.target.checked),
          });
          cb.checked = drafts[checkKey] === true;
          return el('li', null, el('label', null, cb, el('span', { textContent: item })));
        }),
      ),
    );

    const rightCol = el('div', null, phraseCard, timerAndChecklist);
    stepPaneOppgave.append(
      el('div', { className: 'split-grid' }, outlineCard, rightCol),
      el('div', { className: 'step-next-row no-print' },
        el('button', {
          type: 'button',
          className: 'btn-primary',
          textContent: 'Neste steg: Øv med sensor →',
          onClick: () => {
            tenTrinnStep = 'sensor';
            render();
            window.scrollTo?.({ top: 0, behavior: 'smooth' });
          },
        }),
      ),
    );
    stepPaneSensor.append(
      renderExaminerTrainer(task.examinerQuestions, 'Sensorsamtale: Øv på uforberedte oppfølgingsspørsmål', 'section-sensor'),
      el('div', { className: 'step-next-row no-print' },
        el('button', {
          type: 'button',
          className: 'btn-secondary',
          textContent: '← Tilbake til oppgave og stikkord',
          onClick: () => {
            tenTrinnStep = 'oppgave';
            render();
          },
        }),
        el('button', {
          type: 'button',
          className: 'btn-primary',
          textContent: 'Neste steg: Strategier og Svarløft →',
          onClick: () => {
            tenTrinnStep = 'strategier';
            render();
            window.scrollTo?.({ top: 0, behavior: 'smooth' });
          },
        }),
      ),
    );
    if (track.conversationStrategies) {
      stepPaneStrategier.append(
        renderConversationStrategiesSection(track.conversationStrategies, (phraseText) => {
          const isFocusedOutline = activeTextarea && textareaRefs.includes(activeTextarea) && document.body.contains(activeTextarea);
          const targetIdx = isFocusedOutline ? textareaRefs.indexOf(activeTextarea) : textareaRefs.length - 1;
          const target = textareaRefs[targetIdx] || textareaRefs[0];
          insertTextAtCursor(target, phraseText, { focusTarget: false });
          return outlineFields[targetIdx]?.label || 'Stikkordark';
        }),
      );
    }
    stepPaneStrategier.append(
      renderGradeCompass(task.gradeCompass),
      el('div', { className: 'step-next-row no-print' },
        el('button', {
          type: 'button',
          className: 'btn-secondary',
          textContent: '← Tilbake til sensorøving',
          onClick: () => {
            tenTrinnStep = 'sensor';
            render();
          },
        }),
      ),
    );

    container.append(stepPaneOppgave, stepPaneSensor, stepPaneStrategier);

    return container;
  }

  function renderQuizSection(sectionKeyPrefix, sectionData, { sectionId = '', extraClass = '' } = {}) {
    const questions = sectionData.questions || [];
    const sectionEl = el('section', {
      className: `card ${extraClass}`.trim(),
      id: sectionId || null,
    });

    appendChildren(
      sectionEl,
      el('h3', { textContent: sectionData.title }),
      sectionData.examNote ? el('p', { className: 'exam-context-note', textContent: sectionData.examNote }) : null,
      el('p', { className: 'status-note', textContent: sectionData.instruction }),
    );

    if (sectionData.transcriptEs) {
      let showTranscript = false;
      const transcriptArticle = el(
        'article',
        { className: 'reading-passage hidden' },
        el('strong', { textContent: 'Transkripsjon (spansk)' }),
        el('p', { lang: 'es', className: 'mb-0 mt-xs', textContent: sectionData.transcriptEs }),
      );
      const toggleTranscriptBtn = el('button', {
        type: 'button',
        className: 'btn-secondary mt-xs mb-sm',
        textContent: 'Vis transkripsjon (etter lytting)',
        onClick: () => {
          showTranscript = !showTranscript;
          transcriptArticle.classList.toggle('hidden', !showTranscript);
          toggleTranscriptBtn.textContent = showTranscript
            ? 'Skjul transkripsjon'
            : 'Vis transkripsjon (etter lytting)';
        },
      });
      sectionEl.append(
        renderExamAudioPlayer({
          src: sectionData.audioSrc,
          variantLabel: sectionData.variantLabel || '',
          allowExamMode: true,
          idleHint: `Lydopptak (${sectionData.variantLabel || 'spansk'}) klargjøres. Du kan øve med transkripsjonen under i mellomtiden.`,
        }),
        toggleTranscriptBtn,
        transcriptArticle,
      );
    } else if (sectionData.text) {
      const paragraphs = String(sectionData.text)
        .split(/\n\n+/)
        .map((chunk) => chunk.trim())
        .filter(Boolean);
      sectionEl.append(
        el(
          'article',
          { className: 'reading-passage' },
          sectionData.textTitle ? el('h4', { lang: 'es', className: 'mt-0', textContent: sectionData.textTitle }) : null,
          paragraphs.map((para) => el('p', { lang: 'es', textContent: para })),
        ),
      );
    }

    const scoreEl = el('p', {
      className: 'status-note font-bold hidden',
      role: 'status',
      'aria-live': 'polite',
    });

    const shuffledQuestions = questions.map((q, qIdx) => {
      const answerKey = `${sectionKeyPrefix}:${qIdx}`;
      return {
        q,
        qIdx,
        answerKey,
        shuffled: getShuffledOptions(answerKey, q.options, q.correctIndex),
      };
    });

    const updateScore = () => {
      let answeredCount = 0;
      let correctCount = 0;
      for (const item of shuffledQuestions) {
        const chosen = quizAnswers[item.answerKey];
        if (typeof chosen === 'number') {
          answeredCount += 1;
          if (chosen === item.shuffled.correctIndex) correctCount += 1;
        }
      }
      if (answeredCount > 0) {
        scoreEl.classList.remove('hidden');
        scoreEl.textContent = `Resultat så langt: ${correctCount} av ${questions.length} riktige (${answeredCount} besvart).`;
      } else {
        scoreEl.classList.add('hidden');
        scoreEl.textContent = '';
      }
    };

    shuffledQuestions.forEach(({ q, qIdx, answerKey, shuffled }) => {
      const qBox = el('div', { className: 'quiz-question' });
      const isLanguageSection = sectionId === 'section-sprak';
      const promptStr = String(q.prompt || '');
      const hasSpanishBlankPrompt = isLanguageSection && promptStr.includes('___');
      const promptHeading = el('strong');
      if (hasSpanishBlankPrompt) {
        promptHeading.append(
          document.createTextNode(`${qIdx + 1}. `),
          el('span', { lang: 'es', textContent: promptStr }),
        );
      } else if (isLanguageSection && promptStr.includes('«')) {
        promptHeading.append(document.createTextNode(`${qIdx + 1}. `));
        const segments = promptStr.split(/(«[^»]+»)/gu);
        for (const seg of segments) {
          if (seg.startsWith('«') && seg.endsWith('»')) {
            promptHeading.append(el('span', { lang: 'es', textContent: seg }));
          } else if (seg) {
            promptHeading.append(document.createTextNode(seg));
          }
        }
      } else {
        promptHeading.textContent = `${qIdx + 1}. ${promptStr}`;
      }
      qBox.append(promptHeading);

      const optsEl = el('div', { className: 'quiz-options' });
      const feedbackEl = el('div', { className: 'quiz-feedback hidden', role: 'status', 'aria-live': 'polite' });
      const optionButtons = [];

      const paintQuestion = () => {
        const chosen = quizAnswers[answerKey];
        const hasChosen = typeof chosen === 'number';
        optionButtons.forEach((btn, oIdx) => {
          btn.className = 'quiz-option-btn';
          if (hasChosen && chosen === oIdx) {
            btn.classList.add(oIdx === shuffled.correctIndex ? 'selected-correct' : 'selected-wrong');
          }
        });
        if (hasChosen) {
          const isRight = chosen === shuffled.correctIndex;
          feedbackEl.className = `quiz-feedback ${isRight ? 'ok' : 'wrong'}`;
          feedbackEl.textContent = `${isRight ? 'Riktig!' : `Ikke helt. Riktig svar: ${shuffled.options[shuffled.correctIndex]}.`} ${q.explanation}`;
        } else {
          feedbackEl.className = 'quiz-feedback hidden';
          feedbackEl.textContent = '';
        }
      };

      shuffled.options.forEach((optText, oIdx) => {
        const btn = el('button', {
          type: 'button',
          className: 'quiz-option-btn',
          ...(hasSpanishBlankPrompt ? { lang: 'es' } : {}),
          textContent: optText,
          onClick: () => {
            quizAnswers[answerKey] = oIdx;
            paintQuestion();
            updateScore();
            btn.focus();
          },
        });
        optionButtons.push(btn);
        optsEl.append(btn);
      });

      paintQuestion();
      qBox.append(optsEl, feedbackEl);
      sectionEl.append(qBox);
    });

    updateScore();
    sectionEl.append(scoreEl);
    return sectionEl;
  }

  function countWords(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/u).length;
  }

  function renderClozeLanguageSection(sectionKeyPrefix, sectionData, { sectionId = '', extraClass = '' } = {}) {
    const questions = sectionData.questions || [];
    const sectionEl = el('section', {
      className: `card ${extraClass}`.trim(),
      id: sectionId || null,
    });

    appendChildren(
      sectionEl,
      el('h3', { textContent: sectionData.title }),
      sectionData.examNote ? el('p', { className: 'exam-context-note', textContent: sectionData.examNote }) : null,
      el('p', { className: 'status-note', textContent: sectionData.instruction }),
    );

    const shuffledQuestions = questions.map((q, qIdx) => {
      const answerKey = `${sectionKeyPrefix}:${qIdx}`;
      return {
        q,
        qIdx,
        answerKey,
        shuffled: getShuffledOptions(answerKey, q.options, q.correctIndex),
      };
    });

    const blankButtonsByIndex = new Map();
    const firstOptionByIndex = new Map();
    const cardElsByIndex = new Map();

    const clozeParagraphs = String(sectionData.clozeText || '')
      .split(/\n\n+/)
      .map((chunk) => chunk.trim())
      .filter(Boolean);
    const passageNodes = clozeParagraphs.map((paraText) => {
      const passageParagraph = el('p', { lang: 'es', className: 'cloze-passage-body' });
      const parts = paraText.split(/(\[\[\d+\]\])/g);
      for (const part of parts) {
        const match = part.match(/^\[\[(\d+)\]\]$/);
        if (match) {
          const blankNumber = Number(match[1]);
          const qIdx = blankNumber - 1;
          const blankBtn = el('button', {
            type: 'button',
            className: 'cloze-blank-btn',
            lang: 'es',
            dataset: { clozeBlank: String(blankNumber) },
            textContent: `[${blankNumber}] ___`,
            'aria-label': `Luke ${blankNumber}: ubesvart. Gå til oppgave ${blankNumber}`,
            onClick: () => {
              const cardEl = cardElsByIndex.get(qIdx);
              if (cardEl && typeof cardEl.scrollIntoView === 'function') {
                cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
              const firstOpt = firstOptionByIndex.get(qIdx);
              if (firstOpt) firstOpt.focus();
            },
          });
          blankButtonsByIndex.set(qIdx, blankBtn);
          passageParagraph.append(blankBtn);
        } else if (part) {
          passageParagraph.append(document.createTextNode(part));
        }
      }
      return passageParagraph;
    });

    sectionEl.append(
      el(
        'article',
        { className: 'reading-passage cloze-passage' },
        sectionData.clozeTitle ? el('h4', { lang: 'es', className: 'mt-0', textContent: sectionData.clozeTitle }) : null,
        passageNodes,
      ),
    );

    const scoreEl = el('p', {
      className: 'status-note font-bold hidden',
      role: 'status',
      'aria-live': 'polite',
    });

    const updateScore = () => {
      let answeredCount = 0;
      let correctCount = 0;
      for (const item of shuffledQuestions) {
        const chosen = quizAnswers[item.answerKey];
        if (typeof chosen === 'number') {
          answeredCount += 1;
          if (chosen === item.shuffled.correctIndex) correctCount += 1;
        }
      }
      if (answeredCount > 0) {
        scoreEl.classList.remove('hidden');
        scoreEl.textContent = `Resultat så langt: ${correctCount} av ${questions.length} riktige (${answeredCount} besvart).`;
      } else {
        scoreEl.classList.add('hidden');
        scoreEl.textContent = '';
      }
    };

    const syncBlankButton = (qIdx, shuffled) => {
      const blankBtn = blankButtonsByIndex.get(qIdx);
      if (!blankBtn) return;
      const blankNumber = qIdx + 1;
      const chosen = quizAnswers[`${sectionKeyPrefix}:${qIdx}`];
      blankBtn.classList.remove('is-correct', 'is-wrong');
      if (typeof chosen !== 'number') {
        blankBtn.textContent = `[${blankNumber}] ___`;
        blankBtn.setAttribute('aria-label', `Luke ${blankNumber}: ubesvart. Gå til oppgave ${blankNumber}`);
        return;
      }
      const chosenWord = shuffled.options[chosen];
      const isRight = chosen === shuffled.correctIndex;
      if (isRight) {
        blankBtn.classList.add('is-correct');
        blankBtn.textContent = `[${blankNumber}] ✓ ${chosenWord}`;
        blankBtn.setAttribute('aria-label', `Luke ${blankNumber}: riktig, ${chosenWord}`);
      } else {
        blankBtn.classList.add('is-wrong');
        blankBtn.textContent = `[${blankNumber}] ✗ ${chosenWord}`;
        blankBtn.setAttribute('aria-label', `Luke ${blankNumber}: feil, valgte ${chosenWord}`);
      }
    };

    shuffledQuestions.forEach(({ q, qIdx, answerKey, shuffled }) => {
      const qBox = el('div', { className: 'quiz-question', dataset: { clozeQuestion: String(qIdx + 1) } });
      cardElsByIndex.set(qIdx, qBox);
      const hintMatch = String(q.prompt || '').match(/^(.*?)\s+(\([^)]+\))$/);
      const spanishPrompt = hintMatch ? hintMatch[1] : q.prompt;
      const norwegianHint = hintMatch ? ` ${hintMatch[2]}` : '';
      qBox.append(
        el(
          'strong',
          null,
          document.createTextNode(`Luke ${qIdx + 1}: `),
          el('span', { lang: 'es', textContent: spanishPrompt }),
          norwegianHint ? document.createTextNode(norwegianHint) : null,
        ),
      );

      const optsEl = el('div', { className: 'quiz-options' });
      const feedbackEl = el('div', { className: 'quiz-feedback hidden', role: 'status', 'aria-live': 'polite' });
      const optionButtons = [];

      const paintQuestion = () => {
        const chosen = quizAnswers[answerKey];
        const hasChosen = typeof chosen === 'number';
        optionButtons.forEach((btn, oIdx) => {
          btn.className = 'quiz-option-btn';
          if (hasChosen && chosen === oIdx) {
            btn.classList.add(oIdx === shuffled.correctIndex ? 'selected-correct' : 'selected-wrong');
          }
        });
        if (hasChosen) {
          const isRight = chosen === shuffled.correctIndex;
          const tagPrefix = q.grammarTag ? `[${q.grammarTag}] ` : '';
          feedbackEl.className = `quiz-feedback ${isRight ? 'ok' : 'wrong'}`;
          feedbackEl.textContent = `${tagPrefix}${isRight ? 'Riktig!' : `Ikke helt. Riktig svar: ${shuffled.options[shuffled.correctIndex]}.`} ${q.explanation}`;
        } else {
          feedbackEl.className = 'quiz-feedback hidden';
          feedbackEl.textContent = '';
        }
        syncBlankButton(qIdx, shuffled);
      };

      shuffled.options.forEach((optText, oIdx) => {
        const btn = el('button', {
          type: 'button',
          className: 'quiz-option-btn',
          lang: 'es',
          textContent: optText,
          onClick: () => {
            quizAnswers[answerKey] = oIdx;
            paintQuestion();
            updateScore();
            btn.focus();
          },
        });
        if (oIdx === 0) firstOptionByIndex.set(qIdx, btn);
        optionButtons.push(btn);
        optsEl.append(btn);
      });

      paintQuestion();
      qBox.append(optsEl, feedbackEl);
      sectionEl.append(qBox);
    });

    updateScore();
    sectionEl.append(scoreEl);
    return sectionEl;
  }

  function renderWritingTaskSection({
    trackId,
    track,
    activeSet,
    writingData,
    sectionId,
    textareaId,
    accentHintId,
    wordCounterId,
    printMirrorId,
    draftKeyBase,
    rows = 10,
    partBadge = '',
    fieldLabelText = 'Din tekst på spansk',
  }) {
    const drafts = loadDrafts();
    const choices = Array.isArray(writingData.genreChoices) && writingData.genreChoices.length > 0
      ? writingData.genreChoices
      : null;
    const choiceStateKey = `${trackId}:${activeSet.id}:${sectionId}`;
    const activeChoice = choices
      ? (choices.find((c) => c.id === selectedWritingGenreBySet[choiceStateKey]) || choices[0])
      : null;

    const effective = activeChoice
      ? {
          title: writingData.title,
          prompt: activeChoice.prompt || writingData.prompt,
          targetMin: activeChoice.targetMin ?? writingData.targetMin,
          targetMax: activeChoice.targetMax ?? writingData.targetMax,
          outline: activeChoice.outline || writingData.outline || [],
          phraseBank: activeChoice.phraseBank || writingData.phraseBank || [],
          checklist: activeChoice.checklist || writingData.checklist || [],
          models: activeChoice.models || writingData.models || [],
        }
      : writingData;

    const draftKey = activeChoice ? `${draftKeyBase}:${activeChoice.id}` : draftKeyBase;
    const legacyFallback = activeChoice && activeChoice.id === choices[0].id && typeof drafts[draftKeyBase] === 'string'
      ? drafts[draftKeyBase]
      : '';
    const initialWriting = typeof drafts[draftKey] === 'string' ? drafts[draftKey] : legacyFallback;

    const writingMirror = el('div', {
      className: 'print-mirror',
      id: printMirrorId,
      'aria-hidden': 'true',
    });
    const writingTextarea = el('textarea', {
      rows: String(rows),
      lang: 'es',
      id: textareaId,
      'aria-describedby': accentHintId,
      placeholder:
        'Skriv teksten din på spansk her. Hold inne a, e, i, o, u, n, ? eller ! for spanske tegn (a → á), eller bruk knappene og frasebanken over...',
      onFocus: (e) => {
        activeTextarea = e.target;
      },
    });
    setupAccentInput(writingTextarea);
    writingTextarea.value = initialWriting;
    writingMirror.textContent = initialWriting.trim() ? initialWriting : '—';

    const wordCounterBar = el('div', { className: 'word-counter-bar', id: wordCounterId });
    const updateWordCounter = () => {
      const words = countWords(writingTextarea.value);
      if (words > effective.targetMax) {
        wordCounterBar.className = 'word-counter-bar over-range';
        wordCounterBar.textContent = `Antall ord: ${words} (over veiledende grense på ${effective.targetMax} ord, vurder å stramme inn teksten)`;
      } else if (words >= effective.targetMin) {
        wordCounterBar.className = 'word-counter-bar in-range';
        wordCounterBar.textContent = `Antall ord: ${words} (god lengde, veiledende mål: ${effective.targetMin} til ${effective.targetMax} ord)`;
      } else {
        wordCounterBar.className = 'word-counter-bar';
        wordCounterBar.textContent = `Antall ord: ${words} (mål: ${effective.targetMin} til ${effective.targetMax} ord)`;
      }
    };
    updateWordCounter();

    writingTextarea.addEventListener('input', () => {
      saveDraftValue(draftKey, writingTextarea.value);
      writingMirror.textContent = writingTextarea.value.trim() ? writingTextarea.value : '—';
      updateWordCounter();
    });

    const writingFieldLabel = el(
      'label',
      { className: 'field-label', for: textareaId },
      fieldLabelText,
      writingTextarea,
      writingMirror,
    );

    const genrePanel = choices
      ? el(
          'div',
          { className: 'genre-choice-panel no-print' },
          el('p', { className: 'genre-choice-label', textContent: 'Velg sjanger og stilnivå (formell eller uformell):' }),
          el(
            'div',
            { className: 'genre-choice-grid', role: 'group', 'aria-label': 'Velg sjanger og stilnivå' },
            choices.map((choice) =>
              el(
                'button',
                {
                  type: 'button',
                  className: 'genre-choice-btn',
                  dataset: { writingGenre: choice.id },
                  'aria-pressed': choice.id === activeChoice.id ? 'true' : 'false',
                  onClick: () => {
                    if (selectedWritingGenreBySet[choiceStateKey] === choice.id) return;
                    selectedWritingGenreBySet[choiceStateKey] = choice.id;
                    render();
                    const refocus = root.querySelector(`#${sectionId} [data-writing-genre="${choice.id}"]`);
                    if (refocus) refocus.focus();
                  },
                },
                choice.badge ? el('small', { textContent: choice.badge }) : null,
                el('strong', { textContent: choice.label }),
                choice.description ? el('span', { textContent: choice.description }) : null,
              ),
            ),
          ),
        )
      : null;

    const writingCard = el('section', { className: 'card', id: sectionId });
    appendChildren(
      writingCard,
      el('p', { className: 'print-only eyebrow mb-0', textContent: `Spanskeksamen.no — ${track.label}: ${activeSet.title}` }),
      partBadge ? el('span', { className: 'badge writing-part-badge no-print', textContent: partBadge }) : null,
      el('h3', { textContent: effective.title }),
      writingData.examNote ? el('p', { className: 'exam-context-note no-print', textContent: writingData.examNote }) : null,
      genrePanel,
      el('p', { className: 'font-semibold', textContent: effective.prompt }),
      el('h4', { className: 'my-sm no-print', textContent: 'Foreslått disposisjon' }),
      el('ul', { className: 'no-print' }, effective.outline.map((o) => el('li', { textContent: o }))),
      createAccentHint(accentHintId),
      createAccentBar(() => writingTextarea, { preferDefault: true }),
      el(
        'div',
        { className: 'phrase-chips no-print mb-sm' },
        effective.phraseBank.map((p) =>
          el('button', {
            type: 'button',
            className: 'phrase-chip',
            lang: 'es',
            textContent: p,
            onClick: () => insertTextAtCursor(writingTextarea, p),
          }),
        ),
      ),
      wordCounterBar,
      writingFieldLabel,
      el(
        'div',
        { className: 'toolbar-row no-print mt-sm mb-sm' },
        createConfirmClearControl('Tøm skrivefelt', () => {
          saveDraftValue(draftKey, '');
          if (activeChoice && activeChoice.id === choices[0].id) {
            saveDraftValue(draftKeyBase, '');
          }
          writingTextarea.value = '';
          writingMirror.textContent = '—';
          updateWordCounter();
        }),
        el('button', {
          type: 'button',
          className: 'btn-primary',
          textContent: 'Skriv ut tekst og oppgave',
          onClick: () => window.print(),
        }),
      ),
      el('h4', { className: 'my-md no-print', textContent: 'Egenvurdering etter UDIRs vurderingskriterier' }),
      el(
        'ul',
        { className: 'udir-checklist no-print' },
        effective.checklist.map((c) => {
          if (c && typeof c === 'object' && c.criterion) {
            return el('li', null, el('strong', { textContent: `${c.criterion}: ` }), document.createTextNode(c.detail || ''));
          }
          return el('li', { textContent: String(c) });
        }),
      ),
      el(
        'details',
        { className: 'models-disclosure no-print mt-md' },
        el('summary', {
          textContent: effective.models.some((m) => Array.isArray(m.grammarHighlights) && m.grammarHighlights.length > 0)
            ? `Se ${effective.models.length} kommenterte mønstertekster (grunnleggende vs. utdypet med markert grammatikk)`
            : `Se ${effective.models.length} kommenterte mønstertekster (grunnleggende vs. utdypet)`,
        }),
        el(
          'div',
          { className: 'models-stack' },
          effective.models.map((m) =>
            el(
              'article',
              { className: 'card-white mb-0' },
              el('strong', { textContent: m.grade }),
              el('p', { lang: 'es', className: 'compass-spanish mt-xs', textContent: m.text }),
              Array.isArray(m.grammarHighlights) && m.grammarHighlights.length > 0
                ? el(
                    'div',
                    { className: 'grammar-highlights' },
                    m.grammarHighlights.map((gh) =>
                      el('span', { className: 'grammar-chip', textContent: `${gh.category}: ${gh.examples}` }),
                    ),
                  )
                : null,
              el('p', { className: 'status-note', textContent: m.comment }),
            ),
          ),
        ),
      ),
    );
    return writingCard;
  }

  function renderVgsTrack(trackId) {
    const track = DATA.tracks[trackId];
    const sets = track.sets;
    const activeId = selectedVgsSetByTrack[trackId] || sets[0].id;
    const activeSet = sets.find((s) => s.id === activeId) || sets[0];

    const container = el('div');

    const jumpLinks = [
      { id: 'section-lesing', label: 'Del 1A: Lesing' },
      { id: 'section-sprak', label: 'Del 1B: Språk' },
    ];
    if (activeSet.shortWritingTask) {
      jumpLinks.push({ id: 'section-kortskriving', label: 'Del 2A: Kortsvar' });
      jumpLinks.push({ id: 'section-skriving', label: 'Del 2B: Langsvar' });
    } else {
      jumpLinks.push({ id: 'section-skriving', label: 'Del 2: Skriving' });
    }
    if (activeSet.gradeCompass) jumpLinks.push({ id: 'section-kompass', label: 'Svarløft' });
    if (activeSet.listeningTask) jumpLinks.push({ id: 'section-lytting', label: 'Ekstra: Lytting' });
    if (activeSet.oralTask) jumpLinks.push({ id: 'section-muntlig', label: 'Muntlig' });

    const tenseCtaByTrack = {
      'vgs-1': {
        label: 'Åpne Hurtigtrener for gerundium og preteritum',
        categoryId: 'gerundio',
      },
      'vgs-2': {
        label: 'Åpne Hurtigtrener for preteritum og imperfektum',
        categoryId: 'kontrast',
      },
      'vgs-3': {
        label: 'Åpne Hurtigtrener for pluskvamperfektum og konjunktiv',
        categoryId: 'pluskvamperfektum-subjuntivo',
      },
    };
    const tenseCta = tenseCtaByTrack[trackId] || tenseCtaByTrack['vgs-2'];

    container.append(
      renderSectionJumpNav(jumpLinks),
      el(
        'section',
        { className: 'card no-print' },
        el('span', { className: 'badge', textContent: track.badge }),
        el('h2', { className: 'mt-xs', textContent: track.title }),
        el('p', {
          className: 'status-note mt-xs mb-0',
          textContent: `Velg et av de ${sets.length} eksamenssettene under og start rett på Del 1A.`,
        }),
        el(
          'div',
          { className: 'topic-selector-grid', role: 'group', 'aria-label': `Velg eksamenssett for ${track.label}` },
          sets.map((s) =>
            el(
              'button',
              {
                type: 'button',
                className: 'topic-card-btn',
                'aria-pressed': s.id === activeSet.id ? 'true' : 'false',
                onClick: () => {
                  stopExamAudio();
                  selectedVgsSetByTrack[trackId] = s.id;
                  examinerState = { questionIndex: 0, showHelp: false, showTip: false, showQuestionEs: false };
                  render();
                },
              },
              el('small', { textContent: s.themeBadge }),
              el('strong', { textContent: s.title }),
            ),
          ),
        ),
      ),
      el(
        'section',
        { className: 'rule-banner rule-banner-compact no-print' },
        el(
          'details',
          { className: 'rule-banner-details' },
          el(
            'summary',
            null,
            el('strong', { textContent: track.tensesRuleTitle }),
            el('span', { className: 'rule-banner-toggle', textContent: 'Vis grammatikk- og nivåmål' }),
          ),
          el('p', { className: 'rule-banner-body', textContent: track.tensesRuleBody }),
          track.subtitle ? el('p', { className: 'rule-banner-body', textContent: track.subtitle }) : null,
        ),
        el(
          'div',
          { className: 'vgs-tense-cta' },
          el('button', {
            type: 'button',
            className: 'btn-secondary',
            textContent: tenseCta.label,
            onClick: () => {
              selectedTenseCategoryId = tenseCta.categoryId;
              switchTrack('tider');
            },
          }),
        ),
      ),
    );

    container.append(
      renderQuizSection(`${trackId}:${activeSet.id}:read`, activeSet.readingTask, {
        sectionId: 'section-lesing',
        extraClass: 'no-print',
      }),
    );
    container.append(
      activeSet.languageTask?.clozeText
        ? renderClozeLanguageSection(`${trackId}:${activeSet.id}:lang`, activeSet.languageTask, {
            sectionId: 'section-sprak',
            extraClass: 'no-print',
          })
        : renderQuizSection(`${trackId}:${activeSet.id}:lang`, activeSet.languageTask, {
            sectionId: 'section-sprak',
            extraClass: 'no-print',
          }),
    );

    if (activeSet.shortWritingTask) {
      container.append(
        renderWritingTaskSection({
          trackId,
          track,
          activeSet,
          writingData: activeSet.shortWritingTask,
          sectionId: 'section-kortskriving',
          textareaId: 'vgsShortWritingTextarea',
          accentHintId: 'vgsShortWritingAccentHint',
          wordCounterId: 'vgsShortWordCounterBar',
          printMirrorId: 'vgsShortWritingPrintMirror',
          draftKeyBase: `${trackId}:${activeSet.id}:shortWriting`,
          rows: 6,
          partBadge: 'Kortsvarsoppgave (samhandling)',
          fieldLabelText: 'Din korte melding på spansk',
        }),
      );
    }

    container.append(
      renderWritingTaskSection({
        trackId,
        track,
        activeSet,
        writingData: activeSet.writingTask,
        sectionId: 'section-skriving',
        textareaId: 'vgsWritingTextarea',
        accentHintId: 'vgsWritingAccentHint',
        wordCounterId: 'vgsWordCounterBar',
        printMirrorId: 'vgsWritingPrintMirror',
        draftKeyBase: `${trackId}:${activeSet.id}:writing`,
        rows: 10,
        partBadge: activeSet.shortWritingTask ? 'Langsvarsoppgave' : '',
        fieldLabelText: 'Din tekst på spansk',
      }),
    );

    if (activeSet.gradeCompass) {
      container.append(
        renderGradeCompass(activeSet.gradeCompass, {
          title: `Svarløft (${track.label}): Slik løfter du svaret`,
          disclaimer:
            'Eksemplene viser tre språklige nivåer på samme oppgavespørsmål, fra kort og grunnleggende til utdypet og selvstendig. På eksamen gjør sensor alltid en helhetsvurdering av innhold, struktur, ordforråd og språklig presisjon.',
        }),
      );
    }

    if (activeSet.listeningTask) {
      container.append(
        renderQuizSection(`${trackId}:${activeSet.id}:listen`, activeSet.listeningTask, {
          sectionId: 'section-lytting',
          extraClass: 'no-print',
        }),
      );
    }

    if (activeSet.oralTask) {
      container.append(
        renderExaminerTrainer(
          activeSet.oralTask.questions,
          `Muntlig del: ${activeSet.oralTask.prompt}`,
          'section-muntlig',
        ),
      );
    }

    return container;
  }

  function renderTenseTrainerTrack() {
    const trainer = DATA.tenseTrainer;
    const category = trainer.categories.find((c) => c.id === selectedTenseCategoryId) || trainer.categories[0];

    const container = el('div');
    container.append(
      el(
        'section',
        { className: 'card no-print' },
        el('span', { className: 'badge', textContent: 'Tidsformer etter nivå' }),
        el('h2', { className: 'mt-xs', textContent: trainer.title }),
        el('p', { className: 'lead', textContent: trainer.subtitle }),
        el(
          'div',
          { className: 'topic-selector-grid', role: 'group', 'aria-label': 'Velg verbkategori' },
          trainer.categories.map((c) =>
            el(
              'button',
              {
                type: 'button',
                className: 'topic-card-btn',
                'aria-pressed': c.id === category.id ? 'true' : 'false',
                onClick: () => {
                  selectedTenseCategoryId = c.id;
                  render();
                },
              },
              el('small', { textContent: c.gradeBadge }),
              el('strong', { textContent: c.title }),
              el('span', { textContent: `${c.items.length} oppgaver` }),
            ),
          ),
        ),
      ),
    );

    const ruleCard = el(
      'section',
      { className: 'rule-banner' },
      el('strong', { textContent: `${category.title} (${category.gradeBadge})` }),
      el('p', { className: 'my-xs', textContent: category.summary }),
      el('p', { className: 'rule-subtext', textContent: category.rule }),
    );
    container.append(ruleCard);

    const listCard = el('section', { className: 'card' });
    listCard.append(el('h3', { textContent: `Øvingsoppgaver: ${category.title}` }));

    const shuffledItems = category.items.map((item, idx) => {
      const key = `${category.id}:${idx}`;
      return {
        item,
        idx,
        key,
        shuffled: getShuffledOptions(key, item.options, item.correctIndex),
      };
    });

    const scoreStrong = el('strong', { role: 'status', 'aria-live': 'polite' });
    const resetBtn = el('button', {
      type: 'button',
      className: 'btn-secondary',
      textContent: 'Nullstill svar i denne kategorien',
    });
    const scoreRow = el('div', { className: 'toolbar-row mb-0 hidden' }, scoreStrong, resetBtn);

    const itemRepainters = [];

    const updateCategoryScore = () => {
      let answered = 0;
      let correct = 0;
      for (const entry of shuffledItems) {
        const chosen = tenseAnswers[entry.key];
        if (typeof chosen === 'number') {
          answered += 1;
          if (chosen === entry.shuffled.correctIndex) correct += 1;
        }
      }
      if (answered > 0) {
        scoreRow.classList.remove('hidden');
        scoreStrong.textContent = `Resultat i ${category.title}: ${correct} av ${category.items.length} riktige (${answered} besvart).`;
      } else {
        scoreRow.classList.add('hidden');
        scoreStrong.textContent = '';
      }
    };

    resetBtn.addEventListener('click', () => {
      shuffledItems.forEach((entry) => delete tenseAnswers[entry.key]);
      itemRepainters.forEach((fn) => fn());
      updateCategoryScore();
    });

    shuffledItems.forEach(({ item, idx, key, shuffled }) => {
      const qBox = el('div', { className: 'quiz-question' });
      qBox.append(el('strong', { lang: 'es', textContent: `${idx + 1}. ${item.prompt}` }));

      const opts = el('div', { className: 'quiz-options' });
      const feedbackEl = el('div', { className: 'quiz-feedback hidden', role: 'status', 'aria-live': 'polite' });
      const optionButtons = [];

      const paintItem = () => {
        const chosen = tenseAnswers[key];
        const hasChosen = typeof chosen === 'number';
        optionButtons.forEach((btn, oIdx) => {
          btn.className = 'quiz-option-btn';
          if (hasChosen && chosen === oIdx) {
            btn.classList.add(oIdx === shuffled.correctIndex ? 'selected-correct' : 'selected-wrong');
          }
        });
        if (hasChosen) {
          const isRight = chosen === shuffled.correctIndex;
          feedbackEl.className = `quiz-feedback ${isRight ? 'ok' : 'wrong'}`;
          feedbackEl.textContent = `${isRight ? 'Riktig!' : `Ikke helt. Riktig form: ${shuffled.options[shuffled.correctIndex]}.`} ${item.explanation}`;
        } else {
          feedbackEl.className = 'quiz-feedback hidden';
          feedbackEl.textContent = '';
        }
      };

      itemRepainters.push(paintItem);

      shuffled.options.forEach((optText, oIdx) => {
        const btn = el('button', {
          type: 'button',
          className: 'quiz-option-btn',
          lang: 'es',
          textContent: optText,
          onClick: () => {
            tenseAnswers[key] = oIdx;
            paintItem();
            updateCategoryScore();
            btn.focus();
          },
        });
        optionButtons.push(btn);
        opts.append(btn);
      });

      paintItem();
      qBox.append(opts, feedbackEl);
      listCard.append(qBox);
    });

    updateCategoryScore();
    listCard.append(scoreRow);
    container.append(listCard);
    return container;
  }

  function renderTrackLoadingState(trackId) {
    const label = TRACK_LABELS[trackId] || 'eksamenssporet';
    if (trackLoadErrors.has(trackId)) {
      return el(
        'section',
        { className: 'card', role: 'alert' },
        el('h2', { className: 'mt-0', textContent: `Kunne ikke laste ${label}` }),
        el('p', {
          className: 'lead',
          textContent: 'Sjekk internettforbindelsen og prøv igjen. Kladdene dine i nettleseren er fortsatt trygt lagret.',
        }),
        el(
          'div',
          { className: 'toolbar-row mb-0' },
          el('button', {
            type: 'button',
            className: 'btn-primary',
            textContent: 'Prøv igjen',
            onClick: () => {
              ensureTrackLoaded(trackId, { forceRetry: true });
              render();
            },
          }),
        ),
      );
    }
    return el(
      'section',
      { className: 'card', role: 'status', 'aria-live': 'polite' },
      el('p', { className: 'mb-0', textContent: `Laster ${label}...` }),
    );
  }

  function render() {
    updateTrackTabs();
    updatePageHeaderForTrack(activeTrack);
    activeTextarea = null;
    audioPlayback.listeners.clear();
    if (!isTrackLoaded(activeTrack)) {
      root.replaceChildren(renderTrackLoadingState(activeTrack));
      if (!trackLoadErrors.has(activeTrack)) {
        ensureTrackLoaded(activeTrack);
      }
      return;
    }
    if (activeTrack === '10-trinn') {
      root.replaceChildren(renderTenTrinnTrack());
    } else if (activeTrack === 'vgs-1' || activeTrack === 'vgs-2' || activeTrack === 'vgs-3') {
      root.replaceChildren(renderVgsTrack(activeTrack));
    } else {
      root.replaceChildren(renderTenseTrainerTrack());
    }
    scrollToPendingInitialHash();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      window.PronunciationRecording?.clear?.();
    }
  });
  window.addEventListener('pagehide', () => {
    window.PronunciationRecording?.clear?.();
  });

  for (const tab of trackTabs) {
    tab.addEventListener('click', () => switchTrack(tab.dataset.track));
    tab.addEventListener('pointerenter', () => prefetchTrack(tab.dataset.track));
    tab.addEventListener('focus', () => prefetchTrack(tab.dataset.track));
  }

  render();
})();
