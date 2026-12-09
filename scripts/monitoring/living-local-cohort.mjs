#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { openNavItem } from '../../tests/helpers/nav.js';
import {
  SYNTHETIC_MONITOR_USER_AGENT,
  assertNoHorizontalOverflow,
  attachMonitoringGuards,
  redactSecrets,
  safeReadJson,
  safeWriteJson,
} from './monitoring-utils.mjs';
import {
  assertLocalPersonaProgress,
  buildLocalCohortJournal,
  buildStorageStateForOrigin,
  parseLocalCohortArgs,
  selectLocalPersonasForRun,
  summarizeLocalStorageMetrics,
} from './living-local-cohort-helpers.mjs';

async function captureStepScreenshot(page, screenshotCtx, personaId, stepName, screenshots) {
  if (!screenshotCtx.enabled) return;
  try {
    fs.mkdirSync(screenshotCtx.dir, { recursive: true });
    const filename = `${personaId}-${stepName}.png`;
    const fullPath = path.join(screenshotCtx.dir, filename);
    await page.screenshot({ path: fullPath, fullPage: true });
    screenshots.push(path.posix.join('screenshots', screenshotCtx.dateIso, filename));
  } catch {
    // Never fail a passing journey because of a screenshot write error.
  }
}

async function extractLocalStorageEntries(page) {
  return page.evaluate(() => {
    const entries = [];
    for (let i = 0; i < localStorage.length; i++) {
      const name = localStorage.key(i);
      if (name === null) continue;
      const value = localStorage.getItem(name);
      if (value !== null) entries.push({ name, value });
    }
    entries.sort((a, b) => a.name.localeCompare(b.name));
    return entries;
  });
}

async function answerMixedQuizQuestion(page, { deliberatelyWrong = false } = {}) {
  const q = page.locator('#mixedQuizQuestion .mixed-quiz-question');
  await q.waitFor({ state: 'visible', timeout: 10_000 });
  const mode = await q.getAttribute('data-response-mode');
  const accepted = await q.getAttribute('data-accepted-answer');

  if (mode === 'typed') {
    const input = page.locator('#mixedQuizAnswerInput');
    await input.waitFor({ state: 'visible', timeout: 8_000 });
    await input.fill(deliberatelyWrong ? 'feilsvar_kaos_99' : (accepted || 'hola'));
    await input.press('Enter');
  } else if (mode === 'select') {
    const select = page.locator('#mixedQuizSelect');
    await select.waitFor({ state: 'visible', timeout: 8_000 });
    if (!deliberatelyWrong && accepted) {
      const options = await select.locator('option').allTextContents();
      const idx = options.findIndex((text) => text.trim() === accepted.trim());
      await select.selectOption({ index: idx > 0 ? idx : 1 });
    } else {
      await select.selectOption({ index: 1 });
    }
    await page.locator('#mixedQuizQuestion button:has-text("Sjekk svar")').click();
  } else {
    const matching = !deliberatelyWrong && accepted
      ? page.locator('#mixedQuizQuestion').getByRole('button', { name: accepted, exact: true })
      : null;
    if (matching && (await matching.count())) {
      await matching.first().click();
    } else {
      await page.locator('#mixedQuizQuestion [data-mixed-answer]').first().click();
    }
  }

  const nextBtn = page.locator('#mixedQuizFeedback [data-feedback-next]');
  await nextBtn.waitFor({ state: 'visible', timeout: 8_000 });
  return nextBtn;
}

async function runMixedQuizSlice(page, count) {
  await page.locator('#homeStartMixedQuizBtn').waitFor({ state: 'visible', timeout: 10_000 });
  await page.locator('#homeStartMixedQuizBtn').click();
  await page.locator('#mixedQuizStudy').waitFor({ state: 'visible', timeout: 10_000 });

  let completed = 0;
  for (let i = 0; i < count; i++) {
    const nextBtn = await answerMixedQuizQuestion(page);
    await nextBtn.click();
    completed += 1;
    const resultVisible = await page.locator('#mixedQuizResult').isVisible().catch(() => false);
    if (resultVisible) break;
  }

  if (await page.locator('#mixedQuizStudy').isVisible().catch(() => false)) {
    const exitBtn = page.locator('#mixedQuizStudy button:has-text("Avslutt")');
    if (await exitBtn.isVisible().catch(() => false)) {
      page.once('dialog', (dialog) => dialog.accept());
      await exitBtn.click();
    }
  } else if (await page.locator('#mixedQuizResult').isVisible().catch(() => false)) {
    const homeBtn = page.locator('#mixedQuizResult button').first();
    if (await homeBtn.isVisible().catch(() => false)) await homeBtn.click();
  }
  await page.locator('.nav-bar').waitFor({ state: 'visible', timeout: 10_000 });
  return completed;
}

