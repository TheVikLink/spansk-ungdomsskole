import { redactSecrets } from './monitoring-utils.mjs';

export const LOCAL_PERSONA_IDS = Object.freeze([
  'ungdomsskole-daglig',
  'vgs-eksamen',
  'ukentlig-retur',
  'mobil-kaos',
  'backup-migrering',
  'laerer-uten-feide',
]);

const VALID_PERSONA_SET = new Set(LOCAL_PERSONA_IDS);

export const LOCAL_PERSONA_SPECS = Object.freeze([
  {
    id: 'ungdomsskole-daglig',
    displayName: 'QA Ungdomsskole Daglig',
    track: 'a1',
    viewport: { width: 1366, height: 768 },
    viewportLabel: 'desktop',
    frequency: 'daily',
    description: '8.–10. trinn med daglig Dagens quiz, Gloser (SM-2), Verb, Grammatikk og Min fremgang',
  },
  {
    id: 'vgs-eksamen',
    displayName: 'QA VGS Eksamen',
    track: 'a1',
    viewport: { width: 1366, height: 768 },
    viewportLabel: 'desktop',
    frequency: 'daily',
    description: 'Quiz, verb, lytting og eksamensøkt via /eksamen/?spor=vgs-2 til Spanskeksamen.no med vedvarende eksamenskladd',
  },
  {
    id: 'ukentlig-retur',
    displayName: 'QA Ukentlig Retur',
    track: 'a0',
    viewport: { width: 1366, height: 768 },
    viewportLabel: 'desktop',
    frequency: 'monday',
    description: 'Mandagsretur etter 7 ekte dager (forfalte SM-2-repetisjoner og utløpt Kapittel-QR-fokus)',
  },
  {
    id: 'mobil-kaos',
    displayName: 'QA Mobil Kaos',
    track: 'a0',
    viewport: { width: 390, height: 844 },
    viewportLabel: 'mobile',
    frequency: 'daily',
    description: 'Mobil 390px kaos med feilsvar, tomt Enter, spam-klikk, reload midt i økt og layoutvakt',
  },
  {
    id: 'backup-migrering',
    displayName: 'QA Backup Migrering',
    track: 'a1',
    viewport: { width: 390, height: 844 },
    viewportLabel: 'mobile',
    frequency: 'daily',
    description: 'Ekte spansk123_export_v1 nedlasting, sletting, gjenoppretting og bakoverkompatibel arkivimport',
  },
  {
    id: 'laerer-uten-feide',
    displayName: 'QA Lærer Uten Feide',
    track: 'a1',
    viewport: { width: 1366, height: 768 },
    viewportLabel: 'desktop',
    frequency: 'daily',
    description: 'Kapittel-QR-bygger på /laerer/, elevforhåndsvisning, /undervisning/ Tavlemodus, elevside og lyd/PDF',
  },
]);

/**
 * Parse CLI arguments for living-local-cohort.mjs.
 * @param {readonly string[]} argv
 */
