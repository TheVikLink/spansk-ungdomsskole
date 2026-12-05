import test from 'node:test';
import assert from 'node:assert/strict';
import { access, mkdtemp, readFile, rm } from 'node:fs/promises';
import { constants } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { buildVercelPublic } from '../scripts/build-vercel-public.mjs';
import { exportExamAudioBatches } from '../scripts/export-exam-audio-batches.mjs';

async function loadExamData() {
  const code = await readFile('eksamen/exam-data.js', 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  return sandbox.EXAM_WORKSHOP_DATA;
}

async function loadShuffleHelper() {
  const code = await readFile('eksamen/eksamen.js', 'utf8');
  const sandbox = {
    window: {},
    document: { getElementById: () => null, querySelectorAll: () => [] },
    URLSearchParams,
  };
  vm.runInNewContext(code, sandbox);
  return sandbox.window.EXAM_WORKSHOP_SHUFFLE;
}

async function loadExamAccentHelper() {
  const code = await readFile('eksamen/eksamen.js', 'utf8');
  const timers = new Map();
  let sequence = 0;
  const sandbox = {
    window: {},
    document: { getElementById: () => null, querySelectorAll: () => [] },
    URLSearchParams,
    Event,
    setTimeout(callback) {
      timers.set(++sequence, callback);
      return sequence;
    },
    clearTimeout(id) {
      timers.delete(id);
    },
  };
  vm.runInNewContext(code, sandbox);
  return { setupAccentInput: sandbox.window.EXAM_WORKSHOP_SETUP_ACCENT_INPUT, timers };
}

test('eksamen.js setupAccentInput supports long-press accents and inverted punctuation', async () => {
  const { setupAccentInput, timers } = await loadExamAccentHelper();
  assert.equal(typeof setupAccentInput, 'function');

  function makeField() {
    const listeners = new Map();
    let inputEvents = 0;
    const field = {
      value: '',
      dataset: {},
      selectionStart: 0,
      selectionEnd: 0,
      scrollLeft: 0,
      scrollWidth: 700,
      scrollTop: 0,
      scrollHeight: 400,
      tagName: 'TEXTAREA',
      disabled: false,
      readOnly: false,
      addEventListener(name, callback) {
        listeners.set(name, callback);
      },
      dispatchEvent(ev) {
        if (ev?.type === 'input') inputEvents += 1;
      },
      setRangeText(value, start, end, mode) {
        this.value = this.value.slice(0, start) + value + this.value.slice(end);
        if (mode === 'end') this.selectionStart = this.selectionEnd = start + value.length;
      },
    };
    setupAccentInput(field);
    return {
      field,
      getInputEvents: () => inputEvents,
      event(type, options = {}) {
        listeners.get(type)?.({ preventDefault() {}, stopImmediatePropagation() {}, ...options });
      },
      hold() {
        for (const [id, callback] of [...timers]) {
          timers.delete(id);
          callback();
        }
      },
    };
  }

  // Long press for vowels, n, Shift+? and Shift+! dispatches input events
  const f1 = makeField();
  for (const [key, code, shiftKey, expected] of [
    ['a', 'KeyA', false, 'á'],
    ['n', 'KeyN', false, 'ñ'],
    ['?', 'Minus', true, '¿'],
    ['!', 'Digit1', true, '¡'],
  ]) {
    f1.event('keydown', { key, code, shiftKey });
    f1.hold();
    assert.ok(f1.field.value.endsWith(expected), `expected ${expected}, got ${f1.field.value}`);
  }
  assert.equal(f1.field.value, 'áñ¿¡');
  assert.equal(f1.getInputEvents(), 8);

  // Quick press stays plain and held Shift+letter produces uppercase accented letter
  const f2 = makeField();
  f2.event('keydown', { key: 'e', code: 'KeyE' });
  f2.event('keyup', { key: 'e', code: 'KeyE' });
  f2.hold();
  f2.event('keydown', { key: '?', code: 'Minus', shiftKey: true });
  f2.event('keyup', { key: 'Shift', code: 'ShiftLeft' });
  f2.event('keyup', { key: '+', code: 'Minus' });
  f2.hold();
  f2.event('keydown', { key: 'E', code: 'KeyE', shiftKey: true });
  f2.hold();
  assert.equal(f2.field.value, 'e?É');

  // Blur cancels pending conversion, and modifiers / readOnly are untouched
  const f3 = makeField();
  f3.event('keydown', { key: 'a', code: 'KeyA' });
  f3.event('blur');
  f3.hold();
  for (const modifier of ['ctrlKey', 'metaKey', 'altKey', 'isComposing']) {
    f3.event('keydown', { key: 'e', code: 'KeyE', [modifier]: true });
  }
  f3.field.readOnly = true;
  f3.event('keydown', { key: 'i', code: 'KeyI' });
  assert.equal(f3.field.value, 'a');
});

function countWords(text) {
  return String(text || '').trim().split(/\s+/).filter(Boolean).length;
}

test('exam-data.js defines complete tracks, audio metadata, listening tasks and full-length models', async () => {
  const data = await loadExamData();
  assert.ok(data && typeof data === 'object');

  const tenTasks = data.tracks['10-trinn']?.tasks;
  assert.equal(tenTasks.length, 6, 'expected 6 oral exam tasks for 10. trinn');
  for (const task of tenTasks) {
    assert.ok(task.bulletPoints.length >= 3);
    assert.ok(task.phraseBank.length >= 2);
    assert.ok(task.checklist.length >= 3);
    assert.ok(task.examinerQuestions.length >= 4);
    assert.equal(task.gradeCompass.levels.length, 3, `expected 3 grade levels for ${task.id}`);
    for (const q of task.examinerQuestions) {
      assert.match(q.expectedAudioPath, /^audio\/eksamen\/10-trinn\/[a-z0-9-]+-q\d+\.mp3$/);
      if (q.audioSrc !== null) {
        const diskPath = q.audioSrc.replace(/^\.\.\//, '');
        await access(diskPath, constants.R_OK);
      }
    }
  }

  // Ensure 10. trinn track never introduces indefinido or imperfektum
  const tenSerialized = JSON.stringify(data.tracks['10-trinn']).toLowerCase();
  assert.equal(tenSerialized.includes('indefinido'), false, '10. trinn track must not mention indefinido');
  assert.equal(tenSerialized.includes('imperfektum'), false, '10. trinn track must not mention imperfektum');
  assert.equal(tenSerialized.includes('imperfecto'), false, '10. trinn track must not mention imperfecto');

  // Ensure 10. trinn Svarløft never uses gerundium, accidental subjuntivo, or numeric grade labels
  for (const task of tenTasks) {
    assert.deepEqual(
      Array.from(task.gradeCompass.levels, (l) => l.grade),
      ['Grunnleggende', 'Sammenhengende', 'Utdypet og selvstendig'],
      `expected non-numeric Svarløft levels for ${task.id}`,
    );
    const compassText = JSON.stringify(task.gradeCompass).toLowerCase();
    assert.equal(compassText.includes('gerundium'), false, `10. trinn gradeCompass for ${task.id} must not mention gerundium`);
    assert.equal(
      /\b(?:jugando|tocando|preparando|pensando|haciendo|estudiando|practicando)\b/i.test(compassText),
      false,
      `10. trinn gradeCompass for ${task.id} must not use gerund forms`,
    );
    assert.equal(
      /\b(?:sean|cene)\b/i.test(compassText),
      false,
      `10. trinn gradeCompass for ${task.id} must not use subjuntivo`,
    );
  }
  const laererHtml = await readFile('laerer/index.html', 'utf8');
  const compassSectionMatch = laererHtml.match(/<section class="compass-proof"[\s\S]*?<\/section>/i);
  assert.ok(compassSectionMatch, 'expected compass-proof section in laerer/index.html');
  const compassSectionText = compassSectionMatch[0].toLowerCase();
  assert.equal(compassSectionText.includes('gerundium'), false, 'laerer/index.html compass-proof must not mention gerundium');
  assert.equal(compassSectionText.includes('jugando'), false, 'laerer/index.html compass-proof must not contain jugando');
  assert.equal(compassSectionText.includes('tocando'), false, 'laerer/index.html compass-proof must not contain tocando');

  for (const file of ['eksamen/exam-data.js', 'eksamen/eksamen.js', 'eksamen/index.html', 'laerer/index.html']) {
    const content = await readFile(file, 'utf8');
    assert.equal(/karakterkompass/i.test(content), false, `${file} must not contain Karakterkompass`);
    assert.equal(/\bkarakter\s+[1-6]/i.test(content), false, `${file} must not contain numeric grade labels`);
    assert.equal(content.includes('3 vs. 4'), false, `${file} must not contain "3 vs. 4"`);
    assert.equal(content.includes('3 til 6'), false, `${file} must not contain "3 til 6"`);
  }

  let listeningTasksCount = 0;
  for (const vgsId of ['vgs-1', 'vgs-2']) {
    const sets = data.tracks[vgsId]?.sets;
    assert.equal(sets.length, 3, `expected 3 exam sets for ${vgsId}`);
    for (const set of sets) {
      if (set.listeningTask) {
        listeningTasksCount += 1;
        assert.match(set.listeningTask.variantLabel, /\(es-(?:ES|MX|CO)\)/);
        assert.ok(set.listeningTask.questions.length >= 4);
        assert.match(set.listeningTask.expectedAudioPath, /^audio\/eksamen\/vgs\/[a-z0-9-]+\.mp3$/);
        if (set.listeningTask.audioSrc !== null) {
          const diskPath = set.listeningTask.audioSrc.replace(/^\.\.\//, '');
          await access(diskPath, constants.R_OK);
        }
      }
      assert.equal(set.readingTask.questions.length, 5);
      assert.ok(set.languageTask.questions.length >= 5);
      assert.ok(set.writingTask.targetMin < set.writingTask.targetMax);
      assert.ok(set.writingTask.models.length >= 2);
      const topModel = set.writingTask.models[set.writingTask.models.length - 1];
      const minExpectedWords = vgsId === 'vgs-1' ? 120 : 220;
      assert.ok(
        countWords(topModel.text) >= minExpectedWords,
        `expected ${vgsId}:${set.id} top model >= ${minExpectedWords} words, got ${countWords(topModel.text)}`,
      );
      assert.ok(set.oralTask.questions.length >= 2);
    }
  }
  assert.equal(listeningTasksCount, 4, 'expected 4 VGS Del 1A listening tasks across VGS I and VGS II');

  const cats = data.tenseTrainer?.categories;
  assert.equal(cats.length, 4);
  for (const cat of cats) {
    assert.ok(cat.items.length >= 6, `expected >= 6 items for tense category ${cat.id}`);
  }
});

test('getShuffledOptions distributes correct answers across multiple button slots', async () => {
  const data = await loadExamData();
  const shuffle = await loadShuffleHelper();
  assert.equal(typeof shuffle, 'function');

  const positions = new Set();
  for (const vgsId of ['vgs-1', 'vgs-2']) {
    for (const set of data.tracks[vgsId].sets) {
      set.languageTask.questions.forEach((q, idx) => {
        const res = shuffle(`${vgsId}:${set.id}:lang:${idx}`, q.options, q.correctIndex);
        positions.add(res.correctIndex);
        assert.equal(res.options[res.correctIndex], q.options[q.correctIndex]);
      });
    }
  }
  for (const cat of data.tenseTrainer.categories) {
    cat.items.forEach((item, idx) => {
      const res = shuffle(`${cat.id}:${idx}`, item.options, item.correctIndex);
      positions.add(res.correctIndex);
      assert.equal(res.options[res.correctIndex], item.options[item.correctIndex]);
    });
  }
  assert.ok(positions.size >= 3, `expected shuffled answers across at least 3 positions, got ${[...positions].join(',')}`);
});

test('exportExamAudioBatches outputs 26 10.-trinn questions and 4 VGS listening scripts', async () => {
  const tempOut = await mkdtemp(path.join(os.tmpdir(), 'spansk123-exam-audio-'));
  try {
    const res = exportExamAudioBatches({ outDir: tempOut });
    assert.equal(res.tenTrinnCount, 26);
    assert.equal(res.vgsCount, 4);
    const batch1Text = await readFile(res.batch1Path, 'utf8');
    assert.equal(batch1Text.includes('? ¿Por qué?'), false, 'multi-sentence ¿Por qué? prompts must be bound in TTS export');
    for (const vgsItem of res.vgsFiles) {
      await access(vgsItem.batchFile, constants.R_OK);
    }
  } finally {
    await rm(tempOut, { recursive: true, force: true });
  }
});

test('new exam, teacher, undervisning and sales files forbid middle dot U+00B7, speechSynthesis and eks. mva.', async () => {
  const filesToCheck = [
    'eksamen/exam-data.js',
    'eksamen/eksamen.css',
    'eksamen/index.html',
    'eksamen/eksamen.js',
    'laerer/laerer.css',
    'laerer/index.html',
    'laerer/qr-svg.js',
    'laerer/chapter-qr.js',
    'undervisning/index.html',
    'undervisning/pakke.js',
    'docs/salg/laerer-forst-kampanje-2026-12.md',
  ];

  for (const file of filesToCheck) {
    const content = await readFile(file, 'utf8');
    assert.equal(content.includes('\u00b7'), false, `middle dot U+00B7 forbidden in ${file}`);
    assert.equal(content.includes('speechSynthesis'), false, `browser TTS speechSynthesis forbidden in ${file}`);
    assert.equal(content.includes('eks. mva.'), false, `eks. mva. forbidden in ${file}`);
    assert.equal(content.includes('inntil 6 klasser'), false, `inntil 6 klasser forbidden in ${file}`);
  }
});

test('buildVercelPublic stages eksamen and laerer static directories including QR scripts', async () => {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), 'spansk123-public-'));
  const targetDir = path.join(path.resolve('.'), '.tmp-vercel-check-' + path.basename(tempDir));
  try {
    await buildVercelPublic({ outputDir: targetDir });
    for (const expectedFile of [
      'eksamen/index.html',
      'eksamen/eksamen.js',
      'eksamen/eksamen.css',
      'eksamen/exam-data.js',
      'laerer/index.html',
      'laerer/laerer.css',
      'laerer/qr-svg.js',
      'laerer/chapter-qr.js',
    ]) {
      await access(path.join(targetDir, expectedFile), constants.R_OK);
    }
  } finally {
    await rm(targetDir, { recursive: true, force: true });
    await rm(tempDir, { recursive: true, force: true });
  }
});
