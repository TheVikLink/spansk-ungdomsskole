import { test, expect } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const appUrl = pathToFileURL(path.resolve('index.html')).toString();

test.describe('cumulative practice level selector', () => {
  test('defaults to Ungdomsskole (A0–A1) and updates UI when switched in settings', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('Elev A1');
    await page.locator('.login-btn-primary').click();

    await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: Ungdomsskole');

    await page.locator('#practiceLevelPill').click();
    await expect(page.locator('#settingsLevelFieldset')).toBeVisible();
    await page.locator('input[name="settingsPracticeLevel"][value="vgs2"]').check();
    await page.getByRole('button', { name: 'Lagre', exact: true }).click();

    await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: VGS II');
    expect(await page.evaluate(() => localStorage.getItem('spansk123_practiceLevel'))).toBe('vgs2');

    await page.locator('#navVocab').click();
    await expect(page.locator('#vocabSettings .practice-level-notice')).toContainText('VGS Spansk II (B1)');
  });

  test('applies ?niva= URL parameter on startup and stays within mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${appUrl}?niva=vgs1`);
    await page.locator('#studentNameInput').fill('VGS Elev');
    await page.locator('.login-btn-primary').click();

    await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: VGS I');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('exports and imports practiceLevel and defaults legacy backups to ungdomsskole', async ({ page }) => {
    await page.goto(appUrl);

    const exported = await page.evaluate(() => {
      localStorage.clear();
      studentName = 'VGS II Elev';
      setPracticeLevel('vgs2', { persist: true, refresh: false });
      return buildProgressExportData();
    });

    expect(exported.practiceLevel).toBe('vgs2');

    const legacyImported = await page.evaluate(() => {
      localStorage.clear();
      setPracticeLevel('vgs2', { persist: true, refresh: false });
      const res = importProgressData({
        version: 'spansk123_export_v1',
        studentName: 'Gammel Sikkerhetskopi',
        vocabData: []
      });
      return { res, level: getPracticeLevel() };
    });

    expect(legacyImported.res.imported).toBe(true);
    expect(legacyImported.level).toBe('ungdomsskole');

    const vgsImported = await page.evaluate((payload) => {
      localStorage.clear();
      const res = importProgressData(payload);
      return { res, level: getPracticeLevel() };
    }, exported);

    expect(vgsImported.res.imported).toBe(true);
    expect(vgsImported.level).toBe('vgs2');
  });

  test('gates extended verb tenses and VGS verbs by practice level and accepts reflexive forms', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('Verbtrener');
    await page.locator('.login-btn-primary').click();
    await page.locator('#navVerbs').click();

    await expect(page.locator('#verbSettings .verb-card')).toHaveCount(34);
    await expect(page.locator('#tenseIndefinido')).toBeHidden();
    await expect(page.locator('#tenseGerundio')).toBeVisible();

    await page.evaluate(() => setPracticeLevel('vgs1'));
    await expect(page.locator('#verbSettings .verb-card')).toHaveCount(41);
    await expect(page.locator('#tenseIndefinido')).toBeVisible();
    await expect(page.locator('#tenseSubjuntivo')).toBeHidden();

    const acceptedReflexive = await page.evaluate(() => ({
      futuro: getVerbAcceptedForms(verbDatabase.levantarse, 'futuro', 0),
      gerundio: getVerbAcceptedForms(verbDatabase.levantarse, 'gerundio', 0),
    }));
    expect(acceptedReflexive.futuro).toEqual(['me voy a levantar', 'voy a levantarme']);
    expect(acceptedReflexive.gerundio).toEqual(['me estoy levantando', 'estoy levantándome']);

    await page.evaluate(() => setPracticeLevel('vgs2'));
    await expect(page.locator('#verbSettings .verb-card')).toHaveCount(50);
    await expect(page.locator('#tenseImperativoAfirmativo')).toBeVisible();
    await expect(page.locator('#tenseImperativoNegativo')).toBeVisible();
    await expect(page.locator('#tenseSubjuntivo')).toBeVisible();
    await expect(page.locator('#tensePluscuamperfecto')).toBeVisible();

    await page.locator('#tenseImperativoAfirmativo').click();
    await page.locator('[data-verb-focus="reflexive"]').click();
    await page.locator('#verbSettings').getByRole('button', { name: /Start øving/ }).click();
    await expect(page.locator('#verbReflexiveCue')).toContainText('fest pronomenet');
    const promptText = await page.locator('.conjugation-prompt .pronoun').innerText();
    expect(['tú', 'usted', 'ustedes']).toContain(promptText);
    const expectedImp = await page.locator('#verbInput').getAttribute('data-expected');
    await page.locator('#verbInput').fill(expectedImp);
    await page.getByRole('button', { name: /Sjekk svar/ }).click();
    await expect(page.locator('#verbFeedback')).toContainText('Riktig!');
  });

  test('gates A2/B1 grammar topics by practice level and exercises work cleanly', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('GrammatikkVGS');
    await page.locator('.login-btn-primary').click();
    await page.locator('#navGrammar').click();

    await expect(page.locator('#grammarTopicGrid .grammar-topic-card')).toHaveCount(10);

    await page.evaluate(() => setPracticeLevel('vgs1'));
    await expect(page.locator('#grammarTopicGrid .grammar-topic-card')).toHaveCount(15);

    await page.locator('#grammarTopicGrid [data-topic-id="porPara"] .grammar-topic-main').click();
    await expect(page.locator('#grammarExercise')).not.toHaveClass(/hidden/);
    await page.getByRole('button', { name: /Start øvelser/ }).click();
    const first = await page.evaluate(() => grammarExercises[grammarCurrentIndex]);
    await page.locator('.grammar-options').getByRole('button', { name: first.answer, exact: true }).click();
    await expect(page.locator('#grammarFeedback')).toContainText('Riktig!');
    page.once('dialog', dialog => dialog.accept());
    await page.locator('#grammarExercise').getByRole('button', { name: /Avslutt/ }).click();
    await page.locator('#grammarExerciseArea').getByRole('button', { name: /Velg tema/ }).click();

    await page.evaluate(() => setPracticeLevel('vgs2'));
    await expect(page.locator('#grammarTopicGrid .grammar-topic-card')).toHaveCount(20);
    await page.locator('#grammarTopicGrid [data-topic-id="subjuntivo"] .grammar-topic-main').click();
    await page.getByRole('button', { name: /Start øvelser/ }).click();
    const b1First = await page.evaluate(() => grammarExercises[grammarCurrentIndex]);
    await page.locator('.grammar-options').getByRole('button', { name: b1First.answer, exact: true }).click();
    await expect(page.locator('#grammarFeedback')).toContainText('Riktig!');
  });

  test('gates VGS vocabulary categories by level and shows calm missing-audio notice without stealing focus', async ({ page }) => {
    await page.addInitScript(() => {
      window.__ttsCalls = 0;
      window.speechSynthesis = {
        speak() { window.__ttsCalls++; },
        cancel() {},
        getVoices() { return []; },
      };
    });
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('GloseVGS');
    await page.locator('.login-btn-primary').click();
    await page.locator('#navVocab').click();

    await expect(page.locator('#statTotal')).toHaveText('591');
    await expect(page.locator('#categoryGrid [data-category="klima-miljø"]')).toHaveCount(0);

    await page.evaluate(() => setPracticeLevel('vgs1'));
    await expect(page.locator('#statTotal')).toHaveText('688');
    await expect(page.locator('#categoryGrid [data-category="teknologi-medier"]')).toHaveCount(1);
    await expect(page.locator('#categoryGrid [data-category="klima-miljø"]')).toHaveCount(0);

    await page.evaluate(() => setPracticeLevel('vgs2'));
    await expect(page.locator('#statTotal')).toHaveText('823');
    await expect(page.locator('#categoryGrid [data-category="klima-miljø"]')).toHaveCount(1);

    await page.evaluate(() => selectCategoryAndStudy('klima-miljø'));
    await page.locator('#flashcardArea .flashcard[role="button"]').click();
    await expect(page.locator('#flashcardArea .correct-audio-missing')).toContainText('Lydopptak for dette ordet er ikke lagt inn ennå.');
    await page.locator('#buttonArea .rating-good').waitFor({ state: 'visible' });
    await page.waitForTimeout(20);
    await expect(page.locator('#buttonArea .rating-good')).toBeFocused();
    expect(await page.evaluate(() => window.__ttsCalls)).toBe(0);
  });

  test('gates A2/B1 listening stories by practice level and plays B1 audio', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('LytteVGS');
    await page.locator('.login-btn-primary').click();
    await page.locator('#navDictation').click();

    await expect(page.locator('#listeningStoryList .listening-story-card')).toHaveCount(5);
    await expect(page.locator('#listeningStoryList')).not.toContainText('Sofía velger fremtiden i Bilbao');
    await expect(page.locator('#listeningStoryList')).not.toContainText('Mellom to kulturer i Buenos Aires');

    await page.evaluate(() => setPracticeLevel('vgs1'));
    await expect(page.locator('#listeningStoryList .listening-story-card')).toHaveCount(6);
    await expect(page.locator('#listeningStoryList')).toContainText('Sofía velger fremtiden i Bilbao');
    await expect(page.locator('#listeningStoryList')).not.toContainText('Mellom to kulturer i Buenos Aires');

    await page.evaluate(() => setPracticeLevel('vgs2'));
    await expect(page.locator('#listeningStoryList .listening-story-card')).toHaveCount(9);
    for (const title of [
      'Sofía velger fremtiden i Bilbao',
      'Mellom to kulturer i Buenos Aires',
      'Grønnere skolevei i Granada',
      'Bedre søvn i Guadalajara',
    ]) {
      await expect(page.locator('#listeningStoryList')).toContainText(title);
    }

    await page.locator('#listeningStoryList .listening-story-card', { hasText: 'Mellom to kulturer i Buenos Aires' })
      .getByRole('button', { name: 'Start lyttehistorien', exact: true })
      .click();
    await expect(page.locator('#listeningStoryAudio')).toHaveAttribute('src', /Tomas-BuenosAires-B1\.mp3/);
    await expect(page.locator('#listeningStoryStartBtn')).toBeDisabled();
    await page.locator('#listeningStoryAudio').evaluate(audio => audio.play());
    await expect(page.locator('#listeningStoryStartBtn')).toBeEnabled();
    await page.locator('#listeningStoryStartBtn').click();
    await expect(page.locator('#listeningExercise')).toContainText('Spørsmål 1 / 4');
  });
});
