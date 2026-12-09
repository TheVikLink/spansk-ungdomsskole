import { test, expect } from '@playwright/test';
import { startStaticAppServer } from './helpers/static-app-server.js';

let server;
test.beforeAll(async () => { server = await startStaticAppServer(); });
test.afterAll(async () => server.close());

async function enter(page, area = 'home') {
  await page.goto(server.url);
  await page.evaluate(area => { studentName = 'Lokal test'; showMainApp(); showPage(area); }, area);
}

for (const width of [390, 1280]) {
  test(`listening replays without losing answers and stops on navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await enter(page, 'dictation');
    await page.evaluate(() => startListeningStory('carmen-madrid-a0'));
    await page.locator('#listeningStoryAudio').evaluate(audio => audio.play());
    await page.locator('#listeningStoryStartBtn').click();
    const player = page.locator('#listeningQuestionAudio');
    await expect(player).toBeVisible();
    await expect(player).toHaveAttribute('controls', '');
    await expect(page.locator('#listeningStoryTextSupport')).toHaveCount(0);
    await page.locator('input[name=listeningStoryAnswer]').first().check();
    const selection = await page.evaluate(() => listeningState.selectedOptionId);
    await player.evaluate(audio => audio.play());
    await expect.poll(() => player.evaluate(audio => audio.currentTime)).toBeGreaterThan(0);
    expect(await page.evaluate(() => listeningState.selectedOptionId)).toBe(selection);
    await page.locator('#listeningStoryCheckBtn').click();
    const answer = await page.evaluate(() => ({ answers: [...listeningState.answers], submitted: listeningState.submitted }));
    await player.evaluate(audio => { audio.currentTime = 0; return audio.play(); });
    expect(await page.evaluate(() => ({ answers: [...listeningState.answers], submitted: listeningState.submitted }))).toEqual(answer);
    await page.evaluate(() => window.auditPreviousAudio = document.getElementById('listeningQuestionAudio'));
    await page.locator('#listeningStoryCheckBtn').click();
    expect(await page.evaluate(() => window.auditPreviousAudio.paused)).toBe(true);
    await expect(page.locator('#listeningStoryTextSupport')).toHaveCount(0);
    await page.screenshot({ path: `output/small-improvements/listening-question-${width}.png`, fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator('#listeningQuestionAudio').evaluate(audio => audio.play());
    await page.evaluate(() => window.auditPreviousAudio = document.getElementById('listeningQuestionAudio'));
    await page.getByRole('button', { name: '✕ Avslutt', exact: true }).click();
    expect(await page.evaluate(() => window.auditPreviousAudio.paused)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test('question-phase unavailable audio announces failure without resetting a submitted answer', async ({ page, context }) => {
  await enter(page, 'dictation');
  await page.evaluate(() => startListeningStory('carmen-madrid-a0'));
  await page.locator('#listeningStoryAudio').evaluate(audio => audio.play());
  await page.locator('#listeningStoryStartBtn').click();
  await page.locator('input[name=listeningStoryAnswer]').first().check();
  await page.locator('#listeningStoryCheckBtn').click();
  const before = await page.evaluate(() => JSON.stringify(listeningState.answers));
  await context.setOffline(true);
  await page.locator('#listeningQuestionAudio').evaluate(audio => { audio.src += '?uncached-test'; audio.load(); });
  await expect(page.locator('#listeningQuestionAudioError')).toBeVisible();
  await expect(page.locator('#listeningQuestionAudioStatus')).toContainText('ikke tilgjengelig');
  expect(await page.evaluate(() => JSON.stringify(listeningState.answers))).toBe(before);
  await context.setOffline(false);
  await page.getByRole('button', { name: 'Prøv lyden igjen', exact: true }).click();
  await expect(page.locator('#listeningQuestionAudioError')).toBeHidden();
  await expect.poll(() => page.locator('#listeningQuestionAudio').evaluate(audio => audio.readyState)).toBeGreaterThan(0);
  await page.locator('#listeningQuestionAudio').evaluate(audio => audio.play());
  expect(await page.evaluate(() => JSON.stringify(listeningState.answers))).toBe(before);
});

for (const width of [390, 1280]) {
  test(`grammar introduction and bottom actions start identical focused practice at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await enter(page, 'grammar');
    await page.evaluate(() => openGrammarTopicTheory('articles'));
    const actions = page.locator('#grammarLessonContent .grammar-lesson-actions button');
    await expect(actions).toHaveCount(2);
    const first = await actions.first().boundingBox();
    const theory = await page.locator('.grammar-lesson-section').first().boundingBox();
    expect(first.y + first.height).toBeLessThan(theory.y);
    await actions.first().scrollIntoViewIfNeeded();
    await page.screenshot({ path: `output/small-improvements/grammar-introduction-${width}.png`, fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await actions.first().focus();
    await page.keyboard.press('Enter');
    const topSkills = await page.evaluate(() => [...new Set(grammarExercises.map(item => item.skillId))].sort());
    expect(topSkills).toEqual(['a0.articles.definite_plural', 'a0.articles.definite_singular']);
    await page.evaluate(() => { abandonActiveSession(); showPage('grammar'); openGrammarTopicTheory('articles'); });
    await actions.last().click();
    expect(await page.evaluate(() => [...new Set(grammarExercises.map(item => item.skillId))].sort())).toEqual(topSkills);
    await page.evaluate(() => { abandonActiveSession(); showPage('grammar'); openGrammarTopicTheory('articles'); });
    await page.getByRole('button', { name: '← Tilbake til grammatikk', exact: true }).click();
    await expect(page.locator('#grammarPage')).toBeVisible();
  });
}

test('all pronoun meanings support three tenses without changing conjugation or grading', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await enter(page, 'verbs');
  const spanish = ['yo', 'tú', 'él/ella', 'nosotros', 'vosotros', 'ellos'];
  const norwegian = ['jeg', 'du', 'han/hun', 'vi', 'dere', 'de'];
  const answers = {
    presente: ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'],
    futuro: ['voy a hablar', 'vas a hablar', 'va a hablar', 'vamos a hablar', 'vais a hablar', 'van a hablar'],
    perfecto: ['he hablado', 'has hablado', 'ha hablado', 'hemos hablado', 'habéis hablado', 'han hablado']
  };
  for (const [tense, forms] of Object.entries(answers)) {
    for (let index = 0; index < 6; index++) {
      await page.evaluate(({ tense, index }) => {
        selectedVerbs.clear(); selectedVerbs.add('hablar');
        startVerbSession({ exercises: [{ verb: verbDatabase.hablar, pronounIndex: index, tense }] });
      }, { tense, index });
      await expect(page.locator('#verbPronounMeaning')).toHaveText(`${spanish[index]} = ${norwegian[index]}`);
      await expect(page.locator('#verbInput')).toHaveAttribute('data-expected', forms[index]);
      await expect(page.locator('#verbInput')).toBeFocused();
      await page.locator('#verbInput').fill(forms[index]);
      await page.keyboard.press('Enter');
      await expect(page.locator('#verbFeedback')).toContainText('Riktig');
      await page.evaluate(() => abandonActiveSession());
    }
  }
});

