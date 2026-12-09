import catalog from './content-catalog.json' with { type: 'json' };
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { evaluateAcceptedTextAnswer } from '../src/domain/answer-grading.js';
import {
  SUBJECT_PRONOUNS,
  getVerbAcceptedForms,
  getVerbConjugationForms,
  getVerbPromptPronoun,
  isImperativeTense,
} from '../src/domain/verb-conjugation.js';

export const AREAS = Object.freeze({
  vocabulary: 'Ordforråd', grammar: 'Grammatikk', verbs: 'Verbbøying', listening: 'Lytting',
});

export function getSchoolContentAudioPath(filename) {
  if (typeof filename !== 'string' || !/^[a-f0-9]{64}\.(?:wav|mp3)$/u.test(filename)) return null;
  return fileURLToPath(new URL(`./content-media/${filename}`, import.meta.url));
}

const areas = {
  vocabulary: { title: 'Grunnpakke i ordforråd', id: 'vocabulary.all.v1' },
  verbs: { title: 'Verbbøying i presens', id: 'verbs.present.v1' },
};

const hashIndex = (key, count) => createHash('sha256').update(key).digest().readUInt32BE(0) % count;
const uniqueOptions = (options) => [...new Map(options.filter((option) => option?.id && option?.text).map((option) => [option.id, option])).values()];

function canonicalJson(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

function isActivitySnapshot(snapshot) {
  return Boolean(snapshot && typeof snapshot === 'object' && !Array.isArray(snapshot)
    && typeof snapshot.id === 'string' && typeof snapshot.title === 'string'
    && Object.hasOwn(AREAS, snapshot.area) && Array.isArray(snapshot.questions)
    && snapshot.questions.length > 0 && snapshot.questions.length <= 1000
    && (snapshot.audio === null || typeof snapshot.audio === 'string')
    && snapshot.questions.every((question) => question && typeof question.id === 'string'
      && typeof question.prompt === 'string' && typeof question.explanation === 'string'
      && typeof question.correctOptionId === 'string' && Array.isArray(question.options)
      && (question.acceptedAnswers === undefined || (Array.isArray(question.acceptedAnswers)
        && question.acceptedAnswers.every((entry) => typeof entry === 'string')))
      && question.options.length > 0 && question.options.every((option) => typeof option?.id === 'string' && typeof option?.text === 'string')
      && question.options.some((option) => option.id === question.correctOptionId)));
}

export function snapshotActivity(activity, limit = activity?.questions?.length) {
  const questions = Number.isInteger(limit) && limit > 0 ? activity?.questions?.slice(0, limit) : null;
  if (!activity || !isActivitySnapshot({
    id: activity.id, area: activity.area, title: activity.title, audio: activity.audio ?? null, questions,
  })) throw new TypeError('Cannot snapshot an invalid activity');
  const snapshot = JSON.parse(JSON.stringify({
    id: activity.id,
    area: activity.area,
    title: activity.title,
    audio: activity.audio ?? null,
    questions,
  }));
  const digest = createHash('sha256').update(canonicalJson(snapshot)).digest('hex');
  return { snapshot, contentVersion: `sha256:${digest}` };
}

export function verifyActivitySnapshot(snapshot, contentVersion) {
  if (!isActivitySnapshot(snapshot) || typeof contentVersion !== 'string') return false;
  const digest = createHash('sha256').update(canonicalJson(snapshot)).digest('hex');
  return contentVersion === `sha256:${digest}`;
}

export function publicActivitySnapshot(snapshot, limit) {
  if (!isActivitySnapshot(snapshot)) return null;
  const questions = Number.isInteger(limit) && limit > 0 ? snapshot.questions.slice(0, limit) : snapshot.questions;
  return {
    id: snapshot.id,
    area: snapshot.area,
    title: snapshot.title,
    questionCount: questions.length,
    ...(snapshot.audio ? { audio: snapshot.audio } : {}),
    questions: questions.map(({ id, prompt, options }) => ({ id, prompt, options })),
  };
}

function gradeQuestionResponse(area, question, answerId, textAnswer) {
  if (!question) return null;
  if (typeof textAnswer === 'string') {
    if (area === 'listening') return null;
    const correctOption = question.options.find((option) => option.id === question.correctOptionId);
    if (!correctOption) return null;
    const candidates = [correctOption.text];
    if (Array.isArray(question.acceptedAnswers)) {
      for (const variant of question.acceptedAnswers) {
        if (typeof variant === 'string' && variant.trim() && !candidates.includes(variant)) {
          candidates.push(variant);
        }
      }
    }
    if (area === 'vocabulary') {
      const withoutArticle = correctOption.text.replace(/^(?:el|la|los|las|un|una)\s+/iu, '').trim();
      if (withoutArticle && withoutArticle !== correctOption.text) candidates.push(withoutArticle);
    }
    const graded = evaluateAcceptedTextAnswer(textAnswer, candidates);
    if (graded.resultKind === 'skipped') return null;
    if (graded.outcome === 'correct') return { outcome: 'correct', explanation: question.explanation };
    if (graded.resultKind === 'accent_or_case_variant') {
      return { outcome: 'incorrect', explanation: `Nesten riktig — sjekk aksenten. ${question.explanation}` };
    }
    return { outcome: 'incorrect', explanation: question.explanation };
  }
  if (!question.options.some((option) => option.id === answerId)) return null;
  return {
    outcome: question.correctOptionId === answerId ? 'correct' : 'incorrect',
    explanation: question.explanation,
  };
}

export function evaluateSnapshot(snapshot, questionId, answerId, textAnswer) {
  if (!isActivitySnapshot(snapshot)) return null;
  const question = snapshot.questions.find((item) => item.id === questionId);
  return gradeQuestionResponse(snapshot.area, question, answerId, textAnswer);
}

function categorySlug(name) {
  return String(name || '')
    .toLowerCase()
    .replaceAll('æ', 'ae')
    .replaceAll('ø', 'o')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-$/, '');
}

