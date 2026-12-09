/**
 * Pure, DOM-free SM-2 spaced repetition and vacation backlog pacing module.
 */

export const DEFAULT_EASE_FACTOR = 2.5;
export const MIN_EASE_FACTOR = 1.3;
export const MAX_EASE_FACTOR = 3.0;
export const MAX_INTERVAL_DAYS = 180;

export const DEFAULT_DAILY_REVIEW_LIMIT = 20;
export const VACATION_BACKLOG_THRESHOLD = 25;
export const VACATION_CATCHUP_BATCH_LIMIT = 15;
export const VACATION_GAP_DAYS = 5;

export function calculateNextReview(card = {}, quality, now = new Date()) {
  let {
    easeFactor = DEFAULT_EASE_FACTOR,
    interval = 0,
    repetitions = 0,
  } = card;

  if (quality === 0) {
    repetitions = 0;
    interval = 0;
    easeFactor = Math.max(MIN_EASE_FACTOR, easeFactor - 0.2);
  } else if (quality === 1) {
    interval = repetitions === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
    easeFactor = Math.max(MIN_EASE_FACTOR, easeFactor - 0.15);
    repetitions += 1;
  } else if (quality === 2) {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 3;
    else interval = Math.round(interval * easeFactor);
    repetitions += 1;
  } else if (quality === 3) {
    if (repetitions === 0) interval = 4;
    else if (repetitions === 1) interval = 7;
    else interval = Math.round(interval * easeFactor * 1.3);
    easeFactor = Math.min(MAX_EASE_FACTOR, easeFactor + 0.15);
    repetitions += 1;
  }

  interval = Math.min(MAX_INTERVAL_DAYS, interval);
  const nextReview = new Date(now);
  nextReview.setDate(nextReview.getDate() + interval);

  return {
    easeFactor,
    interval,
    repetitions,
    nextReview: nextReview.toISOString(),
  };
}

export function getIntervalText(quality, card = {}, now = new Date()) {
  const result = calculateNextReview(card, quality, now);
  if (result.interval === 0) return 'Nå';
  if (result.interval === 1) return '1 dag';
  if (result.interval < 7) return `${result.interval} dager`;
  if (result.interval < 30) return `${Math.round(result.interval / 7)} uker`;
  return `${Math.round(result.interval / 30)} mnd`;
}

export function getDaysSinceLastPractice(history = [], now = new Date()) {
  if (!Array.isArray(history) || history.length === 0) return 0;
  const todayMid = new Date(now);
  todayMid.setHours(0, 0, 0, 0);
  let latestDayMs = null;

  for (const entry of history) {
    if (!entry || typeof entry !== 'object') continue;
    let parsed = null;
    if (typeof entry.date === 'string' && /^\d{4}-\d{2}-\d{2}$/u.test(entry.date)) {
      const [y, m, d] = entry.date.split('-').map(Number);
      parsed = new Date(y, m - 1, d);
    } else if (entry.timestamp) {
      const candidate = new Date(entry.timestamp);
      if (Number.isFinite(candidate.getTime())) {
        parsed = new Date(candidate.getFullYear(), candidate.getMonth(), candidate.getDate());
      }
    }
    if (!parsed || !Number.isFinite(parsed.getTime())) continue;
    const ms = parsed.getTime();
    if (latestDayMs === null || ms > latestDayMs) latestDayMs = ms;
  }

  if (latestDayMs === null) return 0;
  const diffDays = Math.floor((todayMid.getTime() - latestDayMs) / (24 * 60 * 60 * 1000));
  return Math.max(0, diffDays);
}

/**
 * Non-destructive daily catch-up plan for SM-2 review queues.
 * Prevents post-vacation review walls without modifying or losing card schedules.
 */
export function getReviewBacklogPlan({
  totalDueItems = 0,
  configuredReviewLimit = DEFAULT_DAILY_REVIEW_LIMIT,
  daysSinceLastPractice = 0,
  userAdjustedLimit = false,
} = {}) {
  const safeTotal = Math.max(0, Math.floor(Number(totalDueItems) || 0));
  const safeLimit = Math.max(0, Math.floor(Number(configuredReviewLimit) || 0));
  const safeGapDays = Math.max(0, Math.floor(Number(daysSinceLastPractice) || 0));
  const hasReturnGap = safeGapDays >= VACATION_GAP_DAYS;
  const isBacklog = safeTotal > VACATION_BACKLOG_THRESHOLD
    || (hasReturnGap && safeTotal > VACATION_CATCHUP_BATCH_LIMIT);

  const effectiveReviewLimit = userAdjustedLimit
    ? safeLimit
    : (isBacklog ? Math.min(safeLimit, VACATION_CATCHUP_BATCH_LIMIT) : safeLimit);
  const todayCount = Math.min(effectiveReviewLimit, safeTotal);
  const deferredCount = Math.max(0, safeTotal - todayCount);
  const estimatedCatchupDays = todayCount > 0 ? Math.ceil(safeTotal / todayCount) : 0;

  let bannerTitle = '';
  let bannerBody = '';
  let homeFeedReason = 'Disse ordene er klare for repetisjon.';

  if (isBacklog) {
    if (userAdjustedLimit) {
      bannerTitle = 'Rolig opphenting er tilpasset';
      bannerBody = deferredCount > 0
        ? `Du har valgt ${todayCount} av ${safeTotal} ventende repetisjoner i denne økten. Resten blir stående klar til neste gang.`
        : `Du har valgt å ta alle ${safeTotal} ventende repetisjoner i denne økten. Du kan når som helst senke grensen under Tilpass økt.`;
    } else {
      bannerTitle = hasReturnGap
        ? 'Velkommen tilbake etter pausen!'
        : 'Rolig opphenting av repetisjoner';
      bannerBody = `Du har ${safeTotal} repetisjoner som venter. Vi tar ${todayCount} i dag og fordeler resten rolig over ca. ${estimatedCatchupDays} økter, så du kommer lett inn i rytmen igjen.`;
    }
    homeFeedReason = hasReturnGap
      ? 'Velkommen tilbake! Vi tar dagens rolige bolk først og fordeler resten utover uka.'
      : 'Rolig opphenting: vi tar dagens bolk først og fordeler resten over flere økter.';
  }

  return {
    isBacklog,
    hasReturnGap,
    userAdjustedLimit: Boolean(userAdjustedLimit),
    totalDueItems: safeTotal,
    effectiveReviewLimit,
    todayCount,
    deferredCount,
    estimatedCatchupDays,
    bannerTitle,
    bannerBody,
    homeFeedReason,
  };
}
