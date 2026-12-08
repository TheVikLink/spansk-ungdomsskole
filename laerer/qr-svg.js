(function (root) {
  'use strict';

  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (() => {
    let value = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = value;
      GF_LOG[value] = i;
      value <<= 1;
      if (value & 0x100) value ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeEcc(data, eccLen) {
    const gen = rsGeneratorPoly(eccLen);
    const res = new Uint8Array(eccLen);
    for (const byte of data) {
      const factor = byte ^ res[0];
      res.copyWithin(0, 1);
      res[eccLen - 1] = 0;
      for (let j = 0; j < eccLen; j++) {
        res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return res;
  }

  // Version 1-12 ECC Level L specs: [totalDataBytes, [[count, dataPerBlock, eccPerBlock], ...]]
  const QR_SPECS_L = [
    null,
    [19, [[1, 19, 7]]],
    [34, [[1, 34, 10]]],
    [55, [[1, 55, 15]]],
    [80, [[1, 80, 20]]],
    [108, [[1, 108, 26]]],
    [136, [[2, 68, 18]]],
    [156, [[2, 78, 20]]],
    [194, [[2, 97, 24]]],
    [232, [[2, 116, 30]]],
    [274, [[2, 68, 18], [2, 69, 18]]],
    [324, [[4, 81, 20]]],
    [370, [[2, 92, 24], [2, 93, 24]]],
  ];

  const QR_ALIGN_COORDS = [
    [],
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
  ];

  function computeBch(value, poly, dataBits, totalBits) {
    let rem = value << (totalBits - dataBits);
    const polyShift = totalBits - dataBits;
    for (let bit = totalBits - 1; bit >= polyShift; bit--) {
      if ((rem >> bit) & 1) {
        rem ^= poly << (bit - polyShift);
      }
    }
    return (value << polyShift) | rem;
  }

  const MAX_QR_BYTES = 367;

  function resolveQrVersionForByteLength(byteLength) {
    for (let v = 1; v < QR_SPECS_L.length; v++) {
      const countBits = v <= 9 ? 8 : 16;
      const totalBits = QR_SPECS_L[v][0] * 8;
      if (4 + countBits + byteLength * 8 <= totalBits) {
        return v;
      }
    }
    return -1;
  }

  function getQrInfo(text) {
    const bytes = new TextEncoder().encode(String(text || '')).length;
    const version = resolveQrVersionForByteLength(bytes);
    return {
      bytes,
      maxBytes: MAX_QR_BYTES,
      version: version > 0 ? version : null,
      modules: version > 0 ? version * 4 + 17 : null,
    };
  }

  function encodeQrCodewords(bytes) {
    const version = resolveQrVersionForByteLength(bytes.length);
    if (version < 0) return null;

    const [totalDataBytes, blockGroups] = QR_SPECS_L[version];
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (const byte of bytes) pushBits(byte, 8);

    const maxBits = totalDataBytes * 8;
    const terminatorLen = Math.min(4, maxBits - bits.length);
    pushBits(0, terminatorLen);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataBytes.push(b);
    }
    const padBytes = [0xec, 0x11];
    for (let p = 0; dataBytes.length < totalDataBytes; p++) {
      dataBytes.push(padBytes[p % 2]);
    }

    const blocks = [];
    let offset = 0;
    for (const [count, dataLen, eccLen] of blockGroups) {
      for (let i = 0; i < count; i++) {
        const slice = dataBytes.slice(offset, offset + dataLen);
        offset += dataLen;
        blocks.push({ data: slice, ecc: rsComputeEcc(slice, eccLen) });
      }
    }

    const interleaved = [];
    const maxDataLen = Math.max(...blocks.map((b) => b.data.length));
    for (let i = 0; i < maxDataLen; i++) {
      for (const b of blocks) if (i < b.data.length) interleaved.push(b.data[i]);
    }
    const eccLen = blocks[0].ecc.length;
    for (let i = 0; i < eccLen; i++) {
      for (const b of blocks) interleaved.push(b.ecc[i]);
    }
    return { version, codewords: interleaved };
  }

  function buildQrMatrix(text) {
    const bytes = new TextEncoder().encode(text);
    const encoded = encodeQrCodewords(bytes);
    if (!encoded) return null;

    const { version, codewords } = encoded;
    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunction = Array.from({ length: size }, () => new Uint8Array(size));

    const setFn = (r, c, dark) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      modules[r][c] = dark ? 1 : 0;
      isFunction[r][c] = 1;
    };

    const placeFinder = (row, col) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = row + dr;
          const c = col + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inOuter = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          const isDark = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 && (inOuter || inInner);
          setFn(r, c, isDark);
        }
      }
    };

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    const coords = QR_ALIGN_COORDS[version];
    for (const rCenter of coords) {
      for (const cCenter of coords) {
        if ((rCenter <= 8 && cCenter <= 8)
          || (rCenter <= 8 && cCenter >= size - 9)
          || (rCenter >= size - 9 && cCenter <= 8)) {
          continue;
        }
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const isDark = Math.max(Math.abs(dr), Math.abs(dc)) === 2 || (dr === 0 && dc === 0);
            setFn(rCenter + dr, cCenter + dc, isDark);
          }
        }
      }
    }

    for (let i = 8; i < size - 8; i++) {
      setFn(6, i, i % 2 === 0);
      setFn(i, 6, i % 2 === 0);
    }
    setFn(size - 8, 8, true);

    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        isFunction[8][i] = 1;
        isFunction[i][8] = 1;
      }
    }
    for (let i = 0; i < 8; i++) {
      isFunction[8][size - 1 - i] = 1;
      if (i < 7) isFunction[size - 1 - i][8] = 1;
    }

    if (version >= 7) {
      const versionBits = computeBch(version, 0x1f25, 6, 18);
      for (let i = 0; i < 18; i++) {
        const bit = (versionBits >> i) & 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFn(a, b, bit);
        setFn(b, a, bit);
      }
    }

    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let upward = true;
    for (let rightCol = size - 1; rightCol >= 1; rightCol -= 2) {
      if (rightCol === 6) rightCol = 5;
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = rightCol - dx;
          if (isFunction[r][c]) continue;
          let dark = 0;
          if (bitIdx < totalBits) {
            dark = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          modules[r][c] = dark;
        }
      }
      upward = !upward;
    }

    const masks = [
      (r, c) => (r + c) % 2 === 0,
      (r) => r % 2 === 0,
      (_r, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => ((r >> 1) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
    ];

    const writeFormat = (grid, maskId) => {
      const formatInfo = computeBch((0b01 << 3) | maskId, 0x537, 5, 15) ^ 0x5412;
      for (let i = 0; i < 15; i++) {
        const bit = (formatInfo >> i) & 1;
        if (i < 6) grid[i][8] = bit;
        else if (i < 8) grid[i + 1][8] = bit;
        else grid[size - 15 + i][8] = bit;

        if (i < 8) grid[8][size - 1 - i] = bit;
        else if (i < 9) grid[8][15 - i] = bit;
        else grid[8][14 - i] = bit;
      }
    };

    const scoreGrid = (grid) => {
      let penalty = 0;
      for (let r = 0; r < size; r++) {
        let runLen = 1;
        let colRunLen = 1;
        for (let c = 1; c < size; c++) {
          if (grid[r][c] === grid[r][c - 1]) runLen++;
          else {
            if (runLen >= 5) penalty += 3 + (runLen - 5);
            runLen = 1;
          }
          if (grid[c][r] === grid[c - 1][r]) colRunLen++;
          else {
            if (colRunLen >= 5) penalty += 3 + (colRunLen - 5);
            colRunLen = 1;
          }
        }
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        if (colRunLen >= 5) penalty += 3 + (colRunLen - 5);
      }
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const sum = grid[r][c] + grid[r][c + 1] + grid[r + 1][c] + grid[r + 1][c + 1];
          if (sum === 0 || sum === 4) penalty += 3;
        }
      }
      const matchFinderSeq = (arr, idx) => (
        (arr[idx] && !arr[idx + 1] && arr[idx + 2] && arr[idx + 3] && arr[idx + 4] && !arr[idx + 5] && arr[idx + 6])
        && ((idx >= 4 && !arr[idx - 1] && !arr[idx - 2] && !arr[idx - 3] && !arr[idx - 4])
          || (idx + 10 < size && !arr[idx + 7] && !arr[idx + 8] && !arr[idx + 9] && !arr[idx + 10]))
      );
      for (let i = 0; i < size; i++) {
        const row = grid[i];
        const col = grid.map((r) => r[i]);
        for (let k = 0; k <= size - 7; k++) {
          if (matchFinderSeq(row, k)) penalty += 40;
          if (matchFinderSeq(col, k)) penalty += 40;
        }
      }
      let darkCount = 0;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) darkCount += grid[r][c];
      }
      const percent = (darkCount * 100) / (size * size);
      penalty += Math.floor(Math.abs(percent - 50) / 5) * 10;
      return penalty;
    };

    let bestGrid = null;
    let bestScore = Infinity;
    for (let maskId = 0; maskId < 8; maskId++) {
      const candidate = modules.map((row, r) => row.map((cell, c) => (
        isFunction[r][c] ? cell : (cell ^ (masks[maskId](r, c) ? 1 : 0))
      )));
      writeFormat(candidate, maskId);
      const s = scoreGrid(candidate);
      if (s < bestScore) {
        bestScore = s;
        bestGrid = candidate;
      }
    }
    return bestGrid;
  }

  function createQrSvgElement(text, ariaLabel = 'QR-kode til gloseøkt') {
    if (typeof document === 'undefined') return null;
    const matrix = buildQrMatrix(text);
    if (!matrix) return null;
    const size = matrix.length;
    const quiet = 4;
    const total = size + quiet * 2;
    const svgNs = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNs, 'svg');
    svg.setAttribute('viewBox', `0 0 ${total} ${total}`);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', ariaLabel);
    svg.setAttribute('shape-rendering', 'crispEdges');

    const bg = document.createElementNS(svgNs, 'rect');
    bg.setAttribute('width', String(total));
    bg.setAttribute('height', String(total));
    bg.setAttribute('fill', '#ffffff');
    svg.append(bg);

    let d = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c]) {
          d += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }
    const pathEl = document.createElementNS(svgNs, 'path');
    pathEl.setAttribute('d', d);
    pathEl.setAttribute('fill', '#000000');
    svg.append(pathEl);
    return svg;
  }

  const COMPACT_LEVEL_TO_CODE = {
    ungdomsskole: 'u',
    vgs1: '1',
    vgs2: '2',
    vgs3: '3',
  };

  const CODE_TO_LEVEL = {
    u: 'ungdomsskole',
    ungdomsskole: 'ungdomsskole',
    '1': 'vgs1',
    vgs1: 'vgs1',
    '2': 'vgs2',
    vgs2: 'vgs2',
    '3': 'vgs3',
    vgs3: 'vgs3',
  };

  function normalizeFocus(focus) {
    if (!focus || typeof focus !== 'object') return null;
    const rawLevel = String(focus.level || '').trim().toLowerCase();
    const level = CODE_TO_LEVEL[rawLevel] || null;
    const rawGrammar = String(focus.grammarTopicId || '').trim();
    const grammarTopicId = /^[a-zA-Z0-9_-]{1,40}$/.test(rawGrammar) ? rawGrammar : null;
    const rawVerb = String(focus.verbTense || '').trim();
    const verbTense = /^[a-zA-Z0-9_-]{1,30}$/.test(rawVerb) ? rawVerb : null;
    const rawStory = String(focus.listeningStoryId || '').trim();
    const listeningStoryId = /^[a-z0-9-]{1,40}$/.test(rawStory) ? rawStory : null;
    if (!level && !grammarTopicId && !verbTense && !listeningStoryId) return null;
    return { level, grammarTopicId, verbTense, listeningStoryId };
  }

  function encodeChapterPayload({ title, words, focus }) {
    const cleanWords = (Array.isArray(words) ? words : [])
      .map((pair) => ({
        es: String(pair?.es || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, 80),
        no: String(pair?.no || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, 80),
      }))
      .filter((pair) => pair.es && pair.no)
      .slice(0, 40);

    const normalizedFocus = normalizeFocus(focus);
    const defaultTitle = normalizedFocus && cleanWords.length === 0 ? 'Ukas fokus fra læreren' : 'Kapittelgloser';
    const cleanTitle = String(title || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, 60) || defaultTitle;

    let compactLines;
    if (normalizedFocus) {
      const headerFields = ['@v2'];
      if (normalizedFocus.level) headerFields.push(`l=${COMPACT_LEVEL_TO_CODE[normalizedFocus.level] || normalizedFocus.level}`);
      if (normalizedFocus.grammarTopicId) headerFields.push(`g=${normalizedFocus.grammarTopicId}`);
      if (normalizedFocus.verbTense) headerFields.push(`v=${normalizedFocus.verbTense}`);
      if (normalizedFocus.listeningStoryId) headerFields.push(`s=${normalizedFocus.listeningStoryId}`);
      compactLines = [
        headerFields.join('\t'),
        cleanTitle,
        ...cleanWords.map((w) => `${w.es}\t${w.no}`),
      ].join('\n');
    } else {
      compactLines = [
        cleanTitle,
        ...cleanWords.map((w) => `${w.es}\t${w.no}`),
      ].join('\n');
    }

    const bytes = new TextEncoder().encode(compactLines);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeChapterPayload(hashToken) {
    const raw = String(hashToken || '').trim();
    if (!raw || raw.length > 4000) return null;
    try {
      const padded = raw.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((raw.length + 3) % 4);
      const bin = atob(padded);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
      const text = new TextDecoder().decode(bytes);
      const lines = text.split('\n');
      const isV2 = lines[0]?.startsWith('@v2');
      let focus = null;
      let titleLineIdx = 0;
      let wordsStartIdx = 1;

      if (isV2) {
        const headerParts = lines[0].split('\t').slice(1);
        const parsedFocus = {};
        for (const part of headerParts) {
          const eqIdx = part.indexOf('=');
          if (eqIdx <= 0) continue;
          const key = part.slice(0, eqIdx);
          const val = part.slice(eqIdx + 1);
          if (key === 'l') parsedFocus.level = val;
          else if (key === 'g') parsedFocus.grammarTopicId = val;
          else if (key === 'v') parsedFocus.verbTense = val;
          else if (key === 's') parsedFocus.listeningStoryId = val;
        }
        focus = normalizeFocus(parsedFocus);
        titleLineIdx = 1;
        wordsStartIdx = 2;
      }

      const defaultTitle = focus ? 'Ukas fokus fra læreren' : 'Kapittelgloser';
      const title = (lines[titleLineIdx] || '').trim().slice(0, 60) || defaultTitle;
      const words = [];
      for (let i = wordsStartIdx; i < lines.length && words.length < 40; i += 1) {
        const parts = lines[i].split('\t');
        if (parts.length !== 2) continue;
        const es = parts[0].trim().slice(0, 80);
        const no = parts[1].trim().slice(0, 80);
        if (es && no) words.push({ es, no });
      }
      if (isV2) {
        return words.length > 0 || focus !== null ? { version: 2, title, words, focus } : null;
      }
      return words.length > 0 ? { version: 1, title, words, focus: null } : null;
    } catch {
      return null;
    }
  }

  function parseGlossaryLines(rawText) {
    const lines = String(rawText || '').split(/\r?\n/);
    const words = [];
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const parts = trimmed.split(/\s*(?:;|->|–|—|\t|\s-\s|=)\s*/);
      if (parts.length < 2) continue;
      const es = parts[0].trim();
      const no = parts.slice(1).join(' - ').trim();
      if (es && no) words.push({ es, no });
    }
    return words;
  }

  root.SpanskQrSvg = {
    MAX_QR_BYTES,
    getQrInfo,
    createQrSvgElement,
    encodeChapterPayload,
    decodeChapterPayload,
    parseGlossaryLines,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
