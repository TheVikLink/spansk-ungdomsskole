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

  // Ensure 10. trinn conversationStrategies covers LK20 oral repair strategies without advanced tenses
  const strategies = data.tracks['10-trinn']?.conversationStrategies;
  assert.ok(strategies && typeof strategies === 'object', 'expected conversationStrategies on 10-trinn');
  assert.ok(Array.isArray(strategies.categories) && strategies.categories.length >= 4, 'expected >= 4 strategy categories');
  const totalStrategyPhrases = strategies.categories.reduce((sum, cat) => {
    assert.ok(cat.id && cat.title && cat.when, 'strategy category must define id, title and when');
    assert.ok(Array.isArray(cat.phrases) && cat.phrases.length >= 4, `expected >= 4 phrases in ${cat.id}`);
    for (const p of cat.phrases) {
      assert.ok(p.es && p.no, `expected es and no text for phrase in ${cat.id}`);
    }
    return sum + cat.phrases.length;
  }, 0);
  assert.ok(totalStrategyPhrases >= 16, `expected >= 16 strategy phrases, got ${totalStrategyPhrases}`);
  assert.ok(Array.isArray(strategies.scenarios) && strategies.scenarios.length >= 6, 'expected >= 6 strategy scenarios');
  for (const sc of strategies.scenarios) {
    assert.ok(sc.situation && sc.strategyTag && sc.explanation, 'strategy scenario must define situation, strategyTag and explanation');
    assert.ok(Array.isArray(sc.options) && sc.options.length >= 3, 'strategy scenario must define >= 3 options');
    assert.ok(sc.correctIndex >= 0 && sc.correctIndex < sc.options.length, 'strategy scenario correctIndex must be in bounds');
  }
  const strategiesSerialized = JSON.stringify(strategies).toLowerCase();
  assert.equal(strategiesSerialized.includes('gerundium'), false, '10. trinn conversationStrategies must not mention gerundium');
  assert.equal(strategiesSerialized.includes('subjuntivo'), false, '10. trinn conversationStrategies must not mention subjuntivo');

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
  assert.equal(laererHtml.includes('compass-proof'), false, 'laerer/index.html should stay decoupled from Eksamensverkstedet');
  assert.equal(/Skolepakke med Feide/i.test(laererHtml), false, 'laerer/index.html should not promote Feide/DBA package');

  for (const file of ['eksamen/exam-data.js', 'eksamen/eksamen.js', 'eksamen/index.html', 'laerer/index.html']) {
    const content = await readFile(file, 'utf8');
    assert.equal(/karakterkompass/i.test(content), false, `${file} must not contain Karakterkompass`);
    assert.equal(/\bkarakter\s+[1-6]/i.test(content), false, `${file} must not contain numeric grade labels`);
    assert.equal(content.includes('3 vs. 4'), false, `${file} must not contain "3 vs. 4"`);
    assert.equal(content.includes('3 til 6'), false, `${file} must not contain "3 til 6"`);
  }

  let listeningTasksCount = 0;
  let vgs1ListeningCount = 0;
  let vgs2ListeningCount = 0;
  let vgs3ListeningCount = 0;

  const expectedSetCounts = { 'vgs-1': 6, 'vgs-2': 6, 'vgs-3': 5 };

  for (const vgsId of ['vgs-1', 'vgs-2', 'vgs-3']) {
    const sets = data.tracks[vgsId]?.sets;
    assert.equal(sets.length, expectedSetCounts[vgsId], `expected ${expectedSetCounts[vgsId]} exam sets for ${vgsId}`);
    for (const set of sets) {
      if (set.listeningTask) {
        listeningTasksCount += 1;
        if (vgsId === 'vgs-1') vgs1ListeningCount += 1;
        if (vgsId === 'vgs-2') vgs2ListeningCount += 1;
        if (vgsId === 'vgs-3') vgs3ListeningCount += 1;
        assert.match(set.listeningTask.variantLabel, /\(es-(?:ES|MX|CO)\)/);
        assert.ok(set.listeningTask.questions.length >= 4);
        assert.match(set.listeningTask.expectedAudioPath, /^audio\/eksamen\/vgs\/[a-z0-9-]+\.mp3$/);
        if (set.listeningTask.audioSrc !== null) {
          const diskPath = set.listeningTask.audioSrc.replace(/^\.\.\//, '');
          await access(diskPath, constants.R_OK);
        }
      }
      const readingWords = countWords(set.readingTask.text);
      if (vgsId === 'vgs-3') {
        assert.equal(set.readingTask.questions.length, 6, `expected 6 reading questions for ${set.id}`);
        assert.ok(readingWords >= 260, `expected vgs-3:${set.id} reading text >= 260 words, got ${readingWords}`);
      } else {
        assert.equal(set.readingTask.questions.length, 5, `expected 5 reading questions for ${set.id}`);
      }
      assert.ok(set.languageTask.questions.length >= 5);
      assert.ok(
        typeof set.languageTask.examNote === 'string' && set.languageTask.examNote.includes('Udir'),
        `expected Udir examNote in ${vgsId}:${set.id} languageTask`,
      );

      const clozeMatches = String(set.languageTask.clozeText || '').match(/\[\[\d+\]\]/g) || [];
      const clozeWords = countWords(set.languageTask.clozeText);
      const minGaps = vgsId === 'vgs-1' ? 6 : 10;
      assert.ok(clozeMatches.length >= minGaps, `expected >= ${minGaps} cloze gaps in ${vgsId}:${set.id}`);
      if (vgsId === 'vgs-3') {
        assert.ok(clozeWords >= 140, `expected longer vgs-3 cloze text (>= 140w) in ${set.id}, got ${clozeWords}`);
      }
      assert.equal(
        clozeMatches.length,
        set.languageTask.questions.length,
        `cloze gap count must match questions length in ${vgsId}:${set.id}`,
      );
      for (let idx = 0; idx < clozeMatches.length; idx += 1) {
        assert.equal(clozeMatches[idx], `[[${idx + 1}]]`, `expected sequential token [[${idx + 1}]] in ${vgsId}:${set.id}`);
      }
      for (const q of set.languageTask.questions) {
        assert.ok(typeof q.grammarTag === 'string' && q.grammarTag.length > 0, `expected grammarTag in ${vgsId}:${set.id}`);
      }

      assert.ok(set.gradeCompass && typeof set.gradeCompass === 'object', `expected gradeCompass in ${vgsId}:${set.id}`);
      assert.ok(typeof set.gradeCompass.questionEs === 'string' && set.gradeCompass.questionEs.length > 0, `expected gradeCompass.questionEs in ${vgsId}:${set.id}`);
      assert.deepEqual(
        Array.from(set.gradeCompass.levels, (l) => l.grade),
        ['Grunnleggende', 'Sammenhengende', 'Utdypet og selvstendig'],
        `expected non-numeric Svarløft levels for ${vgsId}:${set.id}`,
      );
      for (const lvl of set.gradeCompass.levels) {
        assert.ok(lvl.label && lvl.spanish && lvl.norwegianWhy, `expected complete Svarløft level fields in ${vgsId}:${set.id}`);
        assert.ok(Array.isArray(lvl.highlights) && lvl.highlights.length >= 3, `expected >= 3 Svarløft highlights in ${vgsId}:${set.id}`);
      }

      const verifyWritingModels = (label, writingBlock, minTop, maxTop = Infinity) => {
        assert.equal(writingBlock.checklist.length, 4, `expected 4 UDIR criteria in ${label}`);
        for (const item of writingBlock.checklist) {
          assert.ok(item && typeof item.criterion === 'string' && item.criterion.length > 0);
          assert.ok(item && typeof item.detail === 'string' && item.detail.length > 0);
        }
        assert.ok(writingBlock.models.length >= 2, `expected >= 2 models in ${label}`);
        for (const m of writingBlock.models) {
          const commentWordMatch = String(m.comment || '').match(/(\d+)\s+ord\b/);
          if (commentWordMatch) {
            assert.equal(
              countWords(m.text),
              Number(commentWordMatch[1]),
              `expected ${label} model comment word count (${commentWordMatch[1]}) to match actual (${countWords(m.text)})`,
            );
          }
        }
        const topWords = countWords(writingBlock.models[writingBlock.models.length - 1].text);
        assert.ok(topWords >= minTop && topWords <= maxTop, `expected ${label} top model in ${minTop}..${maxTop} words, got ${topWords}`);
      };

      if (vgsId === 'vgs-2') {
        assert.ok(set.shortWritingTask, `expected Del 2A shortWritingTask in vgs-2:${set.id}`);
        assert.equal(set.shortWritingTask.targetMin, 60);
        assert.equal(set.shortWritingTask.targetMax, 100);
        verifyWritingModels(`vgs-2:${set.id}:short`, set.shortWritingTask, 60, 100);
      }

      assert.ok(set.writingTask.targetMin < set.writingTask.targetMax);
      if (vgsId === 'vgs-1') {
        verifyWritingModels(`vgs-1:${set.id}`, set.writingTask, 120);
      } else if (vgsId === 'vgs-2') {
        assert.ok(set.writingTask.targetMax <= 200, `expected vgs-2:${set.id} targetMax <= 200`);
        verifyWritingModels(`vgs-2:${set.id}`, set.writingTask, 150, 205);
      } else {
        assert.ok(set.writingTask.targetMin >= 220, `expected vgs-3:${set.id} targetMin >= 220`);
        verifyWritingModels(`vgs-3:${set.id}`, set.writingTask, 220, 325);
        assert.ok(Array.isArray(set.writingTask.genreChoices) && set.writingTask.genreChoices.length === 2, `expected formell/uformell genreChoices in vgs-3:${set.id}`);
        assert.deepEqual(Array.from(set.writingTask.genreChoices, (g) => g.id), ['formell', 'uformell']);
        for (const choice of set.writingTask.genreChoices) {
          verifyWritingModels(`vgs-3:${set.id}:${choice.id}`, choice, 220, 325);
        }
      }
      assert.ok(set.oralTask.questions.length >= 2);
    }
  }
  assert.equal(listeningTasksCount, 4, 'expected 4 VGS listening tasks across VGS I and VGS III');
  assert.equal(vgs1ListeningCount, 2, 'expected 2 listening tasks in vgs-1');
  assert.equal(vgs2ListeningCount, 0, 'expected 0 listening tasks in vgs-2');
  assert.equal(vgs3ListeningCount, 2, 'expected 2 listening tasks in vgs-3');

  const seenVgsSetIds = new Set();
  const seenReadingTitles = new Set();
  for (const vgsId of ['vgs-1', 'vgs-2', 'vgs-3']) {
    for (const s of data.tracks[vgsId].sets) {
      assert.equal(seenVgsSetIds.has(s.id), false, `duplicate VGS set id: ${s.id}`);
      seenVgsSetIds.add(s.id);
      assert.equal(seenReadingTitles.has(s.readingTask.textTitle), false, `duplicate VGS readingTask title in ${vgsId}:${s.id}: ${s.readingTask.textTitle}`);
      seenReadingTitles.add(s.readingTask.textTitle);
    }
  }

  // VGS I includes expanded health/food, music/culture and family/traditions sets (6 sets total)
  const vgs1Ids = data.tracks['vgs-1'].sets.map((s) => s.id);
  assert.equal(vgs1Ids.includes('vgs1-mat-helse'), true, 'expected food & health set in vgs-1');
  assert.equal(vgs1Ids.includes('vgs1-musikk-kultur'), true, 'expected music & culture set in vgs-1');
  assert.equal(vgs1Ids.includes('vgs1-familie-tradisjoner'), true, 'expected family & traditions set in vgs-1');

  // VGS II includes expanded health/food, exchange/language and volunteering/community sets (6 sets total)
  const vgs2Ids = data.tracks['vgs-2'].sets.map((s) => s.id);
  assert.equal(vgs2Ids.includes('vgs2-helse-matkultur'), true, 'expected food & health set in vgs-2');
  assert.equal(vgs2Ids.includes('vgs2-utveksling-sprak'), true, 'expected exchange & language set in vgs-2');
  assert.equal(vgs2Ids.includes('vgs2-kultur-frivillighet'), true, 'expected volunteering & community set in vgs-2');

  // VGS II covers condicional simple, objektspronomen, nøytralt lo, and fixed friendly message phrases without requiring subjuntivo grammar drills
  for (const s of data.tracks['vgs-2'].sets) {
    const tags = new Set(s.languageTask.questions.map((q) => q.grammarTag));
    assert.equal(tags.has('Kondisjonalis'), true, `expected Kondisjonalis in vgs-2:${s.id} Del 1B`);
    assert.equal(tags.has('Objektspronomen'), true, `expected Objektspronomen in vgs-2:${s.id} Del 1B`);
    assert.equal(tags.has('Nøytralt lo'), true, `expected Nøytralt lo in vgs-2:${s.id} Del 1B`);
    const shortSerialized = JSON.stringify(s.shortWritingTask).toLowerCase();
    assert.equal(shortSerialized.includes('espero que estés bien'), true, `expected fixed friendly phrase in vgs-2:${s.id} Del 2A`);
  }

  const vgs2Serialized = JSON.stringify(data.tracks['vgs-2']).toLowerCase();
  assert.equal(vgs2Serialized.includes('subjuntivo'), false, 'vgs-2 must not mention subjuntivo grammar drills');
  assert.equal(vgs2Serialized.includes('pudiera'), false, 'vgs-2 must not contain imperfecto de subjuntivo (pudiera)');
  assert.equal(vgs2Serialized.includes('pluscuamperfecto'), false, 'vgs-2 must not mention pluscuamperfecto');
  assert.equal(vgs2Serialized.includes('pluskvamperfektum'), false, 'vgs-2 must not mention pluskvamperfektum');
  assert.equal(
    /\bhabía\s+[a-záéíóúñ]+(?:ado|ido|hecho|visto|dicho|escrito|vuelto|abierto|puesto|roto)\b/u.test(vgs2Serialized),
    false,
    'vgs-2 must not use pluscuamperfecto (había + participio)',
  );

  // VGS III includes new democracy/politics and art/culture sets
  const vgs3Ids = data.tracks['vgs-3'].sets.map((s) => s.id);
  assert.equal(vgs3Ids.includes('vgs3-demokrati-politikk'), true, 'expected democracy & politics set in vgs-3');
  assert.equal(vgs3Ids.includes('vgs3-kunst-samfunn'), true, 'expected art & culture set in vgs-3');

  const vgs3Serialized = JSON.stringify(data.tracks['vgs-3']).toLowerCase();
  assert.equal(vgs3Serialized.includes('pluscuamperfecto'), true, 'vgs-3 must cover pluscuamperfecto');
  assert.equal(vgs3Serialized.includes('subjuntivo'), true, 'vgs-3 must cover subjuntivo');
  assert.equal(
    data.tracks['vgs-3'].sets.some((s) => s.languageTask.questions.some((q) => q.grammarTag === 'Kondisjonalis')),
    true,
    'vgs-3 must cover Kondisjonalis in Del 1B cloze questions',
  );

  const cats = data.tenseTrainer?.categories;
  assert.equal(cats.length, 5);
  for (const cat of cats) {
    assert.ok(cat.items.length >= 6, `expected >= 6 items for tense category ${cat.id}`);
  }
  const plusCat = cats.find((c) => c.id === 'pluskvamperfektum-subjuntivo');
  assert.ok(plusCat && plusCat.items.length >= 8, 'expected >= 8 items for pluskvamperfektum-subjuntivo');
});

