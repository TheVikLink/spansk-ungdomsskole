import { test, expect } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { openNavItem } from './helpers/nav.js';

const appUrl = pathToFileURL(path.resolve('index.html')).toString();

test('uses a compact welcome hint at 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(appUrl);

  await expect(page.locator('label[for="studentNameInput"]')).toHaveText('Fornavn eller elevkode');
  await expect(page.locator('#studentNameInput')).toHaveAttribute('placeholder', 'Navn eller elevkode');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('puts vocabulary progress on its own readable row at 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(appUrl);
  await page.locator('#studentNameInput').fill('Test');
  await page.locator('.login-btn-primary').click();
  await openNavItem(page, '#navVocab');
  await page.locator('.vocab-mode-card.new').click();
  await expect(page.locator('#vocabStudy')).toBeVisible();

  const layout = await page.locator('#vocabStudy .study-header').evaluate((header) => {
    const actionButtons = [...header.querySelectorAll('button')];
    const progress = header.querySelector('.session-progress');
    const actionsBottom = Math.max(...actionButtons.map(button => button.getBoundingClientRect().bottom));
    const progressRect = progress.getBoundingClientRect();
    const headerRect = header.getBoundingClientRect();
    return {
      actionsBottom,
      headerWidth: headerRect.width,
      progressTop: progressRect.top,
      progressWidth: progressRect.width,
      scrollWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth
    };
  });

  expect(layout.progressTop).toBeGreaterThanOrEqual(layout.actionsBottom + 4);
  expect(layout.progressWidth).toBeGreaterThanOrEqual(layout.headerWidth - 1);
  expect(layout.scrollWidth).toBeLessThanOrEqual(layout.viewportWidth);
});

test('keeps vocabulary rating choices in the first mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(appUrl);
  await page.locator('#studentNameInput').fill('Test');
  await page.locator('.login-btn-primary').click();
  await openNavItem(page, '#navVocab');
  await page.locator('.vocab-mode-card.new').click();
  await page.locator('#flashcardArea .flashcard[role="button"]').click();
  await page.evaluate(() => window.scrollTo(0, 0));

  const ratingBounds = await page.locator('.rating-buttons').evaluate(element => ({
    top: element.getBoundingClientRect().top,
    viewportHeight: window.innerHeight
  }));
  expect(ratingBounds.top).toBeLessThan(ratingBounds.viewportHeight);
});

test('shows one daily-quiz action for a new pupil', async ({ page }) => {
  await page.goto(appUrl);
  await page.locator('#studentNameInput').fill('Test');
  await page.locator('.login-btn-primary').click();

  await expect(page.getByRole('button', { name: 'Start dagens quiz', exact: true })).toHaveCount(1);
});

test('places the available mixed quiz before vocabulary practice', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(appUrl);
  await page.locator('#studentNameInput').fill('Test');
  await page.locator('.login-btn-primary').click();
  await openNavItem(page, '#navVocab');

  const layout = await page.evaluate(() => ({
    launcherTop: document.getElementById('mixedQuizLauncher').getBoundingClientRect().top,
    modesTop: document.querySelector('.vocab-mode-grid').getBoundingClientRect().top
  }));
  expect(layout.launcherTop).toBeLessThan(layout.modesTop);
});

