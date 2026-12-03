import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { extractAllItems } from './lib/extract-all-items.mjs';
import review from '../data/vocabulary-canonical-review.json' with { type: 'json' };
import listeningCatalog from '../src/data/listening-stories.json' with { type: 'json' };

const html = await readFile('index.html', 'utf8');
const extracted = extractAllItems(html);
const stories = listeningCatalog.stories;
const listening = stories.find((story) => story.id === 'leo-sevilla');
if (!listening?.fullAudio || !Array.isArray(listening.questions)) throw new Error('Approved local Leo listening exercise was not found');
const audioBytes = await readFile(new URL(`../audio/lyttehistorier/${listening.fullAudio}`, import.meta.url));
const audioDigest = createHash('sha256').update(audioBytes).digest('hex');
const audioExt = path.extname(listening.fullAudio).toLowerCase() === '.mp3' ? '.mp3' : '.wav';
const audioFilename = `${audioDigest}${audioExt}`;
const mediaDirectory = new URL('../server/content-media/', import.meta.url);
await mkdir(mediaDirectory, { recursive: true });
try {
  const existing = await readFile(new URL(audioFilename, mediaDirectory));
  if (createHash('sha256').update(existing).digest('hex') !== audioDigest) throw new Error(`Immutable school audio asset ${audioFilename} has unexpected content`);
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  await writeFile(new URL(audioFilename, mediaDirectory), audioBytes, { flag: 'wx' });
}
const VGS_VOCAB_CATEGORY_LEVELS = {
  'teknologi-medier': 'A2',
  'helse-livsstil': 'A2',
  'utdanning-arbeid': 'A2',
  'klima-miljø': 'B1',
  'samfunn-politikk': 'B1',
  'kultur-identitet': 'B1',
  'argumentasjon': 'B1',
};
const stableVocabularyIds = new Map(review.entries.map((item) => [`${item.norsk}\0${item.spansk}`, item.id]));
const vocabulary = extracted.glossary.map((item) => ({
  ...item,
  level: VGS_VOCAB_CATEGORY_LEVELS[item.category] || 'A1',
  id: stableVocabularyIds.get(`${item.no}\0${item.es}`),
}));
if (vocabulary.some((item) => !item.id)) throw new Error('A live glossary item is missing its stable canonical review id');
const catalog = {
  vocabulary,
  grammar: extracted.grammar.map((item, index) => ({ ...item, id: `grammar:${item.topicId}:${index + 1}` })),
  verbs: extracted.verbs.map((item) => ({ ...item, id: `verb:${item.key}:present` })),
  listening: {
    id: listening.id, title: listening.title, level: listening.level, audio: `/audio/school-content/${audioFilename}`,
    questions: listening.questions,
  },
};
await writeFile('server/content-catalog.json', `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Built local school exercise catalog: ${catalog.vocabulary.length} words, ${catalog.grammar.length} grammar items, ${catalog.verbs.length} verbs, ${listening.questions.length} listening questions`);
