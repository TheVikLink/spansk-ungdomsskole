import { test, expect } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { openNavItem } from './helpers/nav.js';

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

    await openNavItem(page, '#navVocab');
    await expect(page.locator('#vocabSettings .practice-level-notice')).toContainText('VGS Spansk II (B1)');

    await page.locator('#navExploreSummary').click();
    await expect(page.locator('#navExamBadge')).toBeVisible();
    await page.locator('#practiceLevelPill').click();
    await page.locator('input[name="settingsPracticeLevel"][value="ungdomsskole"]').check();
    await page.getByRole('button', { name: 'Lagre', exact: true }).click();
    await page.locator('#navExploreSummary').click();
    await expect(page.locator('#navExamBadge')).toBeHidden();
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
    await openNavItem(page, '#navVerbs');
    await page.locator('#verbCustomizeDisclosure > summary').click();
    await page.locator('#verbIndividualDisclosure > summary').click();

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
    await openNavItem(page, '#navGrammar');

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
    await openNavItem(page, '#navVocab');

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
    await openNavItem(page, '#navDictation');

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

  test('isolates ungdomsskole learning feed from A2 and B1 cards', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('Ungdomsskole');
    await page.locator('.login-btn-primary').click();

    const feedCards = await page.evaluate(() => {
      const today = new Date('2026-12-04T10:00:00Z');
      return getHomeFeedCards(loadLearningProgress(), today, false).map(card => ({
        id: card.id,
        area: card.area,
        title: card.title,
        cefrRank: card.cefrRank || 1
      }));
    });

    expect(feedCards.length).toBeGreaterThan(3);
    expect(feedCards.some(card => card.id.startsWith('grammar:a2.') || card.id.startsWith('grammar:b1.'))).toBe(false);
    expect(feedCards.some(card => card.id.startsWith('verbs:a2.') || card.id.startsWith('verbs:b1.'))).toBe(false);
    expect(feedCards.some(card => card.id.includes('sofia-bilbao-a2') || card.id.includes('b1'))).toBe(false);
    expect(feedCards.every(card => card.cefrRank === 1)).toBe(true);
  });

  test('routes VGS I (A2) home learning feed to A2 frontier across quiz, verbs, grammar, listening, and vocab', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('VGS 1 Elev');
    await page.locator('.login-btn-primary').click();

    await page.evaluate(() => setPracticeLevel('vgs1'));

    await expect(page.locator('#homeLearningFeed article').first()).toContainText('VGS Spansk I (A2)');

    const vgs1Summary = await page.evaluate(() => {
      const today = new Date('2026-12-04T10:00:00Z');
      const feed = getHomeFeedCards(loadLearningProgress(), today, false);
      const visibleTitles = [...document.querySelectorAll('#homeLearningFeed article h3')].map(el => el.textContent);
      const newWords = getHomeVocabularyRecommendations(cards, loadLearningProgress(), today, 'vgs1');
      return {
        visibleTitles,
        firstVerb: feed.find(c => c.area === 'verbs'),
        firstGrammar: feed.find(c => c.area === 'grammar'),
        firstListening: feed.find(c => c.area === 'listening'),
        newWordCard: feed.find(c => c.id === 'newWords'),
        newWordCategories: [...new Set(newWords.slice(0, 5).map(e => e.card.category))]
      };
    });

    expect(vgs1Summary.firstVerb.id).toMatch(/^verbs:a2\./);
    expect(vgs1Summary.firstGrammar.id).toMatch(/^grammar:a2\./);
    expect(vgs1Summary.firstListening.id).toBe('listening:sofia-bilbao-a2');
    expect(vgs1Summary.newWordCard.reason).toContain('A2');
    expect(vgs1Summary.newWordCategories.every(cat => ['teknologi-medier', 'helse-livsstil', 'utdanning-arbeid'].includes(cat))).toBe(true);
    expect(vgs1Summary.visibleTitles.some(t => /preteritum|imperfektum|refleksive/i.test(t))).toBe(true);
  });

  test('routes VGS II (B1) feed to B1 frontier and patches recorded lower-band weaknesses automatically', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('VGS 2 Elev');
    await page.locator('.login-btn-primary').click();

    await page.evaluate(() => setPracticeLevel('vgs2'));
    await expect(page.locator('#homeLearningFeed article').first()).toContainText('VGS Spansk II (B1)');

    const cleanB1 = await page.evaluate(() => {
      const today = new Date('2026-12-04T10:00:00Z');
      const feed = getHomeFeedCards(loadLearningProgress(), today, false);
      const newWords = getHomeVocabularyRecommendations(cards, loadLearningProgress(), today, 'vgs2');
      return {
        firstVerb: feed.find(c => c.area === 'verbs'),
        firstGrammar: feed.find(c => c.area === 'grammar'),
        firstListening: feed.find(c => c.area === 'listening'),
        newWordCard: feed.find(c => c.id === 'newWords'),
        newWordCategories: [...new Set(newWords.slice(0, 5).map(e => e.card.category))]
      };
    });

    expect(cleanB1.firstVerb.id).toMatch(/^verbs:b1\./);
    expect(cleanB1.firstGrammar.id).toMatch(/^grammar:b1\./);
    expect(cleanB1.firstListening.id).toMatch(/^listening:(tomas|clara|andres)-/);
    expect(cleanB1.newWordCard.reason).toContain('B1');
    expect(cleanB1.newWordCategories.every(cat => ['klima-miljø', 'samfunn-politikk', 'kultur-identitet', 'argumentasjon'].includes(cat))).toBe(true);

    const patchedFeed = await page.evaluate(() => {
      const progress = normalizeLearningProgress(null);
      progress.skillProgress['a2.prepositions.por_para'] = {
        strength: 1,
        attempts: 2,
        correct: 0,
        lapses: 2,
        dueAt: '2026-12-01T10:00:00.000Z',
        lastSeenAt: '2026-12-01T10:00:00.000Z'
      };
      saveLearningProgress(progress);
      renderHomePage();
      const today = new Date('2026-12-04T10:00:00Z');
      const feed = getHomeFeedCards(loadLearningProgress(), today, false);
      return {
        topIds: feed.slice(0, 5).map(c => c.id),
        porParaCard: feed.find(c => c.id === 'grammar:a2.prepositions.por_para')
      };
    });

    expect(patchedFeed.porParaCard.isGapPatch).toBe(true);
    expect(patchedFeed.topIds).toContain('grammar:a2.prepositions.por_para');
  });

  test('weights Dagens quiz to VGS frontier with lower-band spot-check and grades VGS typed verbs in UI', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('Quiz VGS');
    await page.locator('.login-btn-primary').click();

    const quizBreakdown = await page.evaluate(() => {
      const inspectLevel = level => {
        setPracticeLevel(level, { persist: true, refresh: false });
        const quiz = buildMixedQuiz({
          cards,
          skillsCatalog: learningCatalog,
          learningProgress: normalizeLearningProgress(null),
          diagnosis: { status: 'complete', answers: [] },
          now: '2026-12-04T10:00:00.000Z',
          seed: `frontier-${level}`,
          size: 10,
          level
        });
        const targetRank = getPracticeLevelTargetRank(level);
        return {
          level,
          count: quiz.items.length,
          frontierCount: quiz.items.filter(item => (item.cefrRank || 1) === targetRank).length,
          lowerCount: quiz.items.filter(item => (item.cefrRank || 1) < targetRank).length,
          vgsTypedVerbs: quiz.items.filter(item => item.skillKind === 'verb' && (item.cefrRank || 1) === targetRank && item.responseMode === 'typed').length,
          ranks: quiz.items.map(item => item.cefrRank || 1)
        };
      };
      return {
        vgs1: inspectLevel('vgs1'),
        vgs2: inspectLevel('vgs2')
      };
    });

    expect(quizBreakdown.vgs1.count).toBe(10);
    expect(quizBreakdown.vgs1.frontierCount).toBeGreaterThanOrEqual(7);
    expect(quizBreakdown.vgs1.lowerCount).toBeGreaterThanOrEqual(1);
    expect(quizBreakdown.vgs1.vgsTypedVerbs).toBeGreaterThanOrEqual(1);
    expect(quizBreakdown.vgs1.ranks.every(r => r <= 2)).toBe(true);

    expect(quizBreakdown.vgs2.count).toBe(10);
    expect(quizBreakdown.vgs2.frontierCount).toBeGreaterThanOrEqual(7);
    expect(quizBreakdown.vgs2.lowerCount).toBeGreaterThanOrEqual(1);
    expect(quizBreakdown.vgs2.vgsTypedVerbs).toBeGreaterThanOrEqual(1);

    await page.evaluate(() => {
      setPracticeLevel('vgs2');
      showPage('vocab');
    });
    await expect(page.locator('#mixedQuizLauncherStatus')).toContainText('VGS Spansk II (B1)');
    await page.locator('#startMixedQuizBtn').click();
    await expect(page.locator('#mixedQuizStudy')).toBeVisible();

    const typedVerbTargetId = await page.evaluate(() => {
      const idx = mixedQuizState.quiz.items.findIndex(item => item.skillKind === 'verb' && item.cefrRank === 3 && item.responseMode === 'typed');
      mixedQuizState.index = idx;
      mixedQuizState.answered = idx;
      renderMixedQuizQuestion();
      return mixedQuizState.quiz.items[idx].targetId;
    });
    const expectedAnswer = await page.locator('#mixedQuizQuestion .mixed-quiz-question').getAttribute('data-accepted-answer');
    await page.locator('#mixedQuizAnswerInput').fill(expectedAnswer);
    await page.locator('#mixedQuizQuestion').getByRole('button', { name: 'Sjekk svar', exact: true }).click();
    await expect(page.locator('#mixedQuizFeedback')).toContainText('Riktig');
    const updatedCell = await page.evaluate(id => loadLearningProgress().skillProgress[id], typedVerbTargetId);
    expect(updatedCell.attempts).toBeGreaterThanOrEqual(1);
    expect(updatedCell.correct).toBeGreaterThanOrEqual(1);
  });

  test('updates Start feed live when switching between VGS II and Ungdomsskole without overflow', async ({ page }) => {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(appUrl);
      await page.evaluate(() => {
        localStorage.clear();
        studentName = 'Nivåbytter';
        setPracticeLevel('vgs2', { persist: true, refresh: false });
        showMainApp();
      });

      await expect(page.locator('#homeLearningFeed article').first()).toContainText('VGS Spansk II (B1)');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

      await page.locator('#practiceLevelPill').click();
      await page.locator('input[name="settingsPracticeLevel"][value="ungdomsskole"]').check();
      await page.getByRole('button', { name: 'Lagre', exact: true }).click();

      await expect(page.locator('#homeLearningFeed article').first()).toContainText('Ti korte spørsmål fra ordforråd, grammatikk og verb.');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
  });
});
