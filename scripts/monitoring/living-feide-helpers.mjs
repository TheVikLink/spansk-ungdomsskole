import { redactSecrets } from './monitoring-utils.mjs';

export const FEIDE_MAX_ATTEMPTS_PER_QUESTION = 20;
export const FEIDE_LOW_CAPACITY_THRESHOLD = 5;

/**
 * Parse CLI arguments for living-feide-student.mjs.
 * @param {readonly string[]} argv
 */
export function parseLivingFeideArgs(argv) {
  let target = 'https://app.spansk123.no';
  let mode = 'feide';
  let localAccount = 'Syntetisk elev A';
  let maxAnswers = 1;
  let stateDir = 'reports/monitoring/feide-state';
  let outDir = 'reports/monitoring';
  let captureScreenshots = true;
  let dryCheckConfig = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--target' && argv[i + 1]) target = argv[++i];
    else if (arg.startsWith('--target=')) target = arg.slice('--target='.length);
    else if (arg === '--mode' && argv[i + 1]) mode = argv[++i];
    else if (arg.startsWith('--mode=')) mode = arg.slice('--mode='.length);
    else if (arg === '--local-account' && argv[i + 1]) localAccount = argv[++i];
    else if (arg.startsWith('--local-account=')) localAccount = arg.slice('--local-account='.length);
    else if (arg === '--max-answers' && argv[i + 1]) {
      const parsed = Number.parseInt(argv[++i], 10);
      if (Number.isFinite(parsed) && parsed >= 0) maxAnswers = parsed;
    } else if (arg.startsWith('--max-answers=')) {
      const parsed = Number.parseInt(arg.slice('--max-answers='.length), 10);
      if (Number.isFinite(parsed) && parsed >= 0) maxAnswers = parsed;
    } else if (arg === '--state-dir' && argv[i + 1]) stateDir = argv[++i];
    else if (arg.startsWith('--state-dir=')) stateDir = arg.slice('--state-dir='.length);
    else if (arg === '--out-dir' && argv[i + 1]) outDir = argv[++i];
    else if (arg.startsWith('--out-dir=')) outDir = arg.slice('--out-dir='.length);
    else if (arg === '--no-screenshots') captureScreenshots = false;
    else if (arg === '--dry-check-config') dryCheckConfig = true;
  }

  const normalizedMode = mode.trim().toLowerCase();
  if (!['feide', 'local-oidc'].includes(normalizedMode)) {
    throw new Error(`Ugyldig --mode "${mode}". Forventet "feide" eller "local-oidc".`);
  }

  const parsedTarget = new URL(target);
  return {
    target: parsedTarget.origin,
    mode: normalizedMode,
    localAccount,
    maxAnswers,
    stateDir,
    outDir,
    captureScreenshots,
    dryCheckConfig,
  };
}

/**
 * Resolve Feide test student credentials from environment variables.
 * @param {Record<string, string | undefined>} [env]
 */
export function resolveFeideCredentials(env = process.env) {
  const canaryUser = env.FEIDE_CANARY_USERNAME?.trim();
  const canaryPass = env.FEIDE_CANARY_PASSWORD?.trim();
  const orgName = env.FEIDE_CANARY_ORG?.trim() || 'Feide testbrukere';
  const schoolName = env.FEIDE_CANARY_SCHOOL?.trim() || '';

  if (canaryUser && canaryPass) {
    return {
      configured: true,
      username: canaryUser,
      password: canaryPass,
      orgName,
      schoolName,
      source: 'FEIDE_CANARY',
    };
  }

  const testUser = env.FEIDE_TEST_USERNAME?.trim();
  const testPass = env.FEIDE_TEST_PASSWORD?.trim();
  if (testUser && testPass) {
    return {
      configured: true,
      username: testUser,
      password: testPass,
      orgName,
      schoolName,
      source: 'FEIDE_TEST',
    };
  }

  return {
    configured: false,
    orgName,
    schoolName,
    source: null,
  };
}

/**
 * Inspect all published assignment details for the student and choose the best
 * UI-answerable question without ever exceeding server/app.js's 20-attempt cap.
 *
 * UI rules in server/public/school.js:
 * - Unanswered questions (attempt === 0) are directly opened in openAssignment().
 * - Previously incorrect questions can be retried via "Øv igjen på feil svar".
 * - Fully answered assignments with all correct answers open "Leksen er gjennomført".
 *
 * @param {Array<{
 *   assignment: { id: string; title: string; area: string; questionCount: number };
 *   exercise: { audio?: string | null; questions: Array<{ id: string; prompt: string; options?: Array<{ id: string; text: string }> }> };
 *   answers: Array<{ question_id: string; attempt: number; outcome: string }>;
 * }>} assignmentPayloads
 * @param {{ maxAttempts?: number; safetyBuffer?: number }} [opts]
 */
