import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFeideCanaryJournal,
  parseLivingFeideArgs,
  resolveFeideCredentials,
  selectNextBankQuestion,
  verifyStudentExportPayload,
} from '../scripts/monitoring/living-feide-helpers.mjs';

test('parseLivingFeideArgs and resolveFeideCredentials handle defaults and fallback keys', () => {
  const args = parseLivingFeideArgs(['--mode', 'local-oidc', '--target=http://127.0.0.1:3000/', '--max-answers=2']);
  assert.equal(args.target, 'http://127.0.0.1:3000');
  assert.equal(args.mode, 'local-oidc');
  assert.equal(args.maxAnswers, 2);

  assert.throws(() => parseLivingFeideArgs(['--mode', 'invalid']), /Ugyldig --mode/);

  const missing = resolveFeideCredentials({});
  assert.equal(missing.configured, false);

  const primary = resolveFeideCredentials({
    FEIDE_CANARY_USERNAME: 'andreas123elev',
    FEIDE_CANARY_PASSWORD: 'secret-password',
  });
  assert.equal(primary.configured, true);
  assert.equal(primary.source, 'FEIDE_CANARY');
  assert.equal(primary.orgName, 'Feide testbrukere');

  const fallback = resolveFeideCredentials({
    FEIDE_TEST_USERNAME: 'elev2',
    FEIDE_TEST_PASSWORD: 'pw2',
  });
  assert.equal(fallback.configured, true);
  assert.equal(fallback.source, 'FEIDE_TEST');
});

test('selectNextBankQuestion respects 20-attempt cap, prefers unanswered, and mirrors school.js firstOpenIndex', () => {
  const payloads = [
    {
      assignment: { id: 'a1', title: 'Fullført lekse', area: 'vocabulary', questionCount: 2 },
      exercise: { questions: [{ id: 'q1' }, { id: 'q2' }] },
      answers: [
        { question_id: 'q1', attempt: 1, outcome: 'correct' },
        { question_id: 'q2', attempt: 1, outcome: 'correct' },
      ],
    },
    {
      assignment: { id: 'a2', title: 'Nesten brukt opp', area: 'grammar', questionCount: 1 },
      exercise: { questions: [{ id: 'g1' }] },
      answers: [{ question_id: 'g1', attempt: 19, outcome: 'incorrect' }],
    },
    {
      assignment: { id: 'a3', title: 'Aktiv bank', area: 'verbs', questionCount: 2 },
      exercise: { questions: [{ id: 'v1' }, { id: 'v2' }] },
      answers: [{ question_id: 'v1', attempt: 2, outcome: 'correct' }],
    },
    {
      assignment: { id: 'a4', title: 'Lyttebank', area: 'listening', questionCount: 1 },
      exercise: { audio: '/audio/leo.mp3', questions: [{ id: 'l1' }] },
      answers: [{ question_id: 'l1', attempt: 1, outcome: 'incorrect' }],
    },
  ];

  const plan = selectNextBankQuestion(payloads);
  assert.equal(plan.listeningAssignmentId, 'a4');
  // Must select a3's unanswered v2 (firstOpenIndex=1) and skip a2 (attempt 19 hits safety cap 19)
  assert.equal(plan.selected?.assignmentId, 'a3');
  assert.equal(plan.selected?.questionId, 'v2');
  assert.equal(plan.selected?.isUnanswered, true);
  assert.equal(plan.lowCapacityWarning, false);

  // When only 3 attempts remain across all assignments, lowCapacityWarning triggers
  const lowPlan = selectNextBankQuestion([
    {
      assignment: { id: 'a-low', title: 'Siste rest', area: 'vocabulary', questionCount: 1 },
      exercise: { questions: [{ id: 'q1' }] },
      answers: [{ question_id: 'q1', attempt: 16, outcome: 'incorrect' }],
    },
  ]);
  assert.equal(lowPlan.remainingBankAttempts, 3);
  assert.equal(lowPlan.lowCapacityWarning, true);
  assert.equal(lowPlan.selected?.requiresRetryClick, true);
});

test('verifyStudentExportPayload enforces zero raw text and rejects forbidden fields', () => {
  const valid = verifyStudentExportPayload(
    {
      exportedAt: '2026-12-09T06:00:00Z',
      student: { id: 'u1', display_name: 'Andreas Foss' },
      learningEvents: [
        { id: 'e1', area: 'vocabulary', question_id: 'q1', outcome: 'incorrect', attempt: 1 },
      ],
    },
    'CANARY_FEIDE_RATEXT_20261209',
  );
  assert.equal(valid.eventCount, 1);

  assert.throws(
    () =>
      verifyStudentExportPayload(
        {
          student: { id: 'u1', display_name: 'Andreas Foss' },
          learningEvents: [{ id: 'e1', note: 'CANARY_FEIDE_RATEXT_20261209' }],
        },
        'CANARY_FEIDE_RATEXT_20261209',
      ),
    /råtekst-kanari/,
  );

  assert.throws(
    () =>
      verifyStudentExportPayload({
        student: { id: 'u1', display_name: 'Andreas Foss' },
        learningEvents: [{ id: 'e1', textAnswer: 'hola' }],
      }),
    /forbudt felt "textAnswer"/,
  );
});

test('buildFeideCanaryJournal redacts secrets from error messages', () => {
  const journal = buildFeideCanaryJournal({
    dateIso: '2026-12-09',
    target: 'https://app.spansk123.no',
    mode: 'feide',
    startedAt: '2026-12-09T05:30:00Z',
    ok: false,
    phaseReached: 'login',
    error: 'Login failed for secretpass999',
    secrets: ['secretpass999'],
  });
  assert.equal(journal.ok, false);
  assert.equal(journal.error.includes('secretpass999'), false);
  assert.match(journal.error, /\[REDACTED\]/);
});
