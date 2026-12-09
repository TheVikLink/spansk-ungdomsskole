import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { parseClozeSegments, validateClozePassage } from '../src/domain/cloze.js';

function extractGrammarTopics(html) {
  const start = html.indexOf('const grammarTopics = {');
  assert.notEqual(start, -1, 'grammarTopics declaration missing in index.html');
  const objStart = html.indexOf('{', start);
  let depth = 0;
  let quote = '';
  let esc = false;
  let objEnd = -1;
  for (let i = objStart; i < html.length; i += 1) {
    const ch = html[i];
    if (quote) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === quote) quote = '';
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      quote = ch;
      continue;
    }
    if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        objEnd = i + 1;
        break;
      }
    }
  }
  return new vm.Script(`(${html.slice(objStart, objEnd)})`).runInContext(vm.createContext({}));
}

test('parseClozeSegments splits [[N]] markers into alternating text and blank segments', () => {
  const segments = parseClozeSegments('Estudio [[1]] aprender y viajo [[2]] España.');
  assert.deepEqual(segments, [
    { type: 'text', value: 'Estudio ' },
    { type: 'blank', number: 1 },
    { type: 'text', value: ' aprender y viajo ' },
    { type: 'blank', number: 2 },
    { type: 'text', value: ' España.' },
  ]);
});

test('validateClozePassage rejects mismatched markers, duplicate options, and middle dots', () => {
  const bad = validateClozePassage({
    id: 'bad-1',
    title: 'Test · tittel',
    clozeText: 'Hola [[1]] mundo.',
    blanks: [
      { number: 1, answer: 'a', options: ['a', 'A'], explanation: 'Forklaring.' },
      { number: 2, answer: 'b', options: ['b', 'c'], explanation: 'Forklaring.' },
    ],
  });
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.some((e) => e.includes('Marker count')));
  assert.ok(bad.errors.some((e) => e.includes('duplicate options')));
  assert.ok(bad.errors.some((e) => e.includes('middle dot')));
});

test('all 14 A2/B1 grammar topics in index.html have deep exercises (18+ per skill), valid clozePassages, and longer B1 passages', () => {
  const html = readFileSync('index.html', 'utf8');
  const topics = extractGrammarTopics(html);
  const a2b1Topics = Object.values(topics).filter((t) => t.level === 'A2' || t.level === 'B1');
  assert.equal(a2b1Topics.length, 14, `expected 14 A2/B1 topics, got ${a2b1Topics.length}`);
  assert.ok(topics.neutralLo, 'expected neutralLo A2 topic');

  const a2b1SkillCounts = new Map();
  let totalPassages = 0;

  for (const topic of a2b1Topics) {
    assert.ok(Array.isArray(topic.clozePassages) && topic.clozePassages.length >= 1, `Topic ${topic.id} missing clozePassages`);
    for (const ex of topic.exercises) {
      if (ex.skillId) a2b1SkillCounts.set(ex.skillId, (a2b1SkillCounts.get(ex.skillId) || 0) + 1);
    }
    for (const passage of topic.clozePassages) {
      totalPassages += 1;
      const result = validateClozePassage(passage);
      assert.equal(result.ok, true, `Invalid cloze passage ${passage.id}: ${result.errors.join('; ')}`);
      const wordCount = passage.clozeText.trim().split(/\s+/).filter(Boolean).length;
      if ((passage.minLevel || topic.level) === 'B1') {
        assert.ok(wordCount >= 100, `Expected B1 cloze passage ${passage.id} >= 100 words, got ${wordCount}`);
        assert.ok(passage.blanks.length >= 7, `Expected B1 cloze passage ${passage.id} >= 7 blanks, got ${passage.blanks.length}`);
      }
    }
  }

  assert.ok(totalPassages >= 15, `expected at least 15 cloze passages, got ${totalPassages}`);
  for (const [skillId, count] of a2b1SkillCounts.entries()) {
    assert.ok(count >= 18, `A2/B1 skill ${skillId} has only ${count} exercises (expected >= 18)`);
  }
});