export function parseLocalCohortArgs(argv) {
  let target = 'https://www.spansk123.no';
  let persona = 'all';
  let forceAll = false;
  let maxExercises = 3;
  let stateDir = 'reports/monitoring/state';
  let outDir = 'reports/monitoring';
  let legacyExportPath = 'tests/fixtures/legacy-export-v1.json';
  let captureScreenshots = true;
  let dryCheckConfig = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--target' && argv[i + 1]) target = argv[++i];
    else if (arg.startsWith('--target=')) target = arg.slice('--target='.length);
    else if (arg === '--persona' && argv[i + 1]) persona = argv[++i];
    else if (arg.startsWith('--persona=')) persona = arg.slice('--persona='.length);
    else if (arg === '--force-all') forceAll = true;
    else if (arg === '--max-exercises' && argv[i + 1]) {
      const parsed = Number.parseInt(argv[++i], 10);
      if (Number.isFinite(parsed) && parsed > 0) maxExercises = parsed;
    } else if (arg.startsWith('--max-exercises=')) {
      const parsed = Number.parseInt(arg.slice('--max-exercises='.length), 10);
      if (Number.isFinite(parsed) && parsed > 0) maxExercises = parsed;
    } else if (arg === '--state-dir' && argv[i + 1]) stateDir = argv[++i];
    else if (arg.startsWith('--state-dir=')) stateDir = arg.slice('--state-dir='.length);
    else if (arg === '--out-dir' && argv[i + 1]) outDir = argv[++i];
    else if (arg.startsWith('--out-dir=')) outDir = arg.slice('--out-dir='.length);
    else if (arg === '--legacy-export' && argv[i + 1]) legacyExportPath = argv[++i];
    else if (arg.startsWith('--legacy-export=')) legacyExportPath = arg.slice('--legacy-export='.length);
    else if (arg === '--no-screenshots') captureScreenshots = false;
    else if (arg === '--dry-check-config') dryCheckConfig = true;
  }

  const normalizedPersona = persona.trim().toLowerCase();
  if (normalizedPersona !== 'all' && !VALID_PERSONA_SET.has(normalizedPersona)) {
    throw new Error(
      `Ugyldig --persona "${persona}". Forventet "all" eller en av: ${LOCAL_PERSONA_IDS.join(', ')}.`,
    );
  }

  const parsedTarget = new URL(target);
  return {
    target: parsedTarget.origin,
    persona: normalizedPersona,
    forceAll,
    maxExercises,
    stateDir,
    outDir,
    legacyExportPath,
    captureScreenshots,
    dryCheckConfig,
  };
}

/**
 * Determine which personas should run on a given UTC date.
 * Monday-only personas (ukentlig-retur) are skipped Tue–Sun unless forceAll or explicitly selected.
 */
export function selectLocalPersonasForRun({ persona = 'all', forceAll = false, now = new Date() } = {}) {
  const isMondayUtc = now.getUTCDay() === 1;
  const list = persona === 'all'
    ? LOCAL_PERSONA_SPECS
    : LOCAL_PERSONA_SPECS.filter((spec) => spec.id === persona);

  return list.map((spec) => {
    const explicitlyRequested = persona === spec.id;
    const shouldRun = spec.frequency === 'daily' || forceAll || explicitlyRequested || isMondayUtc;
    return {
      spec,
      shouldRun,
      skipReason: shouldRun ? null : 'Kjører på mandager (UTC) eller med --force-all',
    };
  });
}

/**
 * Build a portable Playwright storageState object bound to the current target origin
 * from a persisted localStorage snapshot.
 */
export function buildStorageStateForOrigin(targetOrigin, savedSnapshot) {
  const entries = Array.isArray(savedSnapshot?.entries)
    ? savedSnapshot.entries.filter(
      (item) => item && typeof item.name === 'string' && typeof item.value === 'string',
    )
    : [];
  if (entries.length === 0) return undefined;
  return {
    cookies: [],
    origins: [
      {
        origin: targetOrigin,
        localStorage: entries.map(({ name, value }) => ({ name, value })),
      },
    ],
  };
}

/**
 * Summarize key progress counters from a raw localStorage entry list.
 */