function buildVocabularyQuestionList(items, pool = items) {
  return items.map((item, index) => {
    const distractors = [];
    for (let offset = 1; offset < pool.length && distractors.length < 3; offset += 1) {
      const candidate = pool[(index + offset * 37) % pool.length];
      if (candidate.es !== item.es && !distractors.some((entry) => entry.es === candidate.es)) distractors.push(candidate);
    }
    return {
      id: item.id, prompt: `Hva heter «${item.no}» på spansk?`,
      options: uniqueOptions([item, ...distractors].map((option) => ({ id: option.id, text: option.es })))
        .sort((a, b) => hashIndex(`${item.id}:${a.id}`, 100000) - hashIndex(`${item.id}:${b.id}`, 100000)),
      correctOptionId: item.id, explanation: `${item.no} heter ${item.es}.`,
    };
  });
}

function vocabularyQuestions() {
  const items = catalog.vocabulary.filter((item) => !/^\d+$/u.test(item.no) && (!item.level || item.level === 'A0' || item.level === 'A1'));
  return buildVocabularyQuestionList(items, items);
}

function vocabularyCategoryQuestions(category) {
  const items = catalog.vocabulary.filter((item) => item.category === category);
  const pool = items.length >= 4 ? items : catalog.vocabulary;
  return buildVocabularyQuestionList(items, pool);
}

function grammarQuestions(topicId) {
  return catalog.grammar.filter((item) => item.topicId === topicId).map((item) => {
    const options = uniqueOptions((Array.isArray(item.options) ? item.options : []).map((text, index) => ({ id: `option-${index}-${text}`, text })));
    if (!options.some((option) => option.text === item.answer)) options.push({ id: `answer-${item.id}`, text: item.answer });
    const answer = options.find((option) => option.text === item.answer);
    const prompt = item.sentence.replace('___', '___');
    return { id: item.id, prompt: `${prompt}\n${item.no || ''}`.trim(), options, correctOptionId: answer.id, explanation: item.hint || 'Se på verbformen og meningen i setningen.' };
  });
}

const isA1CoreVerb = (verb) => !verb.reflexive && (!verb.level || verb.level === 'A0' || verb.level === 'A1');
const isUpToA2Verb = (verb) => !verb.level || verb.level === 'A0' || verb.level === 'A1' || verb.level === 'A2';
const isVgsVerb = (verb) => verb.level === 'A2' || verb.level === 'B1';
const isAllVerbs = () => true;

