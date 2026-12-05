import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { attachRuntimeGuards, startAppHttpServer } from './helpers/chaos-harness.js';
import { openNavItem } from './helpers/nav.js';

let server;

test.beforeAll(async () => {
  server = await startAppHttpServer();
});

test.afterAll(async () => {
  await server.close();
});

async function answerCurrentMixedQuizQuestion(page) {
  const q = page.locator('#mixedQuizQuestion .mixed-quiz-question');
  await expect(q).toBeVisible();
  const mode = await q.getAttribute('data-response-mode');
  const accepted = await q.getAttribute('data-accepted-answer');
  if (mode === 'typed') {
    const input = page.locator('#mixedQuizAnswerInput');
    await input.fill(accepted || 'hola');
    await input.press('Enter');
  } else if (mode === 'select') {
    const select = page.locator('#mixedQuizSelect');
    if (accepted) {
      const options = await select.locator('option').allTextContents();
      const idx = options.findIndex((text) => text.trim() === accepted.trim());
      await select.selectOption({ index: idx > 0 ? idx : 1 });
    } else {
      await select.selectOption({ index: 1 });
    }
    await page.locator('#mixedQuizQuestion button:has-text("Sjekk svar")').click();
  } else {
    const matching = accepted
      ? page.locator('#mixedQuizQuestion').getByRole('button', { name: accepted, exact: true })
      : null;
    if (matching && (await matching.count())) {
      await matching.first().click();
    } else {
      await page.locator('#mixedQuizQuestion [data-mixed-answer]').first().click();
    }
  }
  const nextBtn = page.locator('#mixedQuizFeedback [data-feedback-next]');
  await expect(nextBtn).toBeVisible();
  await nextBtn.click();
}