export function summarizeLocalStorageMetrics(entries = []) {
  const map = new Map();
  for (const item of entries) {
    if (item && typeof item.name === 'string') map.set(item.name, item.value);
  }
  const safeParse = (key) => {
    try {
      const raw = map.get(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const learning = safeParse('spansk123_learningProgress_v1');
  const diagnosis = safeParse('spansk123_diagnosis_v2') || safeParse('spansk123_diagnosis_v1');
  const examDrafts = safeParse('spansk123_exam_drafts_v1');
  const teacherFocus = safeParse('spansk123_teacherFocus_v1');
  const history = safeParse('spansk123_practiceHistory_v1') || safeParse('practiceHistory');

  const wordKeys = learning?.wordProgress && typeof learning.wordProgress === 'object'
    ? Object.keys(learning.wordProgress).length
    : 0;
  const skillKeys = learning?.skillProgress && typeof learning.skillProgress === 'object'
    ? Object.keys(learning.skillProgress).length
    : 0;
  const examDraftKeys = examDrafts && typeof examDrafts === 'object'
    ? Object.keys(examDrafts).length
    : 0;

  return {
    studentName: map.get('spansk123_studentName') || null,
    practiceLevel: map.get('spansk123_practiceLevel') || null,
    starterBand: map.get('spansk123_starterBand') || null,
    diagnosisStatus: diagnosis?.status || null,
    wordProgressCount: wordKeys,
    skillProgressCount: skillKeys,
    historyDays: Array.isArray(history) ? history.length : 0,
    examDraftCount: examDraftKeys,
    hasTeacherFocus: Boolean(teacherFocus && typeof teacherFocus === 'object'),
    storageKeyCount: map.size,
  };
}

/**
 * Anti-false-green guard: ensure active personas actually produced real measurable activity.
 */
export function assertLocalPersonaProgress({ personaId, exercisesAttempted, afterMetrics, details = {} }) {
  if (personaId === 'ungdomsskole-daglig') {
    if (exercisesAttempted < 1) {
      throw new Error('ungdomsskole-daglig fullførte 0 oppgaver (falsk-grønn stopp)');
    }
    if (!afterMetrics.studentName) {
      throw new Error('ungdomsskole-daglig mangler spansk123_studentName etter økt');
    }
    if (afterMetrics.wordProgressCount + afterMetrics.skillProgressCount < 1) {
      throw new Error('ungdomsskole-daglig lagret ingen fremgang i spansk123_learningProgress_v1');
    }
  } else if (personaId === 'vgs-eksamen') {
    if (exercisesAttempted < 1) {
      throw new Error('vgs-eksamen fullførte 0 oppgaver');
    }
    if (!details.examDraftVerified) {
      throw new Error('vgs-eksamen verifiserte ikke eksamenskladd etter reload');
    }
    if (!details.listeningAudioVerified) {
      throw new Error('vgs-eksamen verifiserte ikke forhåndsinnspilt lyttefil');
    }
  } else if (personaId === 'ukentlig-retur') {
    if (exercisesAttempted < 1) {
      throw new Error('ukentlig-retur fullførte 0 oppgaver');
    }
    if (!afterMetrics.studentName) {
      throw new Error('ukentlig-retur mistet elevnavn ved ukentlig retur');
    }
  } else if (personaId === 'mobil-kaos') {
    if (!details.reloadRecovered) {
      throw new Error('mobil-kaos bekreftet ikke ren gjenoppretting etter reload midt i økt');
    }
  } else if (personaId === 'backup-migrering') {
    if (!details.roundTripVerified) {
      throw new Error('backup-migrering bekreftet ikke eksport, sletting og import tilbake');
    }
  } else if (personaId === 'laerer-uten-feide') {
    if (!details.chapterQrVerified || !details.boardModeVerified) {
      throw new Error('laerer-uten-feide mangler verifisering av Kapittel-QR eller Tavlemodus');
    }
  }
}

/**
 * Build the daily cohort summary JSON written to reports/monitoring/.
 */
export function buildLocalCohortJournal({
  dateIso,
  target,
  startedAt,
  appBuild = null,
  personas = [],
  error = null,
  secrets = [],
}) {
  const ran = personas.filter((p) => !p.skipped);
  const failed = ran.filter((p) => !p.ok);
  const ok = !error && failed.length === 0;
  return {
    kind: 'living-local-cohort',
    date: dateIso,
    startedAt,
    finishedAt: new Date().toISOString(),
    target,
    appBuild,
    ok,
    summary: {
      total: personas.length,
      ran: ran.length,
      passed: ran.length - failed.length,
      failed: failed.length,
      skipped: personas.length - ran.length,
    },
    personas,
    error: error ? redactSecrets(String(error), secrets) : null,
  };
}