test.describe('truthful next review dates', () => {
  test.use({ timezoneId: 'Europe/Oslo' });
  for (const [name, now, review, available] of [
    ['after midnight', '2026-10-06T10:00:00Z', '2026-10-07T12:00:00+02:00', '8. oktober 2026'],
    ['exact midnight', '2026-10-06T10:00:00Z', '2026-10-07T00:00:00+02:00', '7. oktober 2026'],
    ['spring DST', '2026-03-28T11:00:00Z', '2026-03-29T01:30:00+01:00', '30. mars 2026'],
    ['autumn DST', '2026-10-24T10:00:00Z', '2026-10-25T12:00:00+01:00', '26. oktober 2026']
  ]) {
    test(`Start shows actual availability at ${name}, preserving imported progress`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(now));
      await enter(page, 'home');
      const before = await page.evaluate(review => {
        cards[0].noEs = { ...cards[0].noEs, repetitions: 2, nextReview: review };
        cards[0].esNo = { ...cards[0].esNo, repetitions: 1, nextReview: '2999-01-01T00:00:00Z' };
        cards[0].reviews = 3;
        saveData();
        const backup = buildProgressExportData();
        importProgressData(backup); loadData();
        renderHomePage();
        return JSON.stringify(cards);
      }, review);
      expect(await page.evaluate(() => getHomeVocabularyReviewGuidance(getHomeVocabularyReviewPool().length))).toContain(`Neste repetisjon: ${available}`);
      expect(await page.evaluate(() => getHomeVocabularyReviewPool().length)).toBe(0);
      expect(await page.evaluate(() => JSON.stringify(cards))).toBe(before);
      // The displayed calendar day really does put the word in the existing due queue.
      const eligibleAt = await page.evaluate(() => getNextVocabularyReviewDate(cards).toISOString());
      await page.clock.setFixedTime(new Date(new Date(eligibleAt).getTime() - 1));
      expect(await page.evaluate(() => getDueCards(cards).length)).toBe(0);
      await page.clock.setFixedTime(new Date(eligibleAt));
      await page.evaluate(() => renderHomePage());
      expect(await page.evaluate(() => getHomeVocabularyReviewPool().length)).toBe(1);
      expect(await page.evaluate(() => getHomeVocabularyReviewGuidance(getHomeVocabularyReviewPool().length))).not.toContain('Neste repetisjon');
    });
  }
  test('fresh, error-only and malformed review dates get honest distinct guidance', async ({ page }) => {
    await enter(page, 'home');
    expect(await page.evaluate(() => getHomeVocabularyReviewGuidance(getHomeVocabularyReviewPool().length))).toContain('Øv på nye ord');
    await page.evaluate(() => { cards[0].noEs.lapses = 1; cards[0].reviews = 1; renderHomePage(); });
    expect(await page.evaluate(() => getHomeVocabularyReviewGuidance(getHomeVocabularyReviewPool().length))).toContain('Du har begynt å øve');
    await page.evaluate(() => { cards[0].noEs.repetitions = 1; cards[0].noEs.nextReview = 'invalid-date'; renderHomePage(); });
    expect(await page.evaluate(() => getHomeVocabularyReviewGuidance(getHomeVocabularyReviewPool().length))).not.toContain('Invalid');
    expect(await page.evaluate(() => getNextVocabularyReviewDate(cards))).toBeNull();
  });
});
