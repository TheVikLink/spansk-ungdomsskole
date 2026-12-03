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

  if (!qrLib || !wordsInput || !generateBtn || !outputBox) return;

  const SAMPLE_TITLE = 'Kapittel 4: Fritid og venner';
  const SAMPLE_WORDS = [
    'el tiempo libre - fritiden',
    'quedar con amigos - møte venner',
    'tocar la guitarra - spille gitar',
    'leer un libro - lese en bok',
    'descansar - slappe av',
    'el fin de semana - helgen',
  ].join('\n');

  function buildStudentUrl(title, words) {
    const token = qrLib.encodeChapterPayload({ title, words });
    const target = new URL('../index.html', window.location.href);
    target.hash = `kapittel=${token}`;
    return target.toString();
  }

  function renderQrSession() {
    const words = qrLib.parseGlossaryLines(wordsInput.value);
    if (words.length === 0) {
      outputBox.hidden = true;
      statusEl.textContent = 'Lim inn minst ett glosepar på formatet «spansk - norsk» (én linje per ord).';
      return;
    }

    const title = (titleInput?.value || '').trim() || 'Ukas kapittelgloser';
    const studentUrl = buildStudentUrl(title, words);
    linkInput.value = studentUrl;
    openLink.href = studentUrl;

    svgWrap.replaceChildren();
    const svg = qrLib.createQrSvgElement(studentUrl, `QR-kode for ${title}`);
    if (svg) {
      svgWrap.append(svg);
      statusEl.textContent = `Klar! ${words.length} gloser pakket i lenke og QR-kode. Null elevkonto og null datalagring på server.`;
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