test('getShuffledOptions distributes correct answers across multiple button slots', async () => {
  const data = await loadExamData();
  const shuffle = await loadShuffleHelper();
  assert.equal(typeof shuffle, 'function');

  const positions = new Set();
  for (const vgsId of ['vgs-1', 'vgs-2', 'vgs-3']) {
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
    'eksamen/verbboyer.js',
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

  const indexHtml = await readFile('index.html', 'utf8');
  assert.match(indexHtml, /^<!DOCTYPE html>\s*<html lang="nb">/u, 'index.html must declare lang="nb"');

  const eksamenHtml = await readFile('eksamen/index.html', 'utf8');
  assert.match(eksamenHtml, /<a class="skip-link no-print" href="#mainContent">Hopp til hovedinnhold<\/a>/u);
  assert.match(eksamenHtml, /<main id="mainContent">/u);

  const laererText = await readFile('laerer/index.html', 'utf8');
  assert.equal(laererText.includes('¡Qué bien!'), false, 'laerer/index.html must not mention ¡Qué bien!');
  assert.equal(laererText.includes('¡Vale!'), false, 'laerer/index.html must not mention ¡Vale!');
  assert.ok(laererText.includes('Amigos') && laererText.includes('Spansk 8–10'), 'laerer/index.html should list current LK20 textbooks');
});

test('buildVercelPublic stages laerer static files and trust pages without duplicating eksamen/', async () => {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), 'spansk123-public-'));
  const targetDir = path.join(path.resolve('.'), '.tmp-vercel-check-' + path.basename(tempDir));
  try {
    await buildVercelPublic({ outputDir: targetDir });
    for (const expectedFile of [
      'laerer/index.html',
      'laerer/laerer.css',
      'laerer/qr-svg.js',
      'laerer/chapter-qr.js',
      'about/index.html',
      'contact/index.html',
      'privacy/index.html',
    ]) {
      await access(path.join(targetDir, expectedFile), constants.R_OK);
    }
    await assert.rejects(() => access(path.join(targetDir, 'eksamen/index.html'), constants.R_OK));
  } finally {
    await rm(targetDir, { recursive: true, force: true });
    await rm(tempDir, { recursive: true, force: true });
  }
});