for (const width of [390, 1440]) {
  test(`keeps secondary navigation behind Utforsk at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('Test');
    await page.locator('.login-btn-primary').click();

    await expect(page.locator('.nav-links > .nav-link')).toHaveCount(2);
    await expect(page.locator('#navHome')).toHaveText('Øv');
    await expect(page.locator('#navBrainmap')).toHaveText('Mitt nivå');
    await expect(page.locator('#navTeacher')).toHaveAttribute('href', 'laerer/index.html');
    await expect(page.getByRole('navigation').getByRole('link', { name: 'Undervisningstimer' })).toHaveCount(0);

    const more = page.locator('.nav-more');
    await expect(more).not.toHaveAttribute('open', '');
    await expect(more.locator('> summary')).toContainText('Utforsk');
    await more.locator('> summary').click();
    await expect(page.locator('#navGrammar')).toBeVisible();
    await expect(page.locator('#navHomework')).toBeVisible();
    await expect(page.locator('#navExam')).toBeVisible();
  });
}

test('explains recommended practice at 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(appUrl);
  await page.locator('#studentNameInput').fill('Test');
  await page.locator('.login-btn-primary').click();

  const feed = page.locator('#homeLearningFeed');
  await expect(feed.locator('article').first()).toContainText('Ti korte spørsmål fra ordforråd, grammatikk og verb.');
  await expect(feed.locator('article').filter({ hasText: 'Lytt etter detaljer' }).first()).toContainText(/Opptil \d+ XP/);
  await expect(page.getByRole('navigation').getByRole('link', { name: 'For lærere' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('marks one understandable vocabulary mode as recommended at 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(appUrl);
  await page.locator('#studentNameInput').fill('Test');
  await page.locator('.login-btn-primary').click();
  await openNavItem(page, '#navVocab');

  const recommended = page.locator('.vocab-mode-card.recommended');
  await expect(recommended).toHaveCount(1);
  await expect(recommended).toContainText('Anbefalt i dag');
  await expect(page.locator('.vocab-mode-recommended:not([hidden])')).toHaveCount(1);
});

test('keeps technical build information out of the student home page', async ({ page }) => {
  await page.goto(appUrl);
  await page.locator('#studentNameInput').fill('Test');
  await page.locator('.login-btn-primary').click();

  await expect(page.locator('#appVersionLabel')).toHaveCount(0);
  await expect(page.getByText(/^Versjon /)).toHaveCount(0);
});

test('closes Utforsk after choosing an item, on Escape, and marks active child', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 844 });
  await page.goto(appUrl);
  await page.locator('#studentNameInput').fill('Test');
  await page.locator('.login-btn-primary').click();

  const more = page.locator('#navExploreMenu');
  await more.locator('> summary').click();
  await expect(more).toHaveAttribute('open', '');
  await page.keyboard.press('Escape');
  await expect(more).not.toHaveAttribute('open', '');
  await expect(page.locator('#navExploreSummary')).toBeFocused();

  await openNavItem(page, '#navGrammar');
  await expect(more).not.toHaveAttribute('open', '');
  await expect(more).toHaveClass(/has-active-child/);
  await expect(page.locator('#navExploreHint')).toHaveText('Grammatikk');

  await page.locator('#navHome').click();
  await expect(more).not.toHaveClass(/has-active-child/);
});

test('tucks Gloser and Verb customization controls behind collapsed Tilpass økt disclosures', async ({ page }) => {
  await page.goto(appUrl);
  await page.locator('#studentNameInput').fill('Test');
  await page.locator('.login-btn-primary').click();

  await openNavItem(page, '#navVocab');
  await expect(page.locator('#vocabCustomizeDisclosure')).not.toHaveAttribute('open', '');
  await expect(page.locator('#vocabCustomizeSummary')).toContainText('10 nye ord, maks 50 repetisjoner');
  await expect(page.locator('#newCardsLimit')).toBeHidden();
  await page.locator('#vocabCustomizeDisclosure > summary').click();
  await expect(page.locator('#newCardsLimit')).toBeVisible();

  await openNavItem(page, '#navVerbs');
  await expect(page.locator('#verbCustomizeDisclosure')).not.toHaveAttribute('open', '');
  await expect(page.locator('#verbCustomizeSummary')).toContainText('Presens');
  await expect(page.locator('#verbTenseSelector')).toBeHidden();
  await page.locator('#verbCustomizeDisclosure > summary').click();
  await expect(page.locator('#verbTenseSelector')).toBeVisible();
  await expect(page.locator('#verbIndividualDisclosure')).not.toHaveAttribute('open', '');
  await expect(page.locator('#verbSelector')).toBeHidden();
  await page.locator('#verbIndividualDisclosure > summary').click();
  await expect(page.locator('#verbSelector')).toBeVisible();
});