function verbQuestions(verbFilter = isA1CoreVerb, tense = 'presente', tenseLabel = 'presens') {
  const imperative = isImperativeTense(tense);
  const verbEntries = catalog.verbs
    .filter((verb) => verbFilter(verb))
    .map((verb) => ({ verb, forms: getVerbConjugationForms(verb, tense) }))
    .filter(({ forms }) => forms.some((form) => typeof form === 'string' && form.trim()));

  const allForms = verbEntries.flatMap(({ forms }) => forms.filter((form) => typeof form === 'string' && form.trim()));

  return verbEntries.flatMap(({ verb, forms }) => forms.flatMap((form, person) => {
    if (typeof form !== 'string' || !form.trim()) return [];
    const displayPronoun = getVerbPromptPronoun(verb, tense, person);
    if (!displayPronoun) return [];

    const pool = allForms.filter((candidate) => candidate !== form);
    const picks = [];
    let offset = 0;
    while (picks.length < 3 && offset < pool.length * 2) {
      const candidate = pool[(hashIndex(`${verb.key}:${tense}:${person}:${offset}`, pool.length) + offset) % pool.length];
      if (candidate !== form && !picks.includes(candidate)) picks.push(candidate);
      offset += 1;
    }
    const options = uniqueOptions([form, ...picks].map((text) => ({ id: text, text })))
      .sort((a, b) => hashIndex(`${verb.key}:${tense}:${person}:${a.id}`, 100000) - hashIndex(`${verb.key}:${tense}:${person}:${b.id}`, 100000));

    const acceptedAnswers = getVerbAcceptedForms(verb, tense, person);
    const explanation = imperative
      ? `${displayPronoun}: ${form} (${verb.translation}).`
      : `${SUBJECT_PRONOUNS[person]} ${form} (${verb.translation}).`;

    return [{
      id: `${verb.id}:${tense}:${person}`,
      prompt: `Bøy «${verb.infinitive}» i ${tenseLabel}: ${displayPronoun}`,
      options,
      correctOptionId: form,
      ...(acceptedAnswers.length > 1 ? { acceptedAnswers } : {}),
      explanation,
    }];
  }));
}

function listeningStoryQuestions(story) {
  return (story?.questions || []).map((question) => ({
    id: question.id,
    prompt: question.prompt,
    options: question.options.map(({ id, text }) => ({ id, text })),
    correctOptionId: question.correctOptionId,
    explanation: question.explanation,
  }));
}

const vocabularyCategories = [...new Set(catalog.vocabulary.map((item) => item.category).filter(Boolean))]
  .sort((a, b) => a.localeCompare(b, 'nb'));

const VERB_ACTIVITY_SPECS = [
  { id: 'verbs.present.v1', title: areas.verbs.title, filter: isA1CoreVerb, tense: 'presente', label: 'presens' },
  { id: 'verbs.a1.futuro.v1', title: 'Verb (A1) – Fremtid (ir a + infinitiv)', filter: isA1CoreVerb, tense: 'futuro', label: 'fremtid (ir a)' },
  { id: 'verbs.a1.perfecto.v1', title: 'Verb (A1) – Presens perfektum', filter: isA1CoreVerb, tense: 'perfecto', label: 'presens perfektum' },
  { id: 'verbs.a1.gerundio.v1', title: 'Verb (A1) – Gerundium (estar + -ando/-iendo)', filter: isA1CoreVerb, tense: 'gerundio', label: 'gerundium' },
  { id: 'verbs.vgs.present.v1', title: 'Verb (A2–B1) – Presens', filter: isVgsVerb, tense: 'presente', label: 'presens' },
  { id: 'verbs.vgs.indefinido.v1', title: 'Verb (A2–B1) – Preteritum (indefinido)', filter: isAllVerbs, tense: 'indefinido', label: 'preteritum (indefinido)' },
  { id: 'verbs.vgs.imperfecto.v1', title: 'Verb (A2) – Imperfektum (imperfecto)', filter: isUpToA2Verb, tense: 'imperfecto', label: 'imperfektum (imperfecto)' },
  { id: 'verbs.vgs.futuro-simple.v1', title: 'Verb (B1) – Fremtid (futuro simple)', filter: isAllVerbs, tense: 'futuroSimple', label: 'fremtid (futuro simple)' },
  { id: 'verbs.vgs.condicional.v1', title: 'Verb (A2–B1) – Kondisjonalis', filter: isAllVerbs, tense: 'condicional', label: 'kondisjonalis' },
  { id: 'verbs.vgs.imperativo-afirmativo.v1', title: 'Verb (B1) – Imperativ (bekreftende)', filter: isAllVerbs, tense: 'imperativoAfirmativo', label: 'bekreftende imperativ' },
  { id: 'verbs.vgs.imperativo-negativo.v1', title: 'Verb (B1) – Imperativ (nektende)', filter: isAllVerbs, tense: 'imperativoNegativo', label: 'nektende imperativ' },
  { id: 'verbs.vgs.subjuntivo.v1', title: 'Verb (B1) – Presens konjunktiv (subjuntivo)', filter: isAllVerbs, tense: 'subjuntivo', label: 'presens konjunktiv (subjuntivo)' },
  { id: 'verbs.vgs.pluscuamperfecto.v1', title: 'Verb (B1) – Pluskvamperfektum', filter: isAllVerbs, tense: 'pluscuamperfecto', label: 'pluskvamperfektum' },
  { id: 'verbs.vgs.imperfecto-subjuntivo.v1', title: 'Verb (B1) – Imperfektum konjunktiv (imperfecto de subjuntivo)', filter: isAllVerbs, tense: 'imperfectoSubjuntivo', label: 'imperfektum konjunktiv (imperfecto de subjuntivo)' },
];

