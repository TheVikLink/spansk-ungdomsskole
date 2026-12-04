(function () {
  'use strict';

  const qrLib = window.SpanskQrSvg;
  const titleInput = document.getElementById('chapterQrTitle');
  const wordsInput = document.getElementById('chapterQrWords');
  const generateBtn = document.getElementById('chapterQrGenerateBtn');
  const sampleBtn = document.getElementById('chapterQrSampleBtn');
  const outputBox = document.getElementById('chapterQrOutput');
  const linkInput = document.getElementById('chapterQrLinkInput');
  const copyBtn = document.getElementById('chapterQrCopyBtn');
  const openLink = document.getElementById('chapterQrOpenLink');
  const svgWrap = document.getElementById('chapterQrSvgWrap');
  const statusEl = document.getElementById('chapterQrStatus');
  const levelSelect = document.getElementById('chapterQrLevel');
  const grammarSelect = document.getElementById('chapterQrGrammar');
  const verbTenseSelect = document.getElementById('chapterQrVerbTense');
  const listeningSelect = document.getElementById('chapterQrListening');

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
        if ((!e.shiftKey || key === '?' || key === '!') && insertedChar === plainCharacter && !inputElement.disabled && !inputElement.readOnly) {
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

  if (!qrLib || !wordsInput || !generateBtn || !outputBox) return;
  setupAccentInput(wordsInput);

  const SAMPLE_TITLE = 'Kapittel 4: Fritid og venner';
  const SAMPLE_WORDS = [
    'el tiempo libre - fritiden',
    'quedar con amigos - møte venner',
    'tocar la guitarra - spille gitar',
    'leer un libro - lese en bok',
    'descansar - slappe av',
    'el fin de semana - helgen',
  ].join('\n');

  function getSelectedFocus() {
    const focus = {
      level: levelSelect?.value || '',
      grammarTopicId: grammarSelect?.value || '',
      verbTense: verbTenseSelect?.value || '',
      listeningStoryId: listeningSelect?.value || '',
    };
    const hasAny = Object.values(focus).some(Boolean);
    return hasAny ? focus : null;
  }

  function buildStudentUrl(title, words, focus) {
    const token = qrLib.encodeChapterPayload({ title, words, focus });
    const target = new URL('../index.html', window.location.href);
    target.hash = `kapittel=${token}`;
    return target.toString();
  }

  function renderQrSession() {
    const words = qrLib.parseGlossaryLines(wordsInput.value);
    const focus = getSelectedFocus();
    if (words.length === 0 && !focus) {
      outputBox.hidden = true;
      statusEl.textContent = 'Lim inn minst ett glosepar på formatet «spansk - norsk», eller velg et fokus under «Valgfritt fokus».';
      return;
    }

    const defaultTitle = words.length === 0 ? 'Ukas fokus fra læreren' : 'Ukas kapittelgloser';
    const title = (titleInput?.value || '').trim() || defaultTitle;
    const studentUrl = buildStudentUrl(title, words, focus);
    linkInput.value = studentUrl;
    openLink.href = studentUrl;

    svgWrap.replaceChildren();
    const svg = qrLib.createQrSvgElement(studentUrl, `QR-kode for ${title}`);
    if (svg) {
      svgWrap.append(svg);
      if (words.length === 0) {
        statusEl.textContent = 'Klar! Lærerfokus pakket i lenke og QR-kode. Null elevkonto og null datalagring på server.';
      } else if (focus) {
        statusEl.textContent = `Klar! ${words.length} gloser og valgt lærerfokus pakket i lenke og QR-kode. Null elevkonto og null datalagring på server.`;
      } else {
        statusEl.textContent = `Klar! ${words.length} gloser pakket i lenke og QR-kode. Null elevkonto og null datalagring på server.`;
      }
    } else {
      const note = document.createElement('p');
      note.className = 'qr-note';
      note.textContent =
        `Lenken fungerer for alle ${words.length} glosene, men ble litt for lang for en skannbar QR-kode. Del lenken direkte eller kort listen til ca. 6–8 glosepar for QR.`;
      svgWrap.append(note);
      statusEl.textContent = `Lenke klar for ${words.length} gloser (for lang for QR, del lenken direkte).`;
    }

    outputBox.hidden = false;
  }

  generateBtn.addEventListener('click', renderQrSession);

  if (sampleBtn) {
    sampleBtn.addEventListener('click', () => {
      if (titleInput) titleInput.value = SAMPLE_TITLE;
      wordsInput.value = SAMPLE_WORDS;
      renderQrSession();
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!linkInput.value) return;
      try {
        await navigator.clipboard.writeText(linkInput.value);
        statusEl.textContent = 'Elevlenken er kopiert til utklippstavlen.';
      } catch {
        linkInput.select();
        statusEl.textContent = 'Marker lenken over og trykk Ctrl+C eller Cmd+C for å kopiere.';
      }
    });
  }
})();
