import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { openNavItem } from './helpers/nav.js';

const appUrl = pathToFileURL(path.resolve('index.html')).href;

test.describe('Main-app grammar cloze passage mode (A2/B1)', () => {
  test('supports connected cloze practice with zero pre-answer spoiler, live inline fill-in, wrong-answer feedback, skill progress, and A2/B1 gating', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('Cloze Elev');
    await page.locator('.login-btn-primary').click();

    // On VGS II (A2), B1 topics are hidden and objectPronouns exposes only its A2 cloze passage
    await page.evaluate(() => setPracticeLevel('vgs2'));
    await openNavItem(page, '#navGrammar');

    await expect(page.locator('#grammarTopicGrid [data-topic-id="indicativoVsSubjuntivo"]')).toHaveCount(0);
    await expect(page.locator('#grammarTopicGrid [data-start-cloze-topic="porPara"]')).toBeVisible();
    await expect(page.locator('#grammarTopicGrid [data-start-cloze-topic="neutralLo"]')).toBeVisible();
    await expect(page.locator('#grammarTopicGrid [data-start-cloze-topic="articles"]')).toHaveCount(0);

    await page.locator('#grammarTopicGrid [data-start-cloze-topic="objectPronouns"]').click();
    await expect(page.locator('.grammar-cloze-title')).toHaveText('Preparativos para el cumpleaños');
    await expect(page.locator('.grammar-cloze-pager')).toHaveCount(0);

    // Exit back cleanly to topics list
    await page.locator('#grammarExercise .study-header button').click();
    await expect(page.locator('#grammarSettings')).toBeVisible();
    await expect(page.locator('.nav-bar')).toBeVisible();

    // Switch to VGS III (B1) -> all B1 topics + multi-paragraph B1 cloze passages are visible
    await page.evaluate(() => setPracticeLevel('vgs3'));
    await expect(page.locator('#grammarTopicGrid [data-topic-id="indicativoVsSubjuntivo"]')).toBeVisible();
    await expect(page.locator('#grammarTopicGrid [data-topic-id="pasivaSeImpersonal"]')).toBeVisible();
    await expect(page.locator('#grammarTopicGrid [data-topic-id="perifrasisVerbales"]')).toBeVisible();

    await page.locator('#grammarTopicGrid [data-start-cloze-topic="indicativoVsSubjuntivo"]').click();
    await expect(page.locator('.grammar-cloze-passage')).toBeVisible();
    await expect(page.locator('.grammar-cloze-passage .grammar-cloze-body')).toHaveCount(2);
    await expect(page.locator('[data-cloze-blank="1"]')).toHaveText('[1] ___');

    // No grammarTag spoiler visible before answering
    const q1Card = page.locator('[data-cloze-question="1"]');
    await expect(q1Card.locator('.grammar-cloze-feedback')).toBeHidden();
    await expect(q1Card).not.toContainText('indikativ');

    // Clicking blank 2 in passage focuses first option of question 2
    await page.locator('[data-cloze-blank="2"]').click();
    await expect(page.locator('[data-cloze-question="2"] .grammar-cloze-option-btn').first()).toBeFocused();

    // Answer blank 1 WRONG first (failure path)
    await q1Card.getByRole('button', { name: 'tenga', exact: true }).click();
    await expect(page.locator('[data-cloze-blank="1"]')).toHaveClass(/is-wrong/);
    await expect(page.locator('[data-cloze-blank="1"]')).toContainText('✗ tenga');
    await expect(q1Card.locator('.grammar-cloze-feedback')).toBeVisible();
    await expect(q1Card.locator('.grammar-cloze-feedback')).toContainText('Ikke helt. Riktig svar: tiene.');

    // Answer blank 2 CORRECT (happy path)
    const q2Card = page.locator('[data-cloze-question="2"]');
    await q2Card.getByRole('button', { name: 'sea', exact: true }).click();
    await expect(page.locator('[data-cloze-blank="2"]')).toHaveClass(/is-correct/);
    await expect(page.locator('[data-cloze-blank="2"]')).toContainText('✓ sea');
    await expect(q2Card.locator('.grammar-cloze-feedback')).toContainText('Riktig!');
    await expect(page.locator('.grammar-cloze-score')).toContainText('1 av 8 riktige');

    // Skill progress recorded in spansk123_learningProgress_v1
    const recorded = await page.evaluate(() => {
      const lp = loadLearningProgress();
      return lp.skillProgress['b1.verbs.indicativo_vs_subjuntivo'] || null;
    });
    expect(recorded).not.toBeNull();
    expect(recorded.attempts).toBe(2);
    expect(recorded.correct).toBe(1);

    // Complete remaining blanks and verify session completes cleanly
    await page.locator('[data-cloze-question="3"]').getByRole('button', { name: 'animen', exact: true }).click();
    await page.locator('[data-cloze-question="4"]').getByRole('button', { name: 'hace', exact: true }).click();
    await page.locator('[data-cloze-question="5"]').getByRole('button', { name: 'construya', exact: true }).click();
    await page.locator('[data-cloze-question="6"]').getByRole('button', { name: 'será', exact: true }).click();
    await page.locator('[data-cloze-question="7"]').getByRole('button', { name: 'apoyen', exact: true }).click();
    await page.locator('[data-cloze-question="8"]').getByRole('button', { name: 'podrá', exact: true }).click();
    await expect(page.locator('.grammar-cloze-score')).toContainText('7 av 8 riktige (8 av 8 besvart)');
  });

  test('renders cloze passage cleanly at 390px mobile width without horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('Mobil Cloze');
    await page.locator('.login-btn-primary').click();

    await page.evaluate(() => setPracticeLevel('vgs3'));
    await openNavItem(page, '#navGrammar');
    await page.locator('#grammarTopicGrid [data-start-cloze-topic="perifrasisVerbales"]').click();

    await expect(page.locator('.grammar-cloze-passage')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);

    // Switch back cleanly
    await page.locator('.grammar-cloze-actions').getByRole('button', { name: /Velg tema/ }).click();
    await expect(page.locator('#grammarSettings')).toBeVisible();
    await expect(page.locator('.nav-bar')).toBeVisible();
  });
});