async function runVocabSlice(page, targetOrigin, count = 2) {
  await openNavItem(page, '#navVocab');
  await page.locator('.vocab-mode-card[data-vocab-mode="mixed"]').waitFor({ state: 'visible', timeout: 10_000 });
  await page.locator('.vocab-mode-card[data-vocab-mode="mixed"]').click();
  await page.locator('#vocabSettings button:has-text("Velg alle")').click();
  await page.locator('#vocabModeStartAction button:has-text("Start gloseøkt")').click();
  await page.locator('#vocabStudy').waitFor({ state: 'visible', timeout: 10_000 });

  let audioChecked = false;
  let completed = 0;
  for (let i = 0; i < count; i++) {
    if (await page.locator('#typedVocabInput').isVisible().catch(() => false)) {
      const expected = await page.locator('#typedVocabInput').getAttribute('data-expected').catch(() => null);
      await page.locator('#typedVocabInput').fill(expected || 'hola');
      await page.locator('#typedVocabInput').press('Enter');
      await checkApprovedAudioContract(page, targetOrigin).then((ok) => {
        if (ok) audioChecked = true;
      });
      await page.locator('#buttonArea [data-feedback-next]').click();
    } else if (await page.locator('#vocabSelect').isVisible().catch(() => false)) {
      await page.locator('#vocabSelect').selectOption({ index: 1 });
      await page.locator('#buttonArea button:has-text("Sjekk svar")').click();
      await checkApprovedAudioContract(page, targetOrigin).then((ok) => {
        if (ok) audioChecked = true;
      });
      await page.locator('#buttonArea [data-feedback-next]').click();
    } else {
      await page.locator('#flashcardArea .flashcard').click();
      await checkApprovedAudioContract(page, targetOrigin).then((ok) => {
        if (ok) audioChecked = true;
      });
      await page.locator('#buttonArea .rating-good').click();
    }
    completed += 1;
  }

  page.once('dialog', (dialog) => dialog.accept());
  await page.locator('#vocabStudy button:has-text("Avslutt")').click();
  await page.locator('.nav-bar').waitFor({ state: 'visible', timeout: 10_000 });
  return { completed, audioChecked };
}

async function checkApprovedAudioContract(page, targetOrigin) {
  const autoToggle = page.locator('[data-approved-audio-auto-toggle]:visible').first();
  if (await autoToggle.count()) {
    const pressed = await autoToggle.getAttribute('aria-pressed');
    if (pressed !== 'false') {
      throw new Error(`Autolyd-knappen må være av som standard (aria-pressed="false"), fikk "${pressed}"`);
    }
  }
  const audioEl = page.locator('[data-approved-audio-path]:visible').first();
  if (await audioEl.count()) {
    const audioPath = await audioEl.getAttribute('data-approved-audio-path');
    if (audioPath) {
      const audioUrl = new URL(audioPath, `${targetOrigin}/`).toString();
      const resp = await page.request.get(audioUrl);
      if (resp.status() !== 200) {
        throw new Error(`Godkjent ordlyd ${audioPath} svarte HTTP ${resp.status()}`);
      }
      return true;
    }
  }
  return false;
}

async function runVerbSlice(page, count = 2) {
  await openNavItem(page, '#navVerbs');
  await page.locator('#startRecommendedVerbBtn').waitFor({ state: 'visible', timeout: 10_000 });
  await page.locator('#startRecommendedVerbBtn').click();
  let completed = 0;
  for (let i = 0; i < count; i++) {
    const input = page.locator('#verbInput');
    await input.waitFor({ state: 'visible', timeout: 8_000 });
    const expected = await input.getAttribute('data-expected');
    await input.fill(expected || 'hablo');
    await input.press('Enter');
    await page.locator('#verbFeedback [data-feedback-next]').click();
    completed += 1;
  }
  page.once('dialog', (dialog) => dialog.accept());
  await page.locator('#verbExercise button:has-text("Avslutt")').click();
  await page.locator('.nav-bar').waitFor({ state: 'visible', timeout: 10_000 });
  return completed;
}

