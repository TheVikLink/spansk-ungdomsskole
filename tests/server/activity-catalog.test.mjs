import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { activities, evaluateAnswer, evaluateSnapshot, getActivity, getSchoolContentAudioPath, listActivities, publicActivity, publicActivitySnapshot, snapshotActivity, verifyActivitySnapshot } from '../../server/activity-catalog.js';

test('teacher catalog has working content-backed homework in all four requested areas', async () => {
  for (const area of ['vocabulary', 'grammar', 'verbs', 'listening']) {
    const match = activities.find((activity) => activity.area === area);
    assert.ok(match, `missing ${area}`);
    assert.ok(match.questions.length > 0);
    assert.ok(match.questions.every((question) => question.id && question.prompt && question.options.length >= 2));
  }
  assert.equal(listActivities().find((activity) => activity.area === 'listening').questionCount, 3);
  const audio = new URL(listActivities().find((activity) => activity.area === 'listening').audio, 'http://localhost');
  const audioFilename = audio.pathname.split('/').at(-1);
  const audioPath = getSchoolContentAudioPath(audioFilename);
  assert.ok(audioPath);
  await access(audioPath);
  const bytes = await readFile(audioPath);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), audioFilename.slice(0, -4), 'the immutable media URL is content-addressed');
  assert.equal(getSchoolContentAudioPath('../secret.wav'), null);
});

test('student receives prompts and options but no answer key; server grades valid choices', () => {
  for (const activity of activities) {
    const view = publicActivity(activity.id);
    assert.equal('correctOptionId' in view, false);
    assert.equal('explanation' in view.questions[0], false);
    const question = activity.questions[0];
    assert.deepEqual(evaluateAnswer(activity.id, question.id, question.correctOptionId), { outcome: 'correct', explanation: question.explanation });
    const wrong = question.options.find((option) => option.id !== question.correctOptionId);
    assert.equal(evaluateAnswer(activity.id, question.id, wrong.id).outcome, 'incorrect');
    assert.equal(evaluateAnswer(activity.id, question.id, 'fabricated'), null);
  }
  assert.equal(getActivity('not-in-catalog'), null);
});

test('published activity snapshots are detached, content-addressed, private, and independently gradable', () => {
  const activity = getActivity('vocabulary.all.v1');
  const original = structuredClone(activity);
  const published = snapshotActivity(activity);
  assert.match(published.contentVersion, /^sha256:[a-f0-9]{64}$/u);
  assert.equal(verifyActivitySnapshot(published.snapshot, published.contentVersion), true);

  const currentRelease = structuredClone(activity);
  currentRelease.title = `${currentRelease.title} – ny utgave`;
  currentRelease.questions[0].prompt = 'Ny prompt';
  currentRelease.questions[0].correctOptionId = currentRelease.questions[0].options.find((item) => item.id !== currentRelease.questions[0].correctOptionId).id;
  assert.notEqual(snapshotActivity(currentRelease).contentVersion, published.contentVersion);

  const publicQuestion = publicActivitySnapshot(published.snapshot, 1).questions[0];
  assert.equal(publicQuestion.prompt, original.questions[0].prompt);
  assert.equal('correctOptionId' in publicQuestion, false);
  assert.equal('explanation' in publicQuestion, false);
  assert.deepEqual(evaluateSnapshot(published.snapshot, original.questions[0].id, original.questions[0].correctOptionId), {
    outcome: 'correct', explanation: original.questions[0].explanation,
  });
  assert.equal(evaluateSnapshot(published.snapshot, original.questions[0].id, 'fabricated'), null);

  published.snapshot.questions[0].prompt = 'Korruptet etter lagring';
  assert.equal(verifyActivitySnapshot(published.snapshot, published.contentVersion), false);
  Object.assign(activity, original);
});

