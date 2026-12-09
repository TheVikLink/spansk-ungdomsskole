import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import {
  assertSingleVisibleMainView,
  attachRuntimeGuards,
  createSeededRng,
  dirtyStoragePresets,
  dispatchRepeatKey,
  injectHumanChaos,
  startAppHttpServer,
} from './helpers/chaos-harness.js';
import { openNavItem } from './helpers/nav.js';

let server;

test.beforeAll(async () => {
  server = await startAppHttpServer();
});

test.afterAll(async () => {
  await server.close();
});

async function onboardViaUi(page, name = 'Kontrakt Elev', track = 'a0') {
  await page.goto(server.url);
  await expect(page.locator('#welcomeScreen')).toBeVisible();
  if (track && track !== 'a0') {
    await page.locator(`.welcome-track-card[data-welcome-track="${track}"]`).click();
  }
  await page.locator('#studentNameInput').fill(name);
  await page.locator('.login-btn-primary').click();
  await expect(page.locator('#mainApp')).toBeVisible();
}

test.describe('Lag 1: Tverrgående kontrakter og kaos-E2E', () => {
  for (const viewport of [
    { name: 'desktop', width: 1280, height: 800 },
    { name: 'mobile', width: 390, height: 844 },
  ]) {
    test(`Kontrakt A (${viewport.name}): tastatur, repeat-vern, fokus og autolyd av på tvers av 5 øvingsflater`, async ({ page }) => {
      test.setTimeout(90000);
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      const guards = await attachRuntimeGuards(page);

      // 1. Start rett inn i forenklet ungdomsskoleapp uten påtvunget plasseringstest
      await page.goto(server.url);
      await page.locator('#studentNameInput').fill(`Diagnose ${viewport.name}`);
      await page.locator('.login-btn-primary').click();
      await expect(page.locator('#homePage')).toBeVisible();

      // 2. Dagens quiz: tom Enter, feil svar, repeat-Space og autolyd av
      await page.locator('#homeStartMixedQuizBtn').click();
      await expect(page.locator('#mixedQuizStudy')).toBeVisible();

      const quizQ = page.locator('#mixedQuizQuestion .mixed-quiz-question');
      const quizMode = await quizQ.getAttribute('data-response-mode');
      if (quizMode === 'typed') {
        const input = page.locator('#mixedQuizAnswerInput');
        await input.focus();
        await input.press('Enter');
        await expect(page.locator('#mixedQuizFeedback')).toContainText('Skriv inn et svar');
        await input.fill('helt-feil-svar');
        await input.press('Enter');
      } else if (quizMode === 'select') {
        await page.locator('#mixedQuizQuestion button:has-text("Sjekk svar")').click();
        await expect(page.locator('#mixedQuizFeedback')).toContainText('Velg');
        await page.locator('#mixedQuizSelect').selectOption({ index: 1 });
        await page.locator('#mixedQuizQuestion button:has-text("Sjekk svar")').click();
      } else {
        const choices = page.locator('#mixedQuizQuestion [data-mixed-answer]');
        await choices.first().click();
        // Dobbeltklikk på annet valg skal ikke overstyre svar eller krasje
        if ((await choices.count()) > 1) {
          await choices.nth(1).click({ force: true });
        }
      }

      const quizNext = page.locator('#mixedQuizFeedback [data-feedback-next]');
      await expect(quizNext).toBeVisible();
      await expect(quizNext).toBeFocused();
      const quizAutoToggle = page.locator('#mixedQuizFeedback [data-approved-audio-auto-toggle]');
      if (await quizAutoToggle.count()) {
        await expect(quizAutoToggle).toHaveAttribute('aria-pressed', 'false');
      }
      await dispatchRepeatKey(page, '#mixedQuizFeedback [data-feedback-next]', ' ', 3);
      await expect(quizNext).toBeVisible();

      page.once('dialog', (dialog) => dialog.accept());
      await page.locator('#mixedQuizStudy button:has-text("Avslutt")').click();
      await expect(page.locator('.nav-bar')).toBeVisible();

      // 3. Verb: tom Enter avvises, feil svar med Enter viser fokusert [data-feedback-next]
      await openNavItem(page, '#navVerbs');
      await page.locator('#startRecommendedVerbBtn').click();
      await expect(page.locator('#verbExercise')).toBeVisible();

      const verbInput = page.locator('#verbInput');
      await verbInput.focus();
      await verbInput.press('Enter');
      await expect(page.locator('#verbCounter')).toContainText('1 /');
      await expect(page.locator('#verbFeedback')).toContainText('Skriv inn et svar');

      await verbInput.fill('feilverb');
      await verbInput.press('Enter');
      const verbNext = page.locator('#verbFeedback [data-feedback-next]');
      await expect(verbNext).toBeVisible();
      await expect(verbNext).toBeFocused();
      await dispatchRepeatKey(page, '#verbFeedback [data-feedback-next]', 'Enter', 3);
      await expect(page.locator('#verbCounter')).toContainText('1 /');

      page.once('dialog', (dialog) => dialog.accept());
      await page.locator('#verbExercise button:has-text("Avslutt")').click();

      // 4. Grammatikk: norsk kontekst uten undefined, feedback med fokusert [data-feedback-next]
      await openNavItem(page, '#navGrammar');
      await page.locator('#grammarTopicGrid button').first().click();
      await page.locator('#grammarExerciseArea button:has-text("Start øvelser")').click();
      await expect(page.locator('#grammarExerciseArea .grammar-exercise')).toBeVisible();

      const contextText = await page.locator('#grammarExerciseArea .grammar-norwegian-context').innerText();
      expect(contextText.toLowerCase()).not.toContain('undefined');

      if (await page.locator('#grammarAnswerInput').count()) {
        const gInput = page.locator('#grammarAnswerInput');
        await gInput.focus();
        await gInput.press('Enter');
        await expect(page.locator('#grammarFeedback')).toContainText('Skriv inn et svar');
        await gInput.fill('feilgrammatikk');
        await gInput.press('Enter');
      } else if (await page.locator('#grammarSelect').count()) {
        await page.locator('#grammarSelect').selectOption({ index: 1 });
        await page.locator('#grammarSubmitBtn').click();
      } else {
        await page.locator('#grammarExerciseArea .grammar-option').first().click();
      }

      const grammarNext = page.locator('#grammarFeedback [data-feedback-next]');
      await expect(grammarNext).toBeVisible();
      await expect(grammarNext).toBeFocused();

      page.once('dialog', (dialog) => dialog.accept());
      await page.locator('#grammarExercise button:has-text("Avslutt")').click();

      // 5. Gloser: start via UI, flipp kort med Enter, verifiser autolyd av og rating
      await openNavItem(page, '#navVocab');
      await page.locator('.vocab-mode-card[data-vocab-mode="mixed"]').click();
      await page.locator('#vocabSettings button:has-text("Velg alle")').click();
      await page.locator('#vocabModeStartAction button:has-text("Start gloseøkt")').click();
      await expect(page.locator('#vocabStudy')).toBeVisible();

      if (await page.locator('#typedVocabInput').count()) {
        await page.locator('#typedVocabInput').fill('feilglose');
        await page.locator('#typedVocabInput').press('Enter');
        const nextVocab = page.locator('#buttonArea [data-feedback-next]');
        await expect(nextVocab).toBeVisible();
        await expect(nextVocab).toBeFocused();
      } else if (await page.locator('#vocabSelect').count()) {
        await page.locator('#vocabSelect').selectOption({ index: 1 });
        await page.locator('#buttonArea button:has-text("Sjekk svar")').click();
      } else {
        const card = page.locator('#flashcardArea .flashcard');
        await expect(card).toBeVisible();
        await card.focus();
        await page.keyboard.press('Enter');
        const autoToggle = page.locator('#flashcardArea [data-approved-audio-auto-toggle]');
        if (await autoToggle.count()) {
          await expect(autoToggle).toHaveAttribute('aria-pressed', 'false');
        }
        await page.locator('#buttonArea .rating-good').click();
      }

      await guards.assertClean(`Kontrakt A (${viewport.name})`);
    });
  }

  test('Kontrakt B (390px): skitten lagring, fane-bytte, reload midt i økt og nettleserens Tilbake-knapp', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const guards = await attachRuntimeGuards(page);

    // Injiser korrupt + gammel localStorage før appstart
    await page.addInitScript((preset) => {
      if (!sessionStorage.getItem('__chaos_dirty_seeded')) {
        sessionStorage.setItem('__chaos_dirty_seeded', '1');
        localStorage.clear();
        for (const [k, v] of Object.entries(preset)) {
          localStorage.setItem(k, v);
        }
      }
    }, dirtyStoragePresets.corruptedAndLegacy);

    await page.goto(server.url);
    await expect(page.locator('#mainApp')).toBeVisible();
    await expect(page.locator('.nav-bar')).toBeVisible();

    // Start Dagens quiz og simuler fane-bytte + blur/focus midt i økten
    await page.locator('#homeStartMixedQuizBtn').click();
    await expect(page.locator('#mixedQuizStudy')).toBeVisible();
    await expect(page.locator('.nav-bar')).toBeHidden();

    const answerFirstQuestion = async () => {
      const q = page.locator('#mixedQuizQuestion .mixed-quiz-question');
      const mode = await q.getAttribute('data-response-mode');
      if (mode === 'typed') {
        await page.locator('#mixedQuizAnswerInput').fill('hola');
        await page.locator('#mixedQuizAnswerInput').press('Enter');
      } else if (mode === 'select') {
        await page.locator('#mixedQuizSelect').selectOption({ index: 1 });
        await page.locator('#mixedQuizQuestion button:has-text("Sjekk svar")').click();
      } else {
        await page.locator('#mixedQuizQuestion [data-mixed-answer]').first().click();
      }
    };

    await answerFirstQuestion();
    await expect(page.locator('#mixedQuizFeedback [data-feedback-next]')).toBeVisible();

    await injectHumanChaos(page, { tabSwitch: true, blurFocus: true });
    await expect(page.locator('#mixedQuizStudy')).toBeVisible();
    await page.locator('#mixedQuizFeedback [data-feedback-next]').click();
    await expect(page.locator('#mixedQuizCounter')).toContainText(/Oppgave 2 av|2 \//);

    // Reload midt i aktiv økt skal rydde body.in-practice-session og vise .nav-bar på 390px
    await page.reload();
    await expect(page.locator('#mainApp')).toBeVisible();
    await expect(page.locator('.nav-bar')).toBeVisible();
    expect(await page.evaluate(() => document.body.classList.contains('in-practice-session'))).toBe(false);

    // Naviger mellom Øv og Mitt nivå og test nettleserens Tilbake-knapp
    await page.locator('#navBrainmap').click();
    await expect(page.locator('#brainmapPage')).toBeVisible();
    await page.goBack();
    await expect(page.locator('#homePage')).toBeVisible();
    await expect(page.locator('.nav-bar')).toBeVisible();

    await guards.assertClean('Kontrakt B (skitten lagring + reload + Tilbake)');
  });

  test('Kontrakt C: seeded tilfeldig trinnstart + gyldig ungdomsskole-læringsfeed uten duplikater', async ({ page }) => {
    const rng = createSeededRng();
    const seedNote = `Seed=${rng.seed}`;
    await page.setViewportSize({ width: 390, height: 844 });
    const guards = await attachRuntimeGuards(page);

    const track = rng.pick(['a0', 'a1']);
    await page.goto(server.url);
    await page.locator(`.welcome-track-card[data-welcome-track="${track}"]`).click();
    await page.locator('#studentNameInput').fill(`Kaos-${rng.seed}`);
    await page.locator('.login-btn-primary').click();
    await expect(page.locator('#homePage'), `${seedNote}: did not land on homePage`).toBeVisible();

    const feedCards = page.locator('#homeLearningFeed article');
    expect(await feedCards.count(), `${seedNote}: homeLearningFeed must have cards`).toBeGreaterThanOrEqual(1);
    await expect(page.locator('#homePracticeShortcuts .home-shortcut-card')).toHaveCount(5);

    const cardIds = await page.locator('#homeFeedCards [data-home-feed-skill]').evaluateAll((els) =>
      els.map((el) => el.getAttribute('data-home-feed-skill')),
    );
    expect(new Set(cardIds).size, `${seedNote}: duplicate feed cards`).toBe(cardIds.length);

    await guards.assertClean(`Kontrakt C (${seedNote})`);
  });

  test('Kontrakt D (390px): tverr-app mobil & CSP-sjekk på /eksamen/, /laerer/ og /undervisning/', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const guards = await attachRuntimeGuards(page);

    // 1. /eksamen/
    await page.goto(`${server.url}/eksamen/index.html`);
    const introDraft = page.locator('textarea[data-draft-field="intro"]');
    await expect(introDraft).toBeVisible();
    await introDraft.fill('Hola, me llamo Kanari.');
    await expect(introDraft).toHaveValue('Hola, me llamo Kanari.');
    await guards.assertClean('Kontrakt D (/eksamen/)');

    // 2. /laerer/
    await page.goto(`${server.url}/laerer/index.html`);
    const demoLink = page.getByRole('link', { name: 'Test elevappen (1 klikk)' });
    await expect(demoLink).toBeVisible();
    await expect(demoLink).toHaveAttribute('href', /\?demo=laerer/);
    await guards.assertClean('Kontrakt D (/laerer/)');

    // 3. /undervisning/
    await page.goto(`${server.url}/undervisning/index.html`);
    const search = page.locator('#lessonSearchInput');
    await expect(search).toBeVisible();
    await search.fill('jul');
    await expect(page.locator('a[href*="jul-spania-chile"]')).toBeVisible();
    await guards.assertClean('Kontrakt D (/undervisning/)');
  });

  test('Kontrakt E: Tavlemodus skjuler eksempelsvar før klikk, støtter piltaster, Escape og synlig deaktivert Del 5-knapp', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const guards = await attachRuntimeGuards(page);

    await page.goto(`${server.url}/undervisning/jul-spania-chile/index.html`);
    const openBoardBtn = page.getByRole('button', { name: 'Tavlemodus' });
    await openBoardBtn.click();

    const board = page.locator('#boardModeOverlay');
    await expect(board).toBeVisible();
    await expect(board.locator('.board-stage-heading')).toContainText('1. Gloser');

    // Piltast høyre navigerer til Del 2 (2. Skriv)
    await page.keyboard.press('ArrowRight');
    await expect(board.locator('.board-stage-heading')).toContainText('2. Skriv');

    // Eksempelsvarene må IKKE være synlige før «Vis eksempelsvar» klikkes
    const stageTextBefore = await board.locator('.board-stage-body').innerText();
    expect(stageTextBefore).not.toContain('Mi familia cena junta.');
    expect(stageTextBefore).not.toContain('Tengo un regalo para mi hermana.');

    await board.getByRole('button', { name: 'Vis eksempelsvar' }).click();
    await expect(board.locator('.board-stage-body')).toContainText('Mi familia cena junta.');

    // Piltast venstre tilbake og frem helt til Del 5
    await page.keyboard.press('ArrowLeft');
    await expect(board.locator('.board-stage-heading')).toContainText('1. Gloser');
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press('ArrowRight');
    }
    await expect(board.locator('.board-stage-heading')).toContainText('5. Hent fram');

    const nextBtn = board.getByRole('button', { name: 'Neste del →' });
    await expect(nextBtn).toBeDisabled();
    const disabledOpacity = await nextBtn.evaluate((el) => Number.parseFloat(getComputedStyle(el).opacity));
    expect(disabledOpacity).toBeLessThan(0.7);

    await page.keyboard.press('Escape');
    await expect(board).toBeHidden();
    await expect(openBoardBtn).toBeFocused();
    await guards.assertClean('Kontrakt E (Tavlemodus)');
  });

  test('Kontrakt F (390px): skjult footer, koordinat-spam-klikk uten avbrudd/hopp og én synlig hovedvisning', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const guards = await attachRuntimeGuards(page);

    await page.goto(server.url);
    await page.locator('#studentNameInput').fill('Spam Mobil');
    await page.locator('.login-btn-primary').click();
    await expect(page.locator('#homePage')).toBeVisible();
    await expect(page.locator('.app-footer')).toBeVisible();
    await assertSingleVisibleMainView(page, 'Kontrakt F (Home)');

    // Spam-klikk på «Bra» i Gloser skal ikke treffe bunnlenker
    await openNavItem(page, '#navVocab');
    await page.locator('.vocab-mode-card[data-vocab-mode="mixed"]').click();
    await page.locator('#vocabSettings button:has-text("Velg alle")').click();
    await page.locator('#vocabModeStartAction button:has-text("Start gloseøkt")').click();
    await expect(page.locator('#vocabStudy')).toBeVisible();
    await expect(page.locator('.app-footer')).toBeHidden();
    const card = page.locator('#flashcardArea .flashcard');
    if (await card.count()) {
      await card.click();
      const goodBtn = page.locator('#buttonArea .rating-good');
      const goodBox = await goodBtn.boundingBox();
      if (goodBox) {
        for (let i = 0; i < 4; i++) {
          await page.mouse.click(goodBox.x + goodBox.width / 2, goodBox.y + goodBox.height / 2);
        }
      }
      expect(new URL(page.url()).pathname).toBe('/');
    }
    await assertSingleVisibleMainView(page, 'Kontrakt F (Gloser etter spam-klikk)');
    await guards.assertClean('Kontrakt F (mobil spam-klikk & én visning)');
  });

  test('Kontrakt G: ekte sikkerhetskopi-round-trip, frittstående /eksamen/ og unike resultatknapper i Grammatikk', async ({ page }) => {
    test.setTimeout(90000);
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.addInitScript(() => {
      Object.defineProperty(window, 'showOpenFilePicker', { value: undefined, configurable: true });
    });
    const guards = await attachRuntimeGuards(page);

    // 1. Onboard som 9.–10. trinn (A1) og fullfør en grammatikkøkt (inkl. kontroll av unike knappenavn)
    await onboardViaUi(page, 'Kontrakt Ungdomsskole', 'a1');
    await openNavItem(page, '#navGrammar');
    await page.locator('#grammarTopicGrid button').first().click();
    await page.locator('#grammarExerciseArea button:has-text("Start øvelser")').click();
    await expect(page.locator('#grammarExerciseArea .grammar-exercise')).toBeVisible();

    for (let step = 0; step < 12; step++) {
      if (await page.locator('#grammarExerciseArea .session-complete').isVisible().catch(() => false)) break;
      if (await page.locator('#grammarAnswerInput').count()) {
        await page.locator('#grammarAnswerInput').fill('feil');
        await page.locator('#grammarAnswerInput').press('Enter');
      } else if (await page.locator('#grammarSelect').count()) {
        await page.locator('#grammarSelect').selectOption({ index: 1 });
        await page.locator('#grammarSubmitBtn').click();
      } else {
        await page.locator('#grammarExerciseArea .grammar-option').first().click();
      }
      await page.locator('#grammarFeedback [data-feedback-next]').click();
    }

    await expect(page.locator('#grammarExerciseArea .session-complete')).toBeVisible();
    const resultBtnLabels = await page.locator('#grammarExerciseArea button:visible').evaluateAll((els) =>
      els.map((el) => (el.innerText || '').trim().replace(/\s+/g, ' ')),
    );
    expect(new Set(resultBtnLabels).size, `Dupliserte knapper i grammatikkresultat: ${resultBtnLabels.join(' | ')}`).toBe(
      resultBtnLabels.length,
    );

    // 2. Ekte filbasert sikkerhetskopi-nedlasting -> sletting -> reload -> import fra velkomstskjerm
    await openNavItem(page, '.logout-btn');
    const modal = page.locator('.settings-modal');
    await expect(modal).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await modal.getByRole('button', { name: /Last ned JSON/ }).click();
    const download = await downloadPromise;
    expect(await download.failure()).toBeNull();
    const downloadPath = await download.path();
    expect(downloadPath).toBeTruthy();
    const exportedJson = await readFile(downloadPath, 'utf8');
    const parsedExport = JSON.parse(exportedJson);
    expect(parsedExport.studentName).toBe('Kontrakt Ungdomsskole');

    page.once('dialog', (dialog) => dialog.accept());
    await modal.getByRole('button', { name: /Slett all data/ }).click();
    await expect(page.locator('#welcomeScreen')).toBeVisible();
    await page.reload();
    await expect(page.locator('#welcomeScreen')).toBeVisible();

    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.locator('#welcomeCloudOpenBtn').click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(downloadPath);

    await expect(page.locator('#mainApp')).toBeVisible({ timeout: 10000 });
    await page.reload();
    await expect(page.locator('#mainApp')).toBeVisible();
    await expect(page.locator('#userName')).toHaveText('Kontrakt Ungdomsskole');

    // 3. Frittstående /eksamen/ uten ?spor= åpner rent på 10. trinn
    await page.goto(`${server.url}/eksamen/index.html`);
    const tenTrinnTab = page.locator('.track-tab[data-track="10-trinn"]');
    await expect(tenTrinnTab).toHaveAttribute('aria-pressed', 'true');
    await guards.assertClean('Kontrakt G (backup round-trip, eksamen & grammatikk-knapper)');
  });
});