async function runGrammarSlice(page, count = 1) {
  await openNavItem(page, '#navGrammar');
  await page.locator('#grammarTopicGrid button').first().waitFor({ state: 'visible', timeout: 10_000 });
  await page.locator('#grammarTopicGrid button').first().click();

  // First visit shows theory + "Start øvelser"; returning visit can jump straight into an active exercise.
  const startBtn = page.locator('#grammarExerciseArea button:has-text("Start øvelser")');
  const exerciseControl = page.locator('#grammarAnswerInput, #grammarSelect, #grammarExerciseArea .grammar-option').first();
  await Promise.race([
    startBtn.waitFor({ state: 'visible', timeout: 10_000 }),
    exerciseControl.waitFor({ state: 'visible', timeout: 10_000 }),
  ]);
  if (await startBtn.isVisible().catch(() => false)) {
    await startBtn.click();
  }

  let completed = 0;
  for (let i = 0; i < count; i++) {
    if (await page.locator('#grammarAnswerInput').isVisible().catch(() => false)) {
      const expected = await page.locator('#grammarAnswerInput').getAttribute('data-expected').catch(() => null);
      await page.locator('#grammarAnswerInput').fill(expected || 'el');
      await page.locator('#grammarAnswerInput').press('Enter');
    } else if (await page.locator('#grammarSelect').isVisible().catch(() => false)) {
      await page.locator('#grammarSelect').selectOption({ index: 1 });
      await page.locator('#grammarSubmitBtn').click();
    } else {
      await page.locator('#grammarExerciseArea .grammar-option').first().click();
    }
    await page.locator('#grammarFeedback [data-feedback-next]').click();
    completed += 1;
  }
  page.once('dialog', (dialog) => dialog.accept());
  await page.locator('#grammarExercise button:has-text("Avslutt")').click();
  await page.locator('.nav-bar').waitFor({ state: 'visible', timeout: 10_000 });
  return completed;
}