test('category-specific vocabulary activities and in-memory textAnswer grading work without exposing answer keys', () => {
  const family = getActivity('vocabulary.familie.v1');
  assert.ok(family, 'expected category activity vocabulary.familie.v1');
  assert.ok(family.questions.length >= 5);

  const published = snapshotActivity(family, 3);
  const q = family.questions[0];
  const correctText = q.options.find((opt) => opt.id === q.correctOptionId).text;

  // Exact typed Spanish answer
  const exact = evaluateSnapshot(published.snapshot, q.id, undefined, correctText);
  assert.equal(exact?.outcome, 'correct');

  // Bare noun without article is accepted for vocabulary
  const bare = correctText.replace(/^(?:el|la|los|las|un|una)\s+/iu, '').trim();
  if (bare !== correctText) {
    assert.equal(evaluateSnapshot(published.snapshot, q.id, undefined, bare)?.outcome, 'correct');
  }

  // Empty or whitespace textAnswer is rejected
  assert.equal(evaluateSnapshot(published.snapshot, q.id, undefined, '   '), null);

  // Listening exercises require option selection, not free text
  const listening = snapshotActivity(getActivity('listening.leo-sevilla.v1'));
  assert.equal(evaluateSnapshot(listening.snapshot, listening.snapshot.questions[0].id, undefined, 'Sevilla'), null);
});

test('keeps A0-A1 middle-school verb catalog shielded from VGS A2-B1 verbs while exposing VGS verb activities', () => {
  const baseVerbs = getActivity('verbs.present.v1');
  assert.ok(baseVerbs, 'expected verbs.present.v1');
  assert.equal(baseVerbs.questions.some((q) => /levantarse|seguir|proteger/i.test(q.prompt)), false);

  const vgsPresent = getActivity('verbs.vgs.present.v1');
  const vgsIndefinido = getActivity('verbs.vgs.indefinido.v1');
  assert.ok(vgsPresent && vgsPresent.questions.length > 0);
  assert.ok(vgsIndefinido && vgsIndefinido.questions.length > 0);
  assert.ok(vgsPresent.questions.some((q) => /levantarse/i.test(q.prompt)));
  const q0 = vgsIndefinido.questions[0];
  assert.equal(evaluateAnswer('verbs.vgs.indefinido.v1', q0.id, q0.correctOptionId)?.outcome, 'correct');

  const baseVocab = getActivity('vocabulary.all.v1');
  assert.ok(baseVocab && baseVocab.questions.length > 0 && baseVocab.questions.length <= 1000);
  assert.equal(baseVocab.questions.some((q) => /bærekraft|klimaendring|kunstig intelligens/i.test(q.prompt)), false);

  const vgsTech = getActivity('vocabulary.teknologi-medier.v1');
  const vgsHousing = getActivity('vocabulary.hverdagsliv-bolig.v1');
  const vgsTravel = getActivity('vocabulary.reise-transport.v1');
  const vgsRelations = getActivity('vocabulary.folelser-relasjoner.v1');
  const vgsClimate = getActivity('vocabulary.klima-miljo.v1');
  assert.ok(vgsTech && vgsTech.title.includes('(A2)') && vgsTech.questions.length >= 30);
  assert.ok(vgsHousing && vgsHousing.title.includes('(A2)') && vgsHousing.questions.length === 34);
  assert.ok(vgsTravel && vgsTravel.title.includes('(A2)') && vgsTravel.questions.length === 34);
  assert.ok(vgsRelations && vgsRelations.title.includes('(A2)') && vgsRelations.questions.length === 34);
  assert.equal(baseVocab.questions.some((q) => /husleie|vandrerhjem|tålmodighet/i.test(q.prompt)), false);
  assert.ok(vgsClimate && vgsClimate.title.includes('(B1)') && vgsClimate.questions.length >= 30);
  const c0 = vgsClimate.questions[0];
  assert.equal(evaluateAnswer('vocabulary.klima-miljo.v1', c0.id, c0.correctOptionId)?.outcome, 'correct');
});

