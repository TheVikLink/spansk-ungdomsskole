import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const failures = [];

function extractLearningCatalog() {
  const marker = 'const learningCatalog = ';
  const start = html.indexOf(marker);
  if (start === -1) {
    failures.push('Missing learningCatalog');
    return { skills: [], words: [] };
  }
  const objectStart = html.indexOf('{', start);
  const objectEnd = html.indexOf('\n        };', objectStart);
  if (objectStart === -1 || objectEnd === -1) {
    failures.push('Could not parse learningCatalog');
    return { skills: [], words: [] };
  }
  const source = html.slice(objectStart, objectEnd + 10);
  return Function(`"use strict"; return (${source});`)();
}

const validLevels = new Set(['A0', 'A0+', 'A1', 'A1+', 'A2', 'A2+', 'B1']);
const validSourceNotes = new Set([
  'written-original',
  'teacher-authored',
  'public-curriculum-inspired',
  'curriculum-derived',
  'a0-foundation',
  'grammar-topic',
  'verb-database',
  'preposition-database',
]);

const catalog = extractLearningCatalog();

function assertUnique(items, label) {
  const seen = new Set();
  for (const item of items) {
    if (!item.id) failures.push(`${label} item missing id`);
    if (seen.has(item.id)) failures.push(`Duplicate ${label} id: ${item.id}`);
    seen.add(item.id);
  }
}

assertUnique(catalog.skills || [], 'skill');
assertUnique(catalog.words || [], 'word');

for (const skill of catalog.skills || []) {
  if (!validLevels.has(skill.level)) failures.push(`Invalid level for skill ${skill.id}: ${skill.level}`);
  if (!skill.group) failures.push(`Skill ${skill.id} missing group`);
  if (!skill.label || !/[A-Za-zÆØÅæøå]/.test(skill.label)) failures.push(`Skill ${skill.id} missing bokmål label`);
  if (!validSourceNotes.has(skill.sourceNote)) failures.push(`Skill ${skill.id} missing valid sourceNote`);
}

for (const word of catalog.words || []) {
  if (!validLevels.has(word.level)) failures.push(`Invalid level for word ${word.id}: ${word.level}`);
  if (!word.area) failures.push(`Word ${word.id} missing area`);
  if (!word.no || !word.es) failures.push(`Word ${word.id} missing no/es text`);
  if (!validSourceNotes.has(word.sourceNote)) failures.push(`Word ${word.id} missing valid sourceNote`);
}

if (failures.length) {
  console.error('Learning catalog check failed:\n' + failures.map((f) => `- ${f}`).join('\n'));
  process.exit(1);
}

console.log(`Learning catalog OK: ${(catalog.skills || []).length} skills, ${(catalog.words || []).length} anchor words.`);