async function ensureStudentOnboarded(page, { spec, target, runDiagnosisOnDay1 = false, hasPriorState }) {
  await page.goto(`${target}/`, { waitUntil: 'domcontentloaded' });
  if (hasPriorState) {
    await page.locator('#mainApp').waitFor({ state: 'visible', timeout: 12_000 });
    const welcomeVisible = await page.locator('#welcomeScreen').isVisible().catch(() => false);
    if (welcomeVisible) {
      throw new Error(`${spec.id}: returnerende elev ble sendt tilbake til velkomstskjermen`);
    }
    return 'returning';
  }

  await page.locator('#welcomeScreen').waitFor({ state: 'visible', timeout: 12_000 });
  const trackCard = page.locator(`.welcome-track-card[data-welcome-track="${spec.track}"]`);
  if (await trackCard.isVisible().catch(() => false)) {
    await trackCard.click();
  }
  await page.locator('#studentNameInput').fill(spec.displayName);

  if (runDiagnosisOnDay1) {
    await page.locator('#welcomeDiagnosisBtn').click();
    await page.locator('#diagnosisPanel').waitFor({ state: 'visible', timeout: 10_000 });
    for (let step = 0; step < 30; step++) {
      const homeVisible = await page.locator('#homePage').isVisible().catch(() => false);
      const diagHidden = await page.locator('#diagnosisPanel').isHidden().catch(() => true);
      if (homeVisible && diagHidden) break;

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
    await page.locator('#homePage').waitFor({ state: 'visible', timeout: 12_000 });
    return 'day1-diagnosis';
  }

  await page.locator('.login-btn-primary').click();
  await page.locator('#mainApp').waitFor({ state: 'visible', timeout: 12_000 });
  return 'day1-direct';
}

async function runUngdomsskoleDaglig({ page, spec, options, hasPriorState, screenshotCtx, screenshots }) {
  const branch = await ensureStudentOnboarded(page, {
    spec,
    target: options.target,
    runDiagnosisOnDay1: true,
    hasPriorState,
  });
  await captureStepScreenshot(page, screenshotCtx, spec.id, 'home', screenshots);

  let exercisesAttempted = 0;
  exercisesAttempted += await runMixedQuizSlice(page, Math.min(options.maxExercises, 3));
  const vocab = await runVocabSlice(page, options.target, 2);
  exercisesAttempted += vocab.completed;
  exercisesAttempted += await runVerbSlice(page, 2);
  exercisesAttempted += await runGrammarSlice(page, 1);

  await openNavItem(page, '#navBrainmap');
  await page.locator('#brainmapPage').waitFor({ state: 'visible', timeout: 10_000 });
  await captureStepScreenshot(page, screenshotCtx, spec.id, 'brainmap', screenshots);

  return { branch, exercisesAttempted, details: { audioChecked: vocab.audioChecked } };
}

async function runVgsEksamen({ page, spec, options, hasPriorState, dateIso, screenshotCtx, screenshots }) {
  const branch = await ensureStudentOnboarded(page, {
    spec,
    target: options.target,
    runDiagnosisOnDay1: false,
    hasPriorState,
  });

  let exercisesAttempted = 0;
  exercisesAttempted += await runMixedQuizSlice(page, 2);
  exercisesAttempted += await runVerbSlice(page, 2);

  // Listening story with pre-recorded audio (0 TTS)
  await openNavItem(page, '#navDictation');
  const firstStoryBtn = page.locator('#listeningStoryList .listening-story-card button').first();
  await firstStoryBtn.waitFor({ state: 'visible', timeout: 10_000 });
  await firstStoryBtn.click();
  const audioSrc = await page.locator('#listeningStoryAudio').getAttribute('src', { timeout: 8_000 });
  if (!audioSrc || !/audio\//i.test(audioSrc)) {
    throw new Error(`Lyttehistorie mangler lokal forhåndsinnspilt lydsti (fikk "${audioSrc}")`);
  }
  const audioResp = await page.request.get(new URL(audioSrc, `${options.target}/`).toString());
  if (audioResp.status() !== 200) {
    throw new Error(`Lyttehistorie-lydfil ${audioSrc} svarte HTTP ${audioResp.status()}`);
  }
  await page.locator('#listeningExercise .study-header button').click();

  // Navigate to /eksamen/ without ?spor= and verify vgs-2 level inheritance + persistent exam draft
  await page.goto(`${options.target}/eksamen/`, { waitUntil: 'domcontentloaded' });
  const vgs2Tab = page.locator('.track-tab[data-track="vgs-2"]');
  await vgs2Tab.waitFor({ state: 'visible', timeout: 10_000 });
  const pressed = await vgs2Tab.getAttribute('aria-pressed');
  if (pressed !== 'true') {
    throw new Error(`Forventet nivåarv til vgs-2 på /eksamen/, men aria-pressed="${pressed}"`);
  }

  const writingBox = page.locator('#vgsShortWritingTextarea, #vgsWritingTextarea, textarea[data-draft-field]').first();
  await writingBox.waitFor({ state: 'visible', timeout: 10_000 });
  const previousText = await writingBox.inputValue();
  const marker = `Dagbok ${dateIso}: En mi opinión, practicar español cada día ayuda mucho.`;
  const nextText = previousText.includes(dateIso)
    ? previousText
    : (previousText ? `${previousText.slice(-300)}\n${marker}` : marker);
  await writingBox.fill(nextText);
  await page.waitForTimeout(300);
  await captureStepScreenshot(page, screenshotCtx, spec.id, 'eksamen', screenshots);

  await page.reload({ waitUntil: 'domcontentloaded' });
  const reloadedBox = page.locator('#vgsShortWritingTextarea, #vgsWritingTextarea, textarea[data-draft-field]').first();
  await reloadedBox.waitFor({ state: 'visible', timeout: 10_000 });
  const persistedText = await reloadedBox.inputValue();
  if (!persistedText.includes(marker)) {
    throw new Error('Eksamenskladd ble ikke bevart etter sideoppdatering på /eksamen/');
  }

  // Return to main app so localStorage export includes both main + exam keys on same origin
  await page.goto(`${options.target}/`, { waitUntil: 'domcontentloaded' });
  await page.locator('#mainApp').waitFor({ state: 'visible', timeout: 10_000 });

  return {
    branch,
    exercisesAttempted,
    details: {
      listeningAudioVerified: true,
      examDraftVerified: true,
      levelInherited: 'vgs-2',
    },
  };
}

async function runUkentligRetur({ page, spec, options, hasPriorState, screenshotCtx, screenshots }) {
  const branch = await ensureStudentOnboarded(page, {
    spec,
    target: options.target,
    runDiagnosisOnDay1: false,
    hasPriorState,
  });

  if (!hasPriorState) {
    // Seed a real 7-day Kapittel-QR focus on Day 1 so next Monday's run verifies clean expiration
    await page.evaluate(() => {
      const now = Date.now();
      localStorage.setItem(
        'spansk123_teacherFocus_v1',
        JSON.stringify({
          title: 'Ukentlig QA-fokus',
          level: 'ungdomsskole',
          grammarTopicId: 'articles',
          setAt: new Date(now).toISOString(),
          expiresAt: new Date(now + 6 * 24 * 60 * 60 * 1000).toISOString(),
        }),
      );
    });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('#mainApp').waitFor({ state: 'visible', timeout: 10_000 });
  }

  let exercisesAttempted = 0;
  exercisesAttempted += await runMixedQuizSlice(page, 2);
  const vocab = await runVocabSlice(page, options.target, 2);
  exercisesAttempted += vocab.completed;

  await openNavItem(page, '#navBrainmap');
  await page.locator('#brainmapPage').waitFor({ state: 'visible', timeout: 10_000 });
  await captureStepScreenshot(page, screenshotCtx, spec.id, 'brainmap', screenshots);

  return { branch, exercisesAttempted, details: { audioChecked: vocab.audioChecked } };
}

async function runMobilKaos({ page, spec, options, hasPriorState, screenshotCtx, screenshots }) {
  const branch = await ensureStudentOnboarded(page, {
    spec,
    target: options.target,
    runDiagnosisOnDay1: false,
    hasPriorState,
  });
  await assertNoHorizontalOverflow(page, `${spec.id}:home`);

  await page.locator('#homeStartMixedQuizBtn').click();
  await page.locator('#mixedQuizStudy').waitFor({ state: 'visible', timeout: 10_000 });

  // Active session must hide footer so fast taps cannot escape
  const footerVisible = await page.locator('.app-footer').isVisible().catch(() => false);
  if (footerVisible) {
    throw new Error('mobil-kaos: .app-footer var synlig midt i aktiv quizøkt');
  }

  // Deliberately answer wrong + double-click Next spam guard
  const nextBtn = await answerMixedQuizQuestion(page, { deliberatelyWrong: true });
  const box = await nextBtn.boundingBox();
  if (box) {
    await page.mouse.dblclick(box.x + box.width / 2, box.y + box.height / 2);
  } else {
    await nextBtn.click();
  }

  // Simulate background tab switch + reload mid-session
  await page.evaluate(() => {
    document.dispatchEvent(new Event('visibilitychange'));
    window.dispatchEvent(new Event('blur'));
  });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('#mainApp').waitFor({ state: 'visible', timeout: 10_000 });
  await page.locator('.nav-bar').waitFor({ state: 'visible', timeout: 10_000 });
  await assertNoHorizontalOverflow(page, `${spec.id}:after-reload`);

  await openNavItem(page, '#navBrainmap');
  await page.locator('#brainmapPage').waitFor({ state: 'visible', timeout: 10_000 });
  await assertNoHorizontalOverflow(page, `${spec.id}:brainmap`);
  await captureStepScreenshot(page, screenshotCtx, spec.id, 'mobile-brainmap', screenshots);

  return { branch, exercisesAttempted: 1, details: { reloadRecovered: true } };
}

async function runBackupMigrering({
  page,
  spec,
  options,
  hasPriorState,
  personaStateDir,
  isMondayUtc,
  screenshotCtx,
  screenshots,
}) {
  const branch = await ensureStudentOnboarded(page, {
    spec,
    target: options.target,
    runDiagnosisOnDay1: false,
    hasPriorState,
  });

  const exercisesAttempted = await runMixedQuizSlice(page, 2);

  // 1. Download current backup via real Settings UI
  await openNavItem(page, '.logout-btn');
  const modal = page.locator('.settings-modal');
  await modal.waitFor({ state: 'visible', timeout: 8_000 });
  await modal.locator('details summary:has-text("Sikkerhetskopi")').click();

  const downloadPromise = page.waitForEvent('download', { timeout: 10_000 });
  await modal.getByRole('button', { name: /Last ned fremgang/ }).click();
  const download = await downloadPromise;
  const failure = await download.failure();
  if (failure) throw new Error(`Nedlasting av sikkerhetskopi feilet: ${failure}`);
  const dlPath = await download.path();
  const exportedJson = await readFile(dlPath, 'utf8');
  const parsedExport = JSON.parse(exportedJson);
  if (parsedExport.version !== 'spansk123_export_v1' || parsedExport.studentName !== spec.displayName) {
    throw new Error(`Ugyldig eksportformat (version=${parsedExport.version}, name=${parsedExport.studentName})`);
  }

  fs.mkdirSync(personaStateDir, { recursive: true });
  fs.writeFileSync(path.join(personaStateDir, 'export-latest.json'), exportedJson, 'utf8');

  // 2. Delete all local data via UI -> confirm welcome screen
  page.once('dialog', (dialog) => dialog.accept());
  await modal.getByRole('button', { name: /Slett all data/ }).click();
  await page.locator('#welcomeScreen').waitFor({ state: 'visible', timeout: 10_000 });

  // 3. On Mondays (or forceAll), also verify frozen legacy v1 backup imports cleanly
  let legacyImportVerified = false;
  if ((isMondayUtc || options.forceAll) && fs.existsSync(options.legacyExportPath)) {
    const legacyBuffer = fs.readFileSync(options.legacyExportPath);
    const chooser1Promise = page.waitForEvent('filechooser', { timeout: 8_000 });
    await page.locator('#welcomeSecondarySection button:has-text("Importer fremgang fra fil")').click();
    const chooser1 = await chooser1Promise;
    await chooser1.setFiles({
      name: 'legacy-export-v1.json',
      mimeType: 'application/json',
      buffer: legacyBuffer,
    });
    await page.locator('#mainApp').waitFor({ state: 'visible', timeout: 12_000 });
    const legacyName = await page.evaluate(() => localStorage.getItem('spansk123_studentName'));
    if (legacyName !== 'Arkiv Kanari') {
      throw new Error(`Frossen arkivimport gjenopprettet feil navn: "${legacyName}"`);
    }
    legacyImportVerified = true;

    // Reset again before restoring today's live persona backup
    await openNavItem(page, '.logout-btn');
    await modal.waitFor({ state: 'visible', timeout: 8_000 });
    await modal.locator('details summary:has-text("Sikkerhetskopi")').click();
    page.once('dialog', (dialog) => dialog.accept());
    await modal.getByRole('button', { name: /Slett all data/ }).click();
    await page.locator('#welcomeScreen').waitFor({ state: 'visible', timeout: 10_000 });
  }

  // 4. Import today's backup back via file chooser
  const chooser2Promise = page.waitForEvent('filechooser', { timeout: 8_000 });
  await page.locator('#welcomeSecondarySection button:has-text("Importer fremgang fra fil")').click();
  const chooser2 = await chooser2Promise;
  await chooser2.setFiles({
    name: 'spansk123-backup-migrering.json',
    mimeType: 'application/json',
    buffer: Buffer.from(exportedJson, 'utf8'),
  });
  await page.locator('#mainApp').waitFor({ state: 'visible', timeout: 12_000 });
  const restoredName = await page.evaluate(() => localStorage.getItem('spansk123_studentName'));
  if (restoredName !== spec.displayName) {
    throw new Error(`Eksport/import-rundtur mistet elevnavn (fikk "${restoredName}")`);
  }
  await captureStepScreenshot(page, screenshotCtx, spec.id, 'restored', screenshots);

  return {
    branch,
    exercisesAttempted,
    details: { roundTripVerified: true, legacyImportVerified },
  };
}

async function runLaererUtenFeide({ page, spec, options, screenshotCtx, screenshots }) {
  // 1. /laerer/ -> build Kapittel-QR link and open it as student
  const laererResp = await page.goto(`${options.target}/laerer/`, { waitUntil: 'domcontentloaded' });
  if (!laererResp || laererResp.status() !== 200) {
    throw new Error(`/laerer/ svarte HTTP ${laererResp?.status() ?? 0}`);
  }
  await page.locator('#chapterQrTitle').fill('QA Kapittel 4');
  await page.locator('#chapterQrWords').fill('hola - hei\ngracias - takk\nel libro - boken');
  await page.locator('#chapterQrGenerateBtn').click();
  await page.locator('#chapterQrOutput').waitFor({ state: 'visible', timeout: 8_000 });
  const generatedLink = await page.locator('#chapterQrLinkInput').inputValue();
  if (!generatedLink.includes('#kapittel=')) {
    throw new Error(`Kapittel-QR genererte uventet lenke: "${generatedLink}"`);
  }
  const svgCount = await page.locator('#chapterQrSvgWrap svg').count();
  if (svgCount < 1) {
    throw new Error('Kapittel-QR genererte ingen SVG');
  }
  await captureStepScreenshot(page, screenshotCtx, spec.id, 'laerer-qr', screenshots);

  // Open generated Kapittel-QR link on target origin
  const qrHash = generatedLink.slice(generatedLink.indexOf('#'));
  await page.goto(`${options.target}/${qrHash}`, { waitUntil: 'domcontentloaded' });
  await page.locator('body').waitFor({ state: 'visible', timeout: 8_000 });

  // 2. Teacher preview (?demo=laerer)
  await page.goto(`${options.target}/?demo=laerer`, { waitUntil: 'domcontentloaded' });
  await page.locator('#mainApp').waitFor({ state: 'visible', timeout: 10_000 });

  // 3. /undervisning/ free lesson + Tavlemodus + elev.html + PDF/audio HTTP 200
  const undervisningResp = await page.goto(`${options.target}/undervisning/jul-spania-chile/`, {
    waitUntil: 'domcontentloaded',
  });
  if (!undervisningResp || undervisningResp.status() !== 200) {
    throw new Error(`/undervisning/jul-spania-chile/ svarte HTTP ${undervisningResp?.status() ?? 0}`);
  }
  const boardBtn = page.getByRole('button', { name: 'Tavlemodus' });
  await boardBtn.waitFor({ state: 'visible', timeout: 8_000 });
  await boardBtn.click();
  const board = page.locator('#boardModeOverlay');
  await board.waitFor({ state: 'visible', timeout: 8_000 });

  await page.keyboard.press('ArrowRight');
  const stageHeading = await board.locator('.board-stage-heading').innerText();
  if (!stageHeading.includes('2. Skriv')) {
    throw new Error(`Tavlemodus gikk ikke til 2. Skriv (fikk "${stageHeading}")`);
  }
  const hiddenExampleText = await board.locator('.board-stage-body').innerText();
  if (hiddenExampleText.includes('Mi familia cena junta.')) {
    throw new Error('Tavlemodus lekket eksempelsvar før lærer klikket «Vis eksempelsvar»');
  }
  await board.getByRole('button', { name: 'Vis eksempelsvar' }).click();
  const revealedText = await board.locator('.board-stage-body').innerText();
  if (!revealedText.includes('Mi familia cena junta.')) {
    throw new Error('Tavlemodus viste ikke eksempelsvar etter klikk');
  }
  await captureStepScreenshot(page, screenshotCtx, spec.id, 'tavlemodus', screenshots);
  await page.keyboard.press('Escape');
  await board.waitFor({ state: 'hidden', timeout: 8_000 });

  const elevResp = await page.goto(`${options.target}/undervisning/jul-spania-chile/elev.html`, {
    waitUntil: 'domcontentloaded',
  });
  if (!elevResp || elevResp.status() !== 200) {
    throw new Error(`elev.html svarte HTTP ${elevResp?.status() ?? 0}`);
  }

  const pdfResp = await page.request.get(`${options.target}/undervisning/jul-spania-chile/partnerkort.pdf`);
  if (pdfResp.status() !== 200) {
    throw new Error(`partnerkort.pdf svarte HTTP ${pdfResp.status()}`);
  }

  return {
    branch: 'teacher-open-flow',
    exercisesAttempted: 0,
    details: { chapterQrVerified: true, boardModeVerified: true, pdfVerified: true },
  };
}

async function runPreflightChecks(browser, targetOrigin) {
  const context = await browser.newContext({
    userAgent: SYNTHETIC_MONITOR_USER_AGENT,
    serviceWorkers: 'block',
    extraHTTPHeaders: { DNT: '1', 'Sec-GPC': '1' },
  });
  const page = await context.newPage();
  try {
    const resp = await page.goto(`${targetOrigin}/`, { waitUntil: 'domcontentloaded', timeout: 25_000 });
    if (!resp || resp.status() !== 200) {
      throw new Error(`Preflight ${targetOrigin}/ svarte HTTP ${resp?.status() ?? 0}`);
    }
    const appBuild = await page.locator('meta[name="app-build"]').getAttribute('content');
    if (!appBuild) throw new Error('Mangler meta[name="app-build"] på forsiden');

    const swResp = await page.request.get(`${targetOrigin}/sw.js`);
    if (swResp.status() !== 200) throw new Error(`sw.js svarte HTTP ${swResp.status()}`);
    const swText = await swResp.text();
    const swMatch = swText.match(/const\s+APP_BUILD\s*=\s*'([^']+)'/);
    if (!swMatch || swMatch[1] !== appBuild) {
      throw new Error(`APP_BUILD-avvik mellom HTML (${appBuild}) og sw.js (${swMatch?.[1] || 'mangler'})`);
    }

    const cssResp = await page.request.get(`${targetOrigin}/dist/tailwind.css`);
    if (cssResp.status() !== 200) throw new Error(`dist/tailwind.css svarte HTTP ${cssResp.status()}`);
    return appBuild;
  } finally {
    await context.close();
  }
}

