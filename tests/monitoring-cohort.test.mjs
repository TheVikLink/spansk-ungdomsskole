import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyConsoleError,
  classifyNetworkFailure,
  redactSecrets,
  sanitizeUrl,
} from '../scripts/monitoring/monitoring-utils.mjs';
import {
  LOCAL_PERSONA_IDS,
  assertLocalPersonaProgress,
  buildLocalCohortJournal,
  buildStorageStateForOrigin,
  parseLocalCohortArgs,
  selectLocalPersonasForRun,
  summarizeLocalStorageMetrics,
} from '../scripts/monitoring/living-local-cohort-helpers.mjs';

test('parseLocalCohortArgs validates options and rejects unknown persona', () => {
  const defaults = parseLocalCohortArgs([]);
  assert.equal(defaults.target, 'https://www.spansk123.no');
  assert.equal(defaults.persona, 'all');
  assert.equal(defaults.forceAll, false);

  const custom = parseLocalCohortArgs([
    '--target=http://127.0.0.1:4123/',
    '--persona',
    'vgs-eksamen',
    '--force-all',
    '--no-screenshots',
    '--max-exercises=5',
  ]);
  assert.equal(custom.target, 'http://127.0.0.1:4123');
  assert.equal(custom.persona, 'vgs-eksamen');
  assert.equal(custom.forceAll, true);
  assert.equal(custom.captureScreenshots, false);
  assert.equal(custom.maxExercises, 5);

  assert.throws(() => parseLocalCohortArgs(['--persona', 'finnes-ikke']), /Ugyldig --persona/);
});

test('selectLocalPersonasForRun schedules ukentlig-retur only on Mondays UTC unless forced or explicit', () => {
  const tuesday = new Date('2026-12-08T06:00:00Z'); // Tuesday
  const monday = new Date('2026-12-07T06:00:00Z'); // Monday

  const tuePlan = selectLocalPersonasForRun({ persona: 'all', forceAll: false, now: tuesday });
  assert.equal(tuePlan.length, LOCAL_PERSONA_IDS.length);
  assert.equal(tuePlan.find((p) => p.spec.id === 'ukentlig-retur').shouldRun, false);
  assert.equal(tuePlan.find((p) => p.spec.id === 'ungdomsskole-daglig').shouldRun, true);

  const monPlan = selectLocalPersonasForRun({ persona: 'all', forceAll: false, now: monday });
  assert.equal(monPlan.find((p) => p.spec.id === 'ukentlig-retur').shouldRun, true);

  const forcedPlan = selectLocalPersonasForRun({ persona: 'all', forceAll: true, now: tuesday });
  assert.equal(forcedPlan.find((p) => p.spec.id === 'ukentlig-retur').shouldRun, true);

  const explicitPlan = selectLocalPersonasForRun({ persona: 'ukentlig-retur', forceAll: false, now: tuesday });
  assert.equal(explicitPlan.length, 1);
  assert.equal(explicitPlan[0].shouldRun, true);
});

test('buildStorageStateForOrigin rebinds persisted localStorage entries to any target origin', () => {
  const state = buildStorageStateForOrigin('http://127.0.0.1:9999', {
    entries: [
      { name: 'spansk123_studentName', value: 'QA Elev' },
      { name: 'spansk123_practiceLevel', value: 'vgs2' },
    ],
  });
  assert.deepEqual(state, {
    cookies: [],
    origins: [
      {
        origin: 'http://127.0.0.1:9999',
        localStorage: [
          { name: 'spansk123_studentName', value: 'QA Elev' },
          { name: 'spansk123_practiceLevel', value: 'vgs2' },
        ],
      },
    ],
  });
  assert.equal(buildStorageStateForOrigin('https://www.spansk123.no', null), undefined);
});

test('summarizeLocalStorageMetrics and assertLocalPersonaProgress guard against false-green runs', () => {
  const metrics = summarizeLocalStorageMetrics([
    { name: 'spansk123_studentName', value: 'QA Ungdomsskole Daglig' },
    {
      name: 'spansk123_learningProgress_v1',
      value: JSON.stringify({
        schemaVersion: 1,
        wordProgress: { 'core.hola': { noToEs: { strength: 1 } } },
        skillProgress: {},
      }),
    },
    { name: 'spansk123_exam_drafts_v1', value: JSON.stringify({ 'vgs-2': 'Hola' }) },
  ]);
  assert.equal(metrics.studentName, 'QA Ungdomsskole Daglig');
  assert.equal(metrics.wordProgressCount, 1);
  assert.equal(metrics.examDraftCount, 1);

  assert.doesNotThrow(() =>
    assertLocalPersonaProgress({
      personaId: 'ungdomsskole-daglig',
      exercisesAttempted: 2,
      afterMetrics: metrics,
    }),
  );

  assert.throws(
    () =>
      assertLocalPersonaProgress({
        personaId: 'ungdomsskole-daglig',
        exercisesAttempted: 0,
        afterMetrics: metrics,
      }),
    /falsk-grønn/,
  );

  assert.throws(
    () =>
      assertLocalPersonaProgress({
        personaId: 'backup-migrering',
        exercisesAttempted: 2,
        afterMetrics: metrics,
        details: { roundTripVerified: false },
      }),
    /eksport, sletting og import/,
  );
});

test('monitoring-utils sanitizes auth URLs, redacts secrets, and classifies network/console errors', () => {
  assert.equal(
    sanitizeUrl('https://app.spansk123.no/auth/callback?code=abc123&state=xyz&view=assignments'),
    'https://app.spansk123.no/auth/callback?code=REDACTED&state=REDACTED&view=assignments',
  );
  assert.equal(
    redactSecrets('Error token=my%20secret raw=my secret', ['my secret']),
    'Error token=[REDACTED] raw=[REDACTED]',
  );
  assert.equal(
    classifyNetworkFailure({
      url: 'https://app.spansk123.no/api/session',
      status: 401,
      targetOrigin: 'https://app.spansk123.no',
      allowUnauthSession401: true,
    }).isFailure,
    false,
  );
  assert.equal(
    classifyNetworkFailure({
      url: 'https://www.spansk123.no/audio/ord/hola.mp3',
      status: 404,
      targetOrigin: 'https://www.spansk123.no',
    }).isFailure,
    true,
  );
  assert.equal(
    classifyConsoleError({
      text: 'Failed to load resource: the server responded with a status of 401 (Unauthorized)',
      allowUnauthSession401: true,
    }).isFailure,
    false,
  );

  const journal = buildLocalCohortJournal({
    dateIso: '2026-12-09',
    target: 'https://www.spansk123.no',
    startedAt: '2026-12-09T06:00:00Z',
    appBuild: 'abc123',
    personas: [
      { id: 'ungdomsskole-daglig', ok: true, skipped: false },
      { id: 'ukentlig-retur', ok: true, skipped: true },
    ],
  });
  assert.equal(journal.ok, true);
  assert.deepEqual(journal.summary, { total: 2, ran: 1, passed: 1, failed: 0, skipped: 1 });
});