const builtVerbActivities = VERB_ACTIVITY_SPECS
  .map((spec) => ({
    id: spec.id,
    area: 'verbs',
    title: spec.title,
    questions: verbQuestions(spec.filter, spec.tense, spec.label),
  }))
  .filter((activity) => activity.questions.length > 0);

const catalogListeningStories = Array.isArray(catalog.listeningStories) && catalog.listeningStories.length > 0
  ? catalog.listeningStories
  : (catalog.listening ? [catalog.listening] : []);

const builtListeningActivities = catalogListeningStories
  .map((story) => {
    const questions = listeningStoryQuestions(story);
    const audio = story.audio?.startsWith('/') ? story.audio : `/${story.audio}`;
    const isLegacyPrimary = story.id === 'leo-sevilla';
    const levelPrefix = !isLegacyPrimary && story.level ? ` (${story.level})` : '';
    return {
      id: `listening.${story.id}.v1`,
      area: 'listening',
      title: `Lytting${levelPrefix} – ${story.title}`,
      audio,
      questions,
    };
  })
  .filter((activity) => activity.questions.length > 0);

const allQuestions = {
  'vocabulary.all.v1': vocabularyQuestions(),
  ...Object.fromEntries(vocabularyCategories.map((category) => [
    `vocabulary.${categorySlug(category)}.v1`,
    vocabularyCategoryQuestions(category),
  ])),
  ...Object.fromEntries([...new Set(catalog.grammar.map((item) => item.topicId))].map((topicId) => [
    `grammar.${topicId}.v1`, grammarQuestions(topicId),
  ])),
  ...Object.fromEntries(builtVerbActivities.map((activity) => [activity.id, activity.questions])),
  ...Object.fromEntries(builtListeningActivities.map((activity) => [activity.id, activity.questions])),
};

export const activities = Object.freeze([
  { id: 'vocabulary.all.v1', area: 'vocabulary', title: areas.vocabulary.title, questions: allQuestions['vocabulary.all.v1'] },
  ...vocabularyCategories.map((category) => {
    const sample = catalog.vocabulary.find((item) => item.category === category);
    const levelPrefix = sample?.level === 'A2' || sample?.level === 'B1' ? ` (${sample.level})` : '';
    return {
      id: `vocabulary.${categorySlug(category)}.v1`,
      area: 'vocabulary',
      title: `Ordforråd${levelPrefix} – ${category}`,
      questions: allQuestions[`vocabulary.${categorySlug(category)}.v1`],
    };
  }),
  ...[...new Set(catalog.grammar.map((item) => item.topicId))].map((topicId) => {
    const sample = catalog.grammar.find((item) => item.topicId === topicId);
    const levelPrefix = sample.level === 'A2' || sample.level === 'B1' ? ` (${sample.level})` : '';
    return {
      id: `grammar.${topicId}.v1`,
      area: 'grammar',
      title: `Grammatikk${levelPrefix} – ${sample.topicName}`,
      questions: allQuestions[`grammar.${topicId}.v1`],
    };
  }),
  ...builtVerbActivities,
  ...builtListeningActivities,
]);

export function listActivities() {
  return activities.map(({ id, area, title, questions, audio }) => ({ id, area, label: AREAS[area], title, questionCount: questions.length, ...(audio ? { audio } : {}) }));
}

export function getActivity(id) {
  return activities.find((activity) => activity.id === id) || null;
}

export function publicActivity(id, limit) {
  const activity = getActivity(id);
  if (!activity) return null;
  const questions = limit == null ? activity.questions : activity.questions.slice(0, limit);
  return {
    ...listActivities().find((candidate) => candidate.id === id),
    questionCount: questions.length,
    questions: questions.map(({ id: itemId, prompt, options }) => ({ id: itemId, prompt, options })),
  };
}

export function evaluateAnswer(activityId, questionId, answerId, textAnswer) {
  const activity = getActivity(activityId);
  if (!activity) return null;
  const question = activity.questions.find((item) => item.id === questionId);
  return gradeQuestionResponse(activity.area, question, answerId, textAnswer);
}

export function listeningAudioPath() {
  return catalog.listening.audio;
}