async function main() {
  const options = parseLocalCohortArgs(process.argv.slice(2));
  const now = new Date();
  const dateIso = now.toISOString().slice(0, 10);
  const isMondayUtc = now.getUTCDay() === 1;
  const plan = selectLocalPersonasForRun({
    persona: options.persona,
    forceAll: options.forceAll,
    now,
  });

  if (options.dryCheckConfig) {
    console.log(
      JSON.stringify(
        {
          target: options.target,
          dateIso,
          isMondayUtc,
          stateDir: options.stateDir,
          outDir: options.outDir,
          legacyExportExists: fs.existsSync(options.legacyExportPath),
          personas: plan.map((p) => ({
            id: p.spec.id,
            shouldRun: p.shouldRun,
            skipReason: p.skipReason,
          })),
        },
        null,
        2,
      ),
    );
    return;
  }

  fs.mkdirSync(options.outDir, { recursive: true });
  fs.mkdirSync(options.stateDir, { recursive: true });

  const screenshotCtx = {
    enabled: options.captureScreenshots,
    dateIso,
    dir: path.join(options.outDir, 'screenshots', dateIso),
  };

  const startedAt = now.toISOString();
  const personaResults = [];
  let appBuild = null;
  let fatalError = null;
  let browser;

  try {
    browser = await chromium.launch({ headless: true });
    appBuild = await runPreflightChecks(browser, options.target);

    for (const item of plan) {
      const { spec, shouldRun, skipReason } = item;
      if (!shouldRun) {
        personaResults.push({
          id: spec.id,
          viewportLabel: spec.viewportLabel,
          ok: true,
          skipped: true,
          skipReason,
        });
        continue;
      }

      const personaStateDir = path.join(options.stateDir, spec.id);
      const storageSnapshotPath = path.join(personaStateDir, 'local-storage.json');
      const metaPath = path.join(personaStateDir, 'meta.json');
      const savedSnapshot = safeReadJson(storageSnapshotPath, null);
      const prevMeta = safeReadJson(metaPath, { runCount: 0, firstRunDate: null, lastRunDate: null });
      const hasPriorState = Boolean(savedSnapshot?.entries?.length);
      const beforeMetrics = summarizeLocalStorageMetrics(savedSnapshot?.entries || []);
      const screenshots = [];

      const storageState = buildStorageStateForOrigin(options.target, savedSnapshot);
      const context = await browser.newContext({
        userAgent: SYNTHETIC_MONITOR_USER_AGENT,
        viewport: spec.viewport,
        serviceWorkers: 'block',
        extraHTTPHeaders: { DNT: '1', 'Sec-GPC': '1' },
        ...(storageState ? { storageState } : {}),
      });

      const page = await context.newPage();
      page.setDefaultTimeout(20_000);
      const guards = await attachMonitoringGuards(page, {
        targetOrigin: options.target,
        checkAnalyticsHygiene: true,
        checkTypography: true,
      });

      const personaStart = Date.now();
      try {
        let outcome;
        if (spec.id === 'ungdomsskole-daglig') {
          outcome = await runUngdomsskoleDaglig({
            page,
            spec,
            options,
            hasPriorState,
            screenshotCtx,
            screenshots,
          });
        } else if (spec.id === 'vgs-eksamen') {
          outcome = await runVgsEksamen({
            page,
            spec,
            options,
            hasPriorState,
            dateIso,
            screenshotCtx,
            screenshots,
          });
        } else if (spec.id === 'ukentlig-retur') {
          outcome = await runUkentligRetur({
            page,
            spec,
            options,
            hasPriorState,
            screenshotCtx,
            screenshots,
          });
        } else if (spec.id === 'mobil-kaos') {
          outcome = await runMobilKaos({
            page,
            spec,
            options,
            hasPriorState,
            screenshotCtx,
            screenshots,
          });
        } else if (spec.id === 'backup-migrering') {
          outcome = await runBackupMigrering({
            page,
            spec,
            options,
            hasPriorState,
            personaStateDir,
            isMondayUtc,
            screenshotCtx,
            screenshots,
          });
        } else if (spec.id === 'laerer-uten-feide') {
          outcome = await runLaererUtenFeide({
            page,
            spec,
            options,
            screenshotCtx,
            screenshots,
          });
        } else {
          throw new Error(`Ukjent persona: ${spec.id}`);
        }

        await guards.assertClean(spec.id);

        const afterEntries = await extractLocalStorageEntries(page);
        const afterMetrics = summarizeLocalStorageMetrics(afterEntries);
        assertLocalPersonaProgress({
          personaId: spec.id,
          exercisesAttempted: outcome.exercisesAttempted,
          afterMetrics,
          details: outcome.details,
        });

        // Persist updated rolling state for next day's cron run
        if (spec.id !== 'laerer-uten-feide' && afterEntries.length > 0) {
          safeWriteJson(storageSnapshotPath, {
            personaId: spec.id,
            updatedAt: new Date().toISOString(),
            appBuild,
            entries: afterEntries,
          });
        }
        const nextMeta = {
          personaId: spec.id,
          runCount: (prevMeta.runCount || 0) + 1,
          firstRunDate: prevMeta.firstRunDate || dateIso,
          lastRunDate: dateIso,
          lastAppBuild: appBuild,
          lastMetrics: afterMetrics,
        };
        safeWriteJson(metaPath, nextMeta);

        personaResults.push({
          id: spec.id,
          viewportLabel: spec.viewportLabel,
          ok: true,
          skipped: false,
          runCount: nextMeta.runCount,
          branch: outcome.branch,
          exercisesAttempted: outcome.exercisesAttempted,
          beforeMetrics,
          afterMetrics,
          details: outcome.details,
          screenshots,
          durationMs: Date.now() - personaStart,
        });
      } catch (err) {
        const message = redactSecrets(err instanceof Error ? err.message : String(err), []);
        await captureStepScreenshot(page, screenshotCtx, spec.id, 'failure', screenshots);
        personaResults.push({
          id: spec.id,
          viewportLabel: spec.viewportLabel,
          ok: false,
          skipped: false,
          error: message,
          runtime: guards.snapshot(),
          screenshots,
          durationMs: Date.now() - personaStart,
        });
      } finally {
        await context.close();
      }
    }
  } catch (err) {
    fatalError = err instanceof Error ? err.message : String(err);
  } finally {
    if (browser) await browser.close();
  }

  const journal = buildLocalCohortJournal({
    dateIso,
    target: options.target,
    startedAt,
    appBuild,
    personas: personaResults,
    error: fatalError,
  });

  safeWriteJson(path.join(options.outDir, `living-local-cohort-${dateIso}.json`), journal);
  safeWriteJson(path.join(options.outDir, 'living-local-cohort-latest.json'), journal);

  console.log(JSON.stringify(journal.summary));
  if (!journal.ok) {
    const failedLines = journal.personas
      .filter((p) => !p.ok && !p.skipped)
      .map((p) => `- ${p.id}: ${p.error}`);
    if (journal.error) failedLines.unshift(`- fatal: ${journal.error}`);
    console.error(`Living local cohort feilet:\n${failedLines.join('\n')}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