test.describe('Lag 4: Akselerert 14-dagers Kanari-elev', () => {
  test('bevarer fremgang, tidsplan, lokal sikkerhetskopi og eksamenskladd over Dag 1, 2, 7 og 14', async ({ page }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width: 390, height: 844 });
    const guards = await attachRuntimeGuards(page);

    await test.step('Dag 1: Førstegangsregistrering, nivåsjekk og Dagens quiz', async () => {
    // ===== DAG 1: Førstegangsregistrering + nivåsjekk + Dagens quiz =====
    await page.clock.setFixedTime(new Date('2026-12-01T08:15:00Z'));
    await page.goto(server.url);
    await expect(page.locator('#welcomeScreen')).toBeVisible();

    await page.locator('.welcome-track-card[data-welcome-track="a1"]').click();
    await page.locator('#studentNameInput').fill('Kanari Elev');
    await page.locator('#welcomeDiagnosisBtn').click();
    await expect(page.locator('#diagnosisPanel')).toBeVisible();

    for (let step = 0; step < 25; step++) {
      if ((await page.locator('#homePage').isVisible()) && (await page.locator('#diagnosisPanel').isHidden())) {
        break;
      }
      const panel = page.locator('#diagnosisPanel');
      if (await panel.locator('[data-diagnosis-feedback]').isVisible().catch(() => false)) {
        await panel.locator('[data-feedback-next]').click();
        continue;
      }
      const mode = await panel.getAttribute('data-response-mode');
      const accepted = await panel.getAttribute('data-accepted-answer');
      if (mode === 'typed') {
        const input = page.locator('#diagnosisAnswerInput');
        await input.fill(accepted || 'hola');
        await input.press('Enter');
      } else if (accepted) {
        const matching = panel.getByRole('button', { name: accepted, exact: true });
        if (await matching.count()) await matching.first().click();
        else await panel.locator('[data-option-id]').first().click();
      } else {
        await panel.locator('[data-option-id]').first().click();
      }
      await panel.locator('[data-feedback-next]').click();
    }

    await expect(page.locator('#homePage')).toBeVisible();
    await page.locator('#homeStartMixedQuizBtn').click();
    await answerCurrentMixedQuizQuestion(page);
    await answerCurrentMixedQuizQuestion(page);

    page.once('dialog', (dialog) => dialog.accept());
    await page.locator('#mixedQuizStudy button:has-text("Avslutt")').click();
    await expect(page.locator('.nav-bar')).toBeVisible();

    const day1Snapshot = await page.evaluate(() => ({
      name: localStorage.getItem('spansk123_studentName'),
      diagnosis: JSON.parse(localStorage.getItem('spansk123_diagnosis_v2') || 'null'),
      learning: JSON.parse(localStorage.getItem('spansk123_learningProgress_v1') || 'null'),
    }));
    expect(day1Snapshot.name).toBe('Kanari Elev');
    expect(day1Snapshot.diagnosis?.status).toBe('complete');
    expect(day1Snapshot.learning?.schemaVersion).toBe(1);
    });

    await test.step('Dag 2: Returnerende elev, Gloser, Verb og Mitt nivå', async () => {
    // ===== DAG 2 (+25 timer): Returnerende elev rett inn i appen, Gloser + Verb + Mitt nivå =====
    await page.clock.setFixedTime(new Date('2026-12-02T09:15:00Z'));
    await page.goto(server.url);
    await expect(page.locator('#welcomeScreen')).toBeHidden();
    await expect(page.locator('#mainApp')).toBeVisible();

    // Kjør 2 glosekort via ekte UI
    await openNavItem(page, '#navVocab');
    await page.locator('.vocab-mode-card[data-vocab-mode="mixed"]').click();
    await page.locator('#vocabSettings button:has-text("Velg alle")').click();
    await page.locator('#vocabModeStartAction button:has-text("Start gloseøkt")').click();
    await expect(page.locator('#vocabStudy')).toBeVisible();

    for (let i = 0; i < 2; i++) {
      if (await page.locator('#typedVocabInput').count()) {
        await page.locator('#typedVocabInput').fill('hola');
        await page.locator('#typedVocabInput').press('Enter');
        await page.locator('#buttonArea [data-feedback-next]').click();
      } else if (await page.locator('#vocabSelect').count()) {
        await page.locator('#vocabSelect').selectOption({ index: 1 });
        await page.locator('#buttonArea button:has-text("Sjekk svar")').click();
        await page.locator('#buttonArea [data-feedback-next]').click();
      } else {
        await page.locator('#flashcardArea .flashcard').click();
        await page.locator('#buttonArea .rating-good').click();
      }
    }
    page.once('dialog', (dialog) => dialog.accept());
    await page.locator('#vocabStudy button:has-text("Avslutt")').click();

    // Kjør 2 verboppgaver via ekte UI
    await openNavItem(page, '#navVerbs');
    await page.locator('#startRecommendedVerbBtn').click();
    for (let i = 0; i < 2; i++) {
      const input = page.locator('#verbInput');
      const expected = await input.getAttribute('data-expected');
      await input.fill(expected || 'hablo');
      await input.press('Enter');
      await page.locator('#verbFeedback [data-feedback-next]').click();
    }
    page.once('dialog', (dialog) => dialog.accept());
    await page.locator('#verbExercise button:has-text("Avslutt")').click();

    // Åpne Mitt nivå og sjekk at fremgang vises
    await openNavItem(page, '#navBrainmap');
    await expect(page.locator('#brainmapPage')).toBeVisible();
    });

    await test.step('Dag 7: Grammatikk, lytting, eksport, nullstill og import', async () => {
    // ===== DAG 7 (+5 dager): Grammatikk + Lytting (ekte lyd-URL, null TTS) + Eksport -> Nullstill -> Import =====
    await page.clock.setFixedTime(new Date('2026-12-07T09:15:00Z'));
    await page.goto(server.url);
    await expect(page.locator('#mainApp')).toBeVisible({ timeout: 5000 });

    // Grammatikk
    await openNavItem(page, '#navGrammar');
    await page.locator('#grammarTopicGrid button').first().click({ timeout: 5000 });
    await page.locator('#grammarExerciseArea button:has-text("Start øvelser")').click({ timeout: 5000 });
    if (await page.locator('#grammarAnswerInput').count()) {
      await page.locator('#grammarAnswerInput').fill('el');
      await page.locator('#grammarAnswerInput').press('Enter');
    } else if (await page.locator('#grammarSelect').count()) {
      await page.locator('#grammarSelect').selectOption({ index: 1 });
      await page.locator('#grammarSubmitBtn').click();
    } else {
      await page.locator('#grammarExerciseArea .grammar-option').first().click({ timeout: 5000 });
    }
    await page.locator('#grammarFeedback [data-feedback-next]').click({ timeout: 5000 });
    page.once('dialog', (dialog) => dialog.accept());
    await page.locator('#grammarExercise button:has-text("Avslutt")').click({ timeout: 5000 });

    // Lytting: verifiser ekte forhåndsinnspilt lydfil (ingen TTS)
    await openNavItem(page, '#navDictation');
    await expect(page.locator('#listeningStoryList .listening-story-card button').first()).toBeVisible({ timeout: 5000 });
    await page.locator('#listeningStoryList .listening-story-card button').first().click({ timeout: 5000 });
    const audioSrc = await page.locator('#listeningStoryAudio').getAttribute('src', { timeout: 5000 });
    expect(audioSrc, 'listening audio src must point to local audio').toMatch(/audio\//);
    await page.locator('#listeningExercise .study-header button').click({ timeout: 5000 });

    // Eksport av lokal sikkerhetskopi via Innstillinger
    await openNavItem(page, '.logout-btn');
    const modal = page.locator('.settings-modal');
    await expect(modal).toBeVisible({ timeout: 5000 });
    await modal.locator('details summary:has-text("Sikkerhetskopi")').click({ timeout: 5000 });

    const downloadPromise = page.waitForEvent('download', { timeout: 5000 });
    await modal.getByRole('button', { name: /Last ned fremgang/ }).click({ timeout: 5000 });
    const download = await downloadPromise;
    const downloadPath = await download.path();
    const exportedJson = await readFile(downloadPath, 'utf8');
    const parsedExport = JSON.parse(exportedJson);
    expect(parsedExport.version).toBe('spansk123_export_v1');
    expect(parsedExport.studentName).toBe('Kanari Elev');

    // Slett all data via UI -> bekreft velkomstskjerm -> importer sikkerhetskopi via filechooser
    page.once('dialog', (dialog) => dialog.accept());
    await modal.getByRole('button', { name: /Slett all data/ }).click({ timeout: 5000 });
    await expect(page.locator('#welcomeScreen')).toBeVisible({ timeout: 5000 });

    const fileChooserPromise = page.waitForEvent('filechooser', { timeout: 5000 });
    await page.locator('#welcomeSecondarySection button:has-text("Importer fremgang fra fil")').click({ timeout: 5000 });
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles({
      name: 'spansk123-kanari-backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(exportedJson, 'utf8'),
    });

    await expect(page.locator('#mainApp')).toBeVisible({ timeout: 10000 });
    const restoredName = await page.evaluate(() => localStorage.getItem('spansk123_studentName'));
    expect(restoredName).toBe('Kanari Elev');
    });

    await test.step('Dag 14: Eksamenskladd og bevart hovedapp-progresjon', async () => {
    // ===== DAG 14 (+7 dager): Eksamenskladd og bevart hovedapp-progresjon =====
    await page.clock.setFixedTime(new Date('2026-12-14T09:15:00Z'));
    await page.goto(`${server.url}/eksamen/index.html?spor=10-trinn`);
    const introField = page.locator('textarea[data-draft-field="intro"]');
    await expect(introField).toBeVisible();
    await introField.fill('Me llamo Kanari y estudio español desde hace dos semanas.');
    await page.reload();
    await expect(page.locator('textarea[data-draft-field="intro"]')).toHaveValue(
      'Me llamo Kanari y estudio español desde hace dos semanas.',
    );

    await page.goto(server.url);
    await expect(page.locator('#mainApp')).toBeVisible();
    const day14State = await page.evaluate(() => ({
      name: localStorage.getItem('spansk123_studentName'),
      diagnosisStatus: JSON.parse(localStorage.getItem('spansk123_diagnosis_v2') || '{}').status,
      examDrafts: localStorage.getItem('spansk123_exam_drafts_v1'),
    }));
    expect(day14State.name).toBe('Kanari Elev');
    expect(day14State.diagnosisStatus).toBe('complete');
    expect(day14State.examDrafts).toContain('Me llamo Kanari');
    });

    await guards.assertClean('Lag 4: 14-dagers Kanari-elev');
  });
});