export function selectNextBankQuestion(
  assignmentPayloads = [],
  { maxAttempts = FEIDE_MAX_ATTEMPTS_PER_QUESTION, safetyBuffer = 1 } = {},
) {
  const cap = Math.max(1, maxAttempts - safetyBuffer);
  const candidates = [];
  let remainingBankAttempts = 0;
  let totalQuestions = 0;
  let listeningAssignmentId = null;

  for (const item of assignmentPayloads) {
    const questions = item?.exercise?.questions || [];
    const answerMap = new Map();
    for (const ans of item?.answers || []) {
      answerMap.set(ans.question_id, ans);
    }

    if (item?.assignment?.area === 'listening' && item?.exercise?.audio && !listeningAssignmentId) {
      listeningAssignmentId = item.assignment.id;
    }

    totalQuestions += questions.length;
    // Mirror server/public/school.js openAssignment() exact question targeting:
    // First question that is either unanswered or currently incorrect.
    const firstOpenIndex = questions.findIndex((q) => {
      const prior = answerMap.get(q.id);
      return !prior || prior.outcome !== 'correct';
    });
    if (firstOpenIndex < 0) continue;

    const q = questions[firstOpenIndex];
    const prior = answerMap.get(q.id);
    const attempt = Number.isFinite(prior?.attempt) ? prior.attempt : 0;
    const outcome = prior?.outcome || null;
    const requiresRetryClick = answerMap.size === questions.length;
    const remainingForQuestion = Math.max(0, cap - attempt);
    remainingBankAttempts += remainingForQuestion;

    if (attempt < cap) {
      candidates.push({
        assignmentId: item.assignment.id,
        assignmentTitle: item.assignment.title,
        area: item.assignment.area,
        questionId: q.id,
        questionIndex: firstOpenIndex,
        attempt,
        outcome,
        isUnanswered: attempt === 0,
        requiresRetryClick,
      });
    }
  }

  // Prefer unanswered questions first, then lowest attempt count, preferring written-capable areas.
  candidates.sort((a, b) => {
    if (a.isUnanswered !== b.isUnanswered) return a.isUnanswered ? -1 : 1;
    if (a.attempt !== b.attempt) return a.attempt - b.attempt;
    const aTyping = a.area !== 'listening' ? 0 : 1;
    const bTyping = b.area !== 'listening' ? 0 : 1;
    return aTyping - bTyping;
  });

  const selected = candidates[0] || null;
  const lowCapacityWarning = totalQuestions > 0 && remainingBankAttempts < FEIDE_LOW_CAPACITY_THRESHOLD;

  return {
    selected,
    uiAnswerableCount: candidates.length,
    totalQuestions,
    remainingBankAttempts,
    lowCapacityWarning,
    listeningAssignmentId,
  };
}

/**
 * Inspect downloaded /api/me/export payload to verify strict data minimization (zero raw text).
 */
export function verifyStudentExportPayload(payload, rawTextCanary = '') {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Elevdataeksport returnerte ikke et gyldig JSON-objekt');
  }
  if (!payload.student?.id || !payload.student?.display_name) {
    throw new Error('Elevdataeksport mangler forventet student-profil');
  }
  if (!Array.isArray(payload.learningEvents)) {
    throw new Error('Elevdataeksport mangler learningEvents-liste');
  }
  const serialized = JSON.stringify(payload);
  if (rawTextCanary && serialized.includes(rawTextCanary)) {
    throw new Error('KRITISK PERSONVERNFEIL: råtekst-kanari funnet i /api/me/export');
  }
  const forbiddenKeys = ['rawAnswer', 'textAnswer', 'freeText', 'raw_answer', 'text_answer', 'audio', 'recording'];
  for (const evt of payload.learningEvents) {
    if (!evt || typeof evt !== 'object') continue;
    for (const key of forbiddenKeys) {
      if (Object.prototype.hasOwnProperty.call(evt, key)) {
        throw new Error(`KRITISK PERSONVERNFEIL: forbudt felt "${key}" funnet i learningEvents`);
      }
    }
  }
  return {
    eventCount: payload.learningEvents.length,
    studentName: payload.student.display_name,
  };
}

/**
 * Build daily Feide canary journal written to reports/monitoring/.
 */
export function buildFeideCanaryJournal({
  dateIso,
  target,
  mode,
  startedAt,
  ok,
  phaseReached = 'init',
  healthzOk = false,
  unauthSession401 = false,
  loginVerified = false,
  practiceCoexistenceVerified = false,
  assignmentsVisible = 0,
  listeningAudioVerified = false,
  answersSubmitted = 0,
  remainingBankAttempts = null,
  lowCapacityWarning = false,
  exportVerified = false,
  exportEventCount = 0,
  rawTextLeakFree = false,
  logoutVerified = false,
  postLogout401 = false,
  screenshots = [],
  error = null,
  secrets = [],
}) {
  return {
    kind: 'living-feide-student',
    date: dateIso,
    startedAt,
    finishedAt: new Date().toISOString(),
    target,
    mode,
    ok: Boolean(ok),
    phaseReached,
    healthzOk: Boolean(healthzOk),
    unauthSession401: Boolean(unauthSession401),
    loginVerified: Boolean(loginVerified),
    practiceCoexistenceVerified: Boolean(practiceCoexistenceVerified),
    assignmentsVisible,
    listeningAudioVerified: Boolean(listeningAudioVerified),
    answersSubmitted,
    remainingBankAttempts,
    lowCapacityWarning: Boolean(lowCapacityWarning),
    exportVerified: Boolean(exportVerified),
    exportEventCount,
    rawTextLeakFree: Boolean(rawTextLeakFree),
    logoutVerified: Boolean(logoutVerified),
    postLogout401: Boolean(postLogout401),
    screenshots,
    error: error ? redactSecrets(String(error), secrets) : null,
  };
}
