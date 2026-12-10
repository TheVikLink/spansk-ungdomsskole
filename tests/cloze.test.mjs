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

test('all 10 ungdomsskole A0-A1 grammar topics in index.html have complete exercises and no VGS topics remain', () => {
  const html = readFileSync('index.html', 'utf8');
  const topics = extractGrammarTopics(html);
  const topicList = Object.values(topics);
  assert.equal(topicList.length, 10, `expected 10 ungdomsskole grammar topics, got ${topicList.length}`);
  assert.equal(topicList.some((t) => t.level === 'A2' || t.level === 'B1'), false, 'VGS A2/B1 topics must be excluded from ungdomsskole index.html');
  for (const topic of topicList) {
    assert.ok(Array.isArray(topic.exercises) && topic.exercises.length >= 10, `Topic ${topic.id} should have >= 10 exercises`);
  }
});