test('exposes all 13 active verb tenses and all 9 local listening stories (A0–B1) with immutable audio', async () => {
  const expectedVerbIds = [
    'verbs.present.v1',
    'verbs.a1.futuro.v1',
    'verbs.a1.perfecto.v1',
    'verbs.a1.gerundio.v1',
    'verbs.vgs.present.v1',
    'verbs.vgs.indefinido.v1',
    'verbs.vgs.imperfecto.v1',
    'verbs.vgs.futuro-simple.v1',
    'verbs.vgs.condicional.v1',
    'verbs.vgs.imperativo-afirmativo.v1',
    'verbs.vgs.imperativo-negativo.v1',
    'verbs.vgs.subjuntivo.v1',
    'verbs.vgs.pluscuamperfecto.v1',
    'verbs.vgs.imperfecto-subjuntivo.v1',
  ];

  for (const id of expectedVerbIds) {
    const activity = getActivity(id);
    assert.ok(activity, `missing verb activity ${id}`);
    assert.ok(activity.questions.length >= 90 && activity.questions.length <= 1000, `unexpected count for ${id}: ${activity.questions.length}`);
    const published = snapshotActivity(activity, 5);
    assert.equal(verifyActivitySnapshot(published.snapshot, published.contentVersion), true);
    const pub = publicActivitySnapshot(published.snapshot);
    assert.equal(pub.questions.every((q) => !('acceptedAnswers' in q) && !('correctOptionId' in q)), true);
    const first = published.snapshot.questions[0];
    const correctText = first.options.find((opt) => opt.id === first.correctOptionId).text;
    assert.equal(evaluateSnapshot(published.snapshot, first.id, undefined, correctText)?.outcome, 'correct');
  }

  // Live imperfecto de subjuntivo activity accepts both -ra and -se variants without leaking acceptedAnswers
  const impSubjActivity = getActivity('verbs.vgs.imperfecto-subjuntivo.v1');
  const tenerQ = impSubjActivity.questions.find((q) => q.prompt.includes('«tener»') && q.prompt.endsWith(': yo'));
  assert.ok(tenerQ, 'expected tener yo in verbs.vgs.imperfecto-subjuntivo.v1');
  assert.equal(evaluateAnswer('verbs.vgs.imperfecto-subjuntivo.v1', tenerQ.id, undefined, 'tuviera')?.outcome, 'correct');
  assert.equal(evaluateAnswer('verbs.vgs.imperfecto-subjuntivo.v1', tenerQ.id, undefined, 'tuviese')?.outcome, 'correct');
  const proponerQ = impSubjActivity.questions.find((q) => q.prompt.includes('«proponer»') && q.prompt.endsWith(': nosotros / nosotras'));
  assert.ok(proponerQ, 'expected new B1 verb proponer in verbs.vgs.imperfecto-subjuntivo.v1');
  assert.equal(evaluateAnswer('verbs.vgs.imperfecto-subjuntivo.v1', proponerQ.id, undefined, 'propusiéramos')?.outcome, 'correct');
  assert.equal(evaluateAnswer('verbs.vgs.imperfecto-subjuntivo.v1', proponerQ.id, undefined, 'propusiésemos')?.outcome, 'correct');

  // A2 imperfecto stays shielded from B1-only verbs, while B1 subjuntivo includes both core and B1 verbs
  const imperfecto = getActivity('verbs.vgs.imperfecto.v1');
  assert.equal(imperfecto.questions.some((q) => /desarrollar|proteger/i.test(q.prompt)), false);
  assert.equal(imperfecto.questions.some((q) => /levantarse/i.test(q.prompt)), true);
  assert.equal(imperfecto.questions.some((q) => /hablar/i.test(q.prompt)), true);

  const subjuntivo = getActivity('verbs.vgs.subjuntivo.v1');
  assert.equal(subjuntivo.questions.some((q) => /proteger/i.test(q.prompt)), true);
  assert.equal(subjuntivo.questions.some((q) => /tener/i.test(q.prompt)), true);

  // Expanded A2/B1 grammar depth, neutralLo, and B1 grammar topics are exposed in Feide
  for (const grammarId of [
    'grammar.porPara.v1',
    'grammar.neutralLo.v1',
    'grammar.indicativoVsSubjuntivo.v1',
    'grammar.pasivaSeImpersonal.v1',
    'grammar.perifrasisVerbales.v1',
  ]) {
    const g = getActivity(grammarId);
    assert.ok(g, `missing grammar activity ${grammarId}`);
    assert.ok(g.questions.length >= 18, `expected >= 18 questions for ${grammarId}, got ${g.questions.length}`);
  }
  assert.ok(getActivity('verbs.vgs.condicional.v1')?.title.includes('(A2–B1)'));

  // Imperatives use tú/usted/vosotros/ustedes and never yo/nosotros
  const impAf = getActivity('verbs.vgs.imperativo-afirmativo.v1');
  assert.equal(impAf.questions.some((q) => /: yo\b|: nosotros/i.test(q.prompt)), false);
  assert.equal(impAf.questions.some((q) => /: usted\b/i.test(q.prompt)), true);

  // Snapshot acceptedAnswers allows valid morphological variants (e.g. -ra and -se) without leaking them
  const variantSnapshot = snapshotActivity({
    id: 'verbs.vgs.imperfecto-subjuntivo.test',
    area: 'verbs',
    title: 'Test imperfektum konjunktiv',
    questions: [{
      id: 'q1',
      prompt: 'Bøy «tener» i imperfektum konjunktiv: yo',
      options: [
        { id: 'tuviera', text: 'tuviera' },
        { id: 'tengo', text: 'tengo' },
      ],
      correctOptionId: 'tuviera',
      acceptedAnswers: ['tuviera', 'tuviese'],
      explanation: 'yo tuviera (å ha).',
    }],
  });
  assert.equal(verifyActivitySnapshot(variantSnapshot.snapshot, variantSnapshot.contentVersion), true);
  assert.equal('acceptedAnswers' in publicActivitySnapshot(variantSnapshot.snapshot).questions[0], false);
  assert.equal(evaluateSnapshot(variantSnapshot.snapshot, 'q1', undefined, 'tuviera')?.outcome, 'correct');
  assert.equal(evaluateSnapshot(variantSnapshot.snapshot, 'q1', undefined, 'tuviese')?.outcome, 'correct');

  // All 9 local listening stories across A0–B1 are exposed with verified content-addressed audio files
  const expectedListeningIds = [
    'listening.leo-sevilla.v1',
    'listening.carmen-madrid-a0.v1',
    'listening.mateo-puebla-a0.v1',
    'listening.diego-cartagena-a1.v1',
    'listening.ines-valparaiso-a1.v1',
    'listening.sofia-bilbao-a2.v1',
    'listening.andres-guadalajara-b1.v1',
    'listening.clara-granada-b1.v1',
    'listening.tomas-buenos-aires-b1.v1',
  ];

  const listeningActivities = listActivities().filter((activity) => activity.area === 'listening');
  assert.equal(listeningActivities[0].id, 'listening.leo-sevilla.v1');
  assert.equal(listeningActivities.length, expectedListeningIds.length);

  for (const id of expectedListeningIds) {
    const activity = getActivity(id);
    assert.ok(activity, `missing listening activity ${id}`);
    assert.ok(activity.audio && activity.audio.startsWith('/audio/school-content/'));
    const filename = activity.audio.split('/').at(-1);
    const diskPath = getSchoolContentAudioPath(filename);
    assert.ok(diskPath, `invalid media filename for ${id}`);
    await access(diskPath);
    const bytes = await readFile(diskPath);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), filename.slice(0, -4), `hash mismatch for ${id}`);
    const published = snapshotActivity(activity);
    const q0 = published.snapshot.questions[0];
    assert.equal(evaluateSnapshot(published.snapshot, q0.id, q0.correctOptionId)?.outcome, 'correct');
    assert.equal(evaluateSnapshot(published.snapshot, q0.id, undefined, 'fritekst'), null);
  }
});
