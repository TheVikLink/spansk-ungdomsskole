import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { extractAllItems } from './lib/extract-all-items.mjs';
import review from '../data/vocabulary-canonical-review.json' with { type: 'json' };
import listeningCatalog from '../src/data/listening-stories.json' with { type: 'json' };

const LEVEL_ORDER = { A0: 0, A1: 1, A2: 2, B1: 3, B2: 4 };

const html = await readFile('index.html', 'utf8');
const extracted = extractAllItems(html);
const rawStories = (listeningCatalog.stories || []).filter(
  (story) => story?.id && story?.fullAudio && Array.isArray(story?.questions) && story.questions.length > 0,
);
const leoStory = rawStories.find((story) => story.id === 'leo-sevilla');
if (!leoStory) throw new Error('Approved local Leo listening exercise was not found');

const orderedStories = [
  leoStory,
  ...rawStories
    .filter((story) => story.id !== 'leo-sevilla')
    .sort((a, b) => (LEVEL_ORDER[a.level] ?? 99) - (LEVEL_ORDER[b.level] ?? 99) || a.id.localeCompare(b.id)),
];

const mediaDirectory = new URL('../server/content-media/', import.meta.url);
await mkdir(mediaDirectory, { recursive: true });

async function stageSchoolAudio(fullAudio) {
  const normalizedAudio = String(fullAudio || '').normalize('NFC');
  const audioBytes = await readFile(new URL(`../audio/lyttehistorier/${normalizedAudio}`, import.meta.url));
  const audioDigest = createHash('sha256').update(audioBytes).digest('hex');
  const audioExt = path.extname(normalizedAudio).toLowerCase() === '.mp3' ? '.mp3' : '.wav';
  const audioFilename = `${audioDigest}${audioExt}`;
  try {
    const existing = await readFile(new URL(audioFilename, mediaDirectory));
    if (createHash('sha256').update(existing).digest('hex') !== audioDigest) {
      throw new Error(`Immutable school audio asset ${audioFilename} has unexpected content`);
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await writeFile(new URL(audioFilename, mediaDirectory), audioBytes, { flag: 'wx' });
  }
  return `/audio/school-content/${audioFilename}`;
}

const listeningStories = [];
for (const story of orderedStories) {
  const audio = await stageSchoolAudio(story.fullAudio);
  listeningStories.push({
    id: story.id,
    title: story.title,
    level: story.level || 'A1',
    audio,
    questions: story.questions,
  });
}

const primaryListening = listeningStories[0];
const VGS_VOCAB_CATEGORY_LEVELS = {
  'teknologi-medier': 'A2',
  'helse-livsstil': 'A2',
  'utdanning-arbeid': 'A2',
  'hverdagsliv-bolig': 'A2',
  'reise-transport': 'A2',
  'følelser-relasjoner': 'A2',
  'klima-miljø': 'B1',
  'samfunn-politikk': 'B1',
  'kultur-identitet': 'B1',
  'argumentasjon': 'B1',
  'økonomi-forbruk': 'B1',
  'medier-kildekritikk': 'B1',
  'arbeidsliv-fremtid': 'B1',
  'kollokasjoner-verb': 'B1',
  'kollokasjoner-preposisjoner': 'B1',
  'samfunn-historie': 'B1',
  'drøfting-nyansering': 'B1',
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
  listening: primaryListening,
  listeningStories,
};
await writeFile('server/content-catalog.json', `${JSON.stringify(catalog, null, 2)}\n`);
const totalListeningQuestions = listeningStories.reduce((sum, story) => sum + story.questions.length, 0);
console.log(`Built local school exercise catalog: ${catalog.vocabulary.length} words, ${catalog.grammar.length} grammar items, ${catalog.verbs.length} verbs, ${listeningStories.length} listening stories (${totalListeningQuestions} questions)`);
