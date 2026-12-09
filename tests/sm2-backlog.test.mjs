import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_DAILY_REVIEW_LIMIT,
  VACATION_BACKLOG_THRESHOLD,
  VACATION_CATCHUP_BATCH_LIMIT,
  getDaysSinceLastPractice,
  getReviewBacklogPlan,
} from '../src/domain/sm2.js';

test('getDaysSinceLastPractice computes calendar days since most recent practice entry', () => {
  const now = new Date(2027, 0, 5, 10, 30, 0); // 5 Jan 2027
  assert.equal(getDaysSinceLastPractice([], now), 0);
  assert.equal(getDaysSinceLastPractice([{ date: '2027-01-05' }], now), 0);
  assert.equal(getDaysSinceLastPractice([{ date: '2026-12-20' }, { date: '2026-12-22' }], now), 14);
  assert.equal(getDaysSinceLastPractice([{ timestamp: new Date(2026, 11, 29, 18, 0, 0).toISOString() }], now), 7);
  assert.equal(getDaysSinceLastPractice([{ date: 'invalid' }], now), 0);
});

test('getReviewBacklogPlan stays quiet for normal daily review counts', () => {
  const plan = getReviewBacklogPlan({
    totalDueItems: 12,
    configuredReviewLimit: DEFAULT_DAILY_REVIEW_LIMIT,
    daysSinceLastPractice: 1,
  });
  assert.equal(plan.isBacklog, false);
  assert.equal(plan.effectiveReviewLimit, DEFAULT_DAILY_REVIEW_LIMIT);
  assert.equal(plan.todayCount, 12);
  assert.equal(plan.deferredCount, 0);
  assert.equal(plan.bannerTitle, '');
});

test('getReviewBacklogPlan activates calm catch-up batch after vacation gap or large overdue wall', () => {
  const christmasReturn = getReviewBacklogPlan({
    totalDueItems: 90,
    configuredReviewLimit: DEFAULT_DAILY_REVIEW_LIMIT,
    daysSinceLastPractice: 14,
  });
  assert.equal(christmasReturn.isBacklog, true);
  assert.equal(christmasReturn.hasReturnGap, true);
  assert.equal(christmasReturn.effectiveReviewLimit, VACATION_CATCHUP_BATCH_LIMIT);
  assert.equal(christmasReturn.todayCount, VACATION_CATCHUP_BATCH_LIMIT);
  assert.equal(christmasReturn.deferredCount, 75);
  assert.equal(christmasReturn.estimatedCatchupDays, 6);
  assert.match(christmasReturn.bannerTitle, /Velkommen tilbake/u);
  assert.match(christmasReturn.homeFeedReason, /Velkommen tilbake/u);
  assert.equal(christmasReturn.bannerBody.includes('\u00b7'), false);

  const moderateBreak = getReviewBacklogPlan({
    totalDueItems: 18,
    configuredReviewLimit: DEFAULT_DAILY_REVIEW_LIMIT,
    daysSinceLastPractice: 6,
  });
  assert.equal(moderateBreak.isBacklog, true);
  assert.equal(moderateBreak.todayCount, VACATION_CATCHUP_BATCH_LIMIT);
  assert.equal(moderateBreak.deferredCount, 3);

  const bigActiveQueue = getReviewBacklogPlan({
    totalDueItems: VACATION_BACKLOG_THRESHOLD + 10,
    configuredReviewLimit: DEFAULT_DAILY_REVIEW_LIMIT,
    daysSinceLastPractice: 1,
  });
  assert.equal(bigActiveQueue.isBacklog, true);
  assert.equal(bigActiveQueue.hasReturnGap, false);
  assert.equal(bigActiveQueue.todayCount, VACATION_CATCHUP_BATCH_LIMIT);
  assert.match(bigActiveQueue.bannerTitle, /Rolig opphenting/u);
});

test('getReviewBacklogPlan respects explicit student or test override of reviewCardsLimit', () => {
  const customBig = getReviewBacklogPlan({
    totalDueItems: 80,
    configuredReviewLimit: 40,
    daysSinceLastPractice: 10,
    userAdjustedLimit: true,
  });
  assert.equal(customBig.isBacklog, true);
  assert.equal(customBig.effectiveReviewLimit, 40);
  assert.equal(customBig.todayCount, 40);
  assert.equal(customBig.deferredCount, 40);

  const customZero = getReviewBacklogPlan({
    totalDueItems: 80,
    configuredReviewLimit: 0,
    daysSinceLastPractice: 10,
    userAdjustedLimit: true,
  });
  assert.equal(customZero.effectiveReviewLimit, 0);
  assert.equal(customZero.todayCount, 0);
});
