import { test, expect } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { openNavItem } from './helpers/nav.js';
import { startStaticAppServer } from './helpers/static-app-server.js';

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
    await expect(page.locator('#vocabSettings .practice-level-notice')).toContainText('VGS Spansk II (A2)');

    await page.locator('#practiceLevelPill').click();
    await page.locator('input[name="settingsPracticeLevel"][value="vgs3"]').check();
    await page.getByRole('button', { name: 'Lagre', exact: true }).click();

    await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: VGS III');
    expect(await page.evaluate(() => localStorage.getItem('spansk123_practiceLevel'))).toBe('vgs3');
    await expect(page.locator('#vocabSettings .practice-level-notice')).toContainText('VGS Spansk III (B1)');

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

    await page.goto(`${appUrl}?niva=vgs3`);
    await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: VGS III');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await page.goto(`${appUrl}?niva=a2`);
    await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: VGS II');
  });

  test('exports and imports practiceLevel and defaults legacy backups to ungdomsskole', async ({ page }) => {
    await page.goto(appUrl);

    const exported = await page.evaluate(() => {
      localStorage.clear();
      studentName = 'VGS III Elev';
      setPracticeLevel('vgs3', { persist: true, refresh: false });
      return buildProgressExportData();
    });

    expect(exported.practiceLevel).toBe('vgs3');
    expect(exported.starterBand).toBe('B1');

    const legacyImported = await page.evaluate(() => {
      localStorage.clear();
      setPracticeLevel('vgs3', { persist: true, refresh: false });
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
      return { res, level: getPracticeLevel(), band: getStarterBand() };
    }, exported);

    expect(vgsImported.res.imported).toBe(true);
    expect(vgsImported.level).toBe('vgs3');
    expect(vgsImported.band).toBe('B1');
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
    await expect(page.locator('#tensePluscuamperfecto')).toBeHidden();

    await page.evaluate(() => setPracticeLevel('vgs2'));
    await expect(page.locator('#verbSettings .verb-card')).toHaveCount(41);
    await expect(page.locator('#tenseIndefinido')).toBeVisible();
    await expect(page.locator('#tenseImperfecto')).toBeVisible();
    await expect(page.locator('#tenseCondicional')).toBeVisible();
    await expect(page.locator('#tenseSubjuntivo')).toBeHidden();
    await expect(page.locator('#tensePluscuamperfecto')).toBeHidden();

    const acceptedReflexive = await page.evaluate(() => ({
      futuro: getVerbAcceptedForms(verbDatabase.levantarse, 'futuro', 0),
      gerundio: getVerbAcceptedForms(verbDatabase.levantarse, 'gerundio', 0),
    }));
    expect(acceptedReflexive.futuro).toEqual(['me voy a levantar', 'voy a levantarme']);
    expect(acceptedReflexive.gerundio).toEqual(['me estoy levantando', 'estoy levantándome']);

    await page.evaluate(() => setPracticeLevel('vgs3'));
    await expect(page.locator('#verbSettings .verb-card')).toHaveCount(78);
    await expect(page.locator('#tenseImperativoAfirmativo')).toBeVisible();
    await expect(page.locator('#tenseImperativoNegativo')).toBeVisible();
    await expect(page.locator('#tenseSubjuntivo')).toBeVisible();
    await expect(page.locator('#tensePluscuamperfecto')).toBeVisible();
    await expect(page.locator('#tenseImperfectoSubjuntivo')).toBeVisible();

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
    await expect(page.locator('#grammarTopicGrid .grammar-topic-card')).toHaveCount(16);

    await page.evaluate(() => setPracticeLevel('vgs2'));
    await expect(page.locator('#grammarTopicGrid .grammar-topic-card')).toHaveCount(16);
    await expect(page.locator('#grammarTopicGrid [data-topic-id="neutralLo"]')).toHaveCount(1);
    await expect(page.locator('#grammarTopicGrid [data-topic-id="subjuntivo"]')).toHaveCount(0);
    await expect(page.locator('#grammarTopicGrid [data-topic-id="pluscuamperfecto"]')).toHaveCount(0);

    // Objektspronomen on A2 (vgs2) shows visual Subject/DO/IO breakdown and excludes B1 double pronouns (se lo / se la)
    await page.locator('#grammarTopicGrid [data-topic-id="objectPronouns"] .grammar-topic-main').click();
    await expect(page.locator('#grammarTheoryArea .pronoun-role-grid')).toBeVisible();
    await page.getByRole('button', { name: /Start øvelser/ }).click();
    const vgs2ObjSkillIds = await page.evaluate(() => grammarExercises.map(ex => ex.skillId));
    expect(vgs2ObjSkillIds.length).toBeGreaterThanOrEqual(5);
    expect(vgs2ObjSkillIds.every(id => id === 'a2.pronouns.direct_indirect')).toBe(true);
    await page.locator('#grammarExercise').getByRole('button', { name: /Avslutt/ }).click();
    await page.locator('#grammarExerciseArea').getByRole('button', { name: /Velg tema/ }).click();

    await page.locator('#grammarTopicGrid [data-topic-id="porPara"] .grammar-topic-main').click();
    await expect(page.locator('#grammarExercise')).not.toHaveClass(/hidden/);
    await page.getByRole('button', { name: /Start øvelser/ }).click();
    const first = await page.evaluate(() => grammarExercises[grammarCurrentIndex]);
    await page.locator('.grammar-options').getByRole('button', { name: first.answer, exact: true }).click();
    await expect(page.locator('#grammarFeedback')).toContainText('Riktig!');
    page.once('dialog', dialog => dialog.accept());
    await page.locator('#grammarExercise').getByRole('button', { name: /Avslutt/ }).click();
    await page.locator('#grammarExerciseArea').getByRole('button', { name: /Velg tema/ }).click();

    await page.evaluate(() => setPracticeLevel('vgs3'));
    await expect(page.locator('#grammarTopicGrid .grammar-topic-card')).toHaveCount(24);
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
    await expect(page.locator('#categoryGrid [data-category="hverdagsliv-bolig"]')).toHaveCount(0);
    await expect(page.locator('#categoryGrid [data-category="klima-miljø"]')).toHaveCount(0);

    await page.evaluate(() => setPracticeLevel('vgs1'));
    await expect(page.locator('#statTotal')).toHaveText('790');
    await expect(page.locator('#categoryGrid [data-category="teknologi-medier"]')).toHaveCount(1);
    await expect(page.locator('#categoryGrid [data-category="hverdagsliv-bolig"]')).toHaveCount(1);
    await expect(page.locator('#categoryGrid [data-category="reise-transport"]')).toHaveCount(1);
    await expect(page.locator('#categoryGrid [data-category="følelser-relasjoner"]')).toHaveCount(1);
    await expect(page.locator('#categoryGrid [data-category="klima-miljø"]')).toHaveCount(0);

    await page.evaluate(() => setPracticeLevel('vgs2'));
    await expect(page.locator('#statTotal')).toHaveText('790');
    await expect(page.locator('#categoryGrid [data-category="teknologi-medier"]')).toHaveCount(1);
    await expect(page.locator('#categoryGrid [data-category="hverdagsliv-bolig"]')).toHaveCount(1);
    await expect(page.locator('#categoryGrid [data-category="klima-miljø"]')).toHaveCount(0);

    await page.evaluate(() => setPracticeLevel('vgs3'));
    await expect(page.locator('#statTotal')).toHaveText('1227');
    await expect(page.locator('#categoryGrid [data-category="klima-miljø"]')).toHaveCount(1);

    await page.evaluate(() => selectCategoryAndStudy('klima-miljø'));
    await page.locator('#flashcardArea .flashcard[role="button"]').click();
    await expect(page.locator('#flashcardArea [data-approved-audio-path]')).toBeVisible();
    await expect(page.locator('#flashcardArea [data-approved-audio-auto-toggle]')).toHaveAttribute('aria-pressed', 'false');
    await page.locator('#buttonArea .rating-good').waitFor({ state: 'visible' });
    await page.waitForTimeout(20);
    await expect(page.locator('#buttonArea .rating-good')).toBeFocused();
    expect(await page.evaluate(() => window.__ttsCalls)).toBe(0);

    // Calm missing-audio notice without stealing focus for an unrecorded custom word
    await page.evaluate(() => {
      const customCard = {
        ...cards[0],
        id: 999999,
        es: 'palabra inexistente xyz',
        no: 'ukjent testord',
        category: 'egne',
        isCustom: true,
      };
      startVocabSession('mixed', [customCard], { newLimit: 1 });
      sessionCards = [{ card: customCard, direction: 'no-es', responseMode: 'flip', typed: false }];
      currentIndex = 0;
      showingAnswer = false;
      currentCardRated = false;
      showVocabCard();
    });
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
    await expect(page.locator('#listeningStoryList .listening-story-card')).toHaveCount(6);
    await expect(page.locator('#listeningStoryList')).toContainText('Sofía velger fremtiden i Bilbao');
    await expect(page.locator('#listeningStoryList')).not.toContainText('Mellom to kulturer i Buenos Aires');

    await page.evaluate(() => setPracticeLevel('vgs3'));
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

  test('routes VGS I (A1–A2) and VGS II (A2) home learning feeds to A2 frontier across quiz, verbs, grammar, listening, and vocab', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('VGS 1 Elev');
    await page.locator('.login-btn-primary').click();

    await page.evaluate(() => setPracticeLevel('vgs1'));

    await expect(page.locator('#homeLearningFeed article').first()).toContainText('VGS Spansk I (A1–A2)');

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
    expect(vgs1Summary.newWordCategories.every(cat => ['teknologi-medier', 'helse-livsstil', 'utdanning-arbeid', 'hverdagsliv-bolig', 'reise-transport', 'følelser-relasjoner'].includes(cat))).toBe(true);
    expect(vgs1Summary.visibleTitles.some(t => /preteritum|imperfektum|refleksive/i.test(t))).toBe(true);

    await page.evaluate(() => setPracticeLevel('vgs2'));
    await expect(page.locator('#homeLearningFeed article').first()).toContainText('VGS Spansk II (A2)');
    const vgs2FeedHasB1 = await page.evaluate(() => {
      const today = new Date('2026-12-04T10:00:00Z');
      const feed = getHomeFeedCards(loadLearningProgress(), today, false, 'vgs2');
      return feed.some(c => c.id.startsWith('grammar:b1.') || c.id.startsWith('verbs:b1.') || c.id.includes('-b1'));
    });
    expect(vgs2FeedHasB1).toBe(false);
  });

  test('routes VGS III (B1) feed to B1 frontier and patches recorded lower-band weaknesses automatically', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('VGS 3 Elev');
    await page.locator('.login-btn-primary').click();

    await page.evaluate(() => setPracticeLevel('vgs3'));
    await expect(page.locator('#homeLearningFeed article').first()).toContainText('VGS Spansk III (B1)');

    const cleanB1 = await page.evaluate(() => {
      const today = new Date('2026-12-04T10:00:00Z');
      const feed = getHomeFeedCards(loadLearningProgress(), today, false);
      const newWords = getHomeVocabularyRecommendations(cards, loadLearningProgress(), today, 'vgs3');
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
    expect(cleanB1.newWordCategories.every(cat => [
      'klima-miljø', 'samfunn-politikk', 'kultur-identitet', 'argumentasjon',
      'økonomi-forbruk', 'medier-kildekritikk', 'arbeidsliv-fremtid',
      'kollokasjoner-verb', 'kollokasjoner-preposisjoner',
      'samfunn-historie', 'drøfting-nyansering',
    ].includes(cat))).toBe(true);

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
        vgs2: inspectLevel('vgs2'),
        vgs3: inspectLevel('vgs3')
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
    expect(quizBreakdown.vgs2.ranks.every(r => r <= 2)).toBe(true);

    expect(quizBreakdown.vgs3.count).toBe(10);
    expect(quizBreakdown.vgs3.frontierCount).toBeGreaterThanOrEqual(7);
    expect(quizBreakdown.vgs3.lowerCount).toBeGreaterThanOrEqual(1);
    expect(quizBreakdown.vgs3.vgsTypedVerbs).toBeGreaterThanOrEqual(1);

    await page.evaluate(() => {
      setPracticeLevel('vgs3');
      showPage('vocab');
    });
    await expect(page.locator('#mixedQuizLauncherStatus')).toContainText('VGS Spansk III (B1)');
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

  test('updates Start feed live when switching between VGS III and Ungdomsskole without overflow', async ({ page }) => {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(appUrl);
      await page.evaluate(() => {
        localStorage.clear();
        studentName = 'Nivåbytter';
        setPracticeLevel('vgs3', { persist: true, refresh: false });
        showMainApp();
      });

      await expect(page.locator('#homeLearningFeed article').first()).toContainText('VGS Spansk III (B1)');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

      await page.locator('#practiceLevelPill').click();
      await page.locator('input[name="settingsPracticeLevel"][value="ungdomsskole"]').check();
      await page.getByRole('button', { name: 'Lagre', exact: true }).click();

      await expect(page.locator('#homeLearningFeed article').first()).toContainText('Ti korte spørsmål fra ordforråd, grammatikk og verb.');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
  });
});

test.describe('Fase 1 welcome track picker and A0/A1 starterBand routing', () => {
  test('pre-selects 8. trinn (A0) by default and lets all 5 tracks start in one click', async ({ page }) => {
    await page.goto(appUrl);
    await expect(page.locator('#welcomeTrackPicker [data-welcome-track="a0"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#welcomeMadrigalPreview')).toBeVisible();
    await expect(page.locator('#welcomeScreen').getByRole('button', { name: /Start|Begynn|Kom i gang/ })).toHaveCount(1);

    await page.locator('.login-btn-primary').click();
    await expect(page.locator('#homePage')).toBeVisible();
    await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: Ungdomsskole');
    expect(await page.evaluate(() => ({
      level: localStorage.getItem('spansk123_practiceLevel'),
      band: localStorage.getItem('spansk123_starterBand')
    }))).toEqual({ level: 'ungdomsskole', band: 'A0' });

    const expectations = [
      ['a1', 'ungdomsskole', 'A1', 'Nivå: Ungdomsskole'],
      ['vgs1', 'vgs1', 'A2', 'Nivå: VGS I'],
      ['vgs2', 'vgs2', 'A2', 'Nivå: VGS II'],
      ['vgs3', 'vgs3', 'B1', 'Nivå: VGS III']
    ];
    for (const [trackId, expectedLevel, expectedBand, expectedPill] of expectations) {
      await page.goto(appUrl);
      await page.evaluate(() => localStorage.clear());
      await page.reload();
      await page.locator(`#welcomeTrackPicker [data-welcome-track="${trackId}"]`).click();
      await expect(page.locator(`#welcomeTrackPicker [data-welcome-track="${trackId}"]`)).toHaveAttribute('aria-pressed', 'true');
      await page.locator('#studentNameInput').fill(`Elev-${trackId}`);
      await page.locator('.login-btn-primary').click();
      await expect(page.locator('#practiceLevelPill')).toHaveText(expectedPill);
      expect(await page.evaluate(() => ({
        level: localStorage.getItem('spansk123_practiceLevel'),
        band: localStorage.getItem('spansk123_starterBand')
      }))).toEqual({ level: expectedLevel, band: expectedBand });
    }

    // Saving name in Settings preserves starterBand A1 for 9.-10. trinn
    await page.goto(appUrl);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.locator('#welcomeTrackPicker [data-welcome-track="a1"]').click();
    await page.locator('.login-btn-primary').click();
    await page.locator('#practiceLevelPill').click();
    await page.locator('#settingsNameInput').fill('9. trinn elev');
    await page.getByRole('button', { name: 'Lagre', exact: true }).click();
    expect(await page.evaluate(() => getStarterBand())).toBe('A1');
  });

  test('prioritizes A1 feed, everyday vocab, and mixed quiz ahead of A0 while promoting weak A0 gap patches', async ({ page }) => {
    await page.goto(appUrl);
    const analysis = await page.evaluate(() => {
      localStorage.clear();
      setPracticeLevel('ungdomsskole', { persist: true, refresh: false, starterBand: 'A1' });
      init();
      const today = new Date('2026-10-12T10:00:00Z');
      const progress = loadLearningProgress();
      const vocabA1 = getHomeVocabularyRecommendations(cards, progress, today, 'ungdomsskole', 'A1');
      const vocabReasonA1 = getHomeRecommendationReason(vocabA1.slice(0, 5), 'ungdomsskole', 'A1');
      const feedA1 = getHomeFeedCards(progress, today, false, 'ungdomsskole', 'A1');

      const yesterday = new Date('2026-10-11T08:00:00Z').toISOString();
      progress.skillProgress['a0.identity.age'] = {
        attempts: 2,
        correct: 0,
        lapses: 2,
        strength: 1,
        dueAt: yesterday,
        lastSeenAt: yesterday
      };
      const feedWithGap = getHomeFeedCards(progress, today, false, 'ungdomsskole', 'A1');
      const quizA1 = buildMixedQuiz({
        cards,
        skillsCatalog: learningCatalog,
        learningProgress: progress,
        diagnosis: loadDiagnosisState(),
        now: today.toISOString(),
        seed: '2026-10-12',
        level: 'ungdomsskole',
        starterBand: 'A1'
      });

      return {
        vocabHasStarterAtFront: vocabA1.slice(0, 5).some(item => item.starter),
        vocabReasonA1,
        firstGrammarCard: feedA1.find(card => card.area === 'grammar'),
        firstListeningCard: feedA1.find(card => card.area === 'listening'),
        quizCardReason: feedA1.find(card => card.id === 'quiz')?.reason,
        gapPatchCard: feedWithGap.find(card => card.isGapPatch),
        gapPatchIndex: feedWithGap.findIndex(card => card.id === 'grammar:a0.identity.age'),
        quizSize: quizA1.items.length,
        quizFrontierCount: quizA1.items.filter(item => (item.fineCefrRank ?? 1) >= 1).length,
        quizLowerCount: quizA1.items.filter(item => (item.fineCefrRank ?? 1) === 0).length
      };
    });

    expect(analysis.vocabHasStarterAtFront).toBe(false);
    expect(analysis.vocabReasonA1).toBe('Nye ord på A1-nivå for 9.–10. trinn.');
    expect(analysis.firstGrammarCard.fineCefrRank).toBe(1);
    expect(analysis.firstListeningCard.fineCefrRank).toBe(1);
    expect(analysis.quizCardReason).toContain('9.–10. trinn (A1)');
    expect(analysis.gapPatchCard?.id).toBe('grammar:a0.identity.age');
    expect(analysis.gapPatchIndex).toBeGreaterThanOrEqual(1);
    expect(analysis.gapPatchIndex).toBeLessThanOrEqual(3);
    expect(analysis.quizSize).toBe(10);
    expect(analysis.quizFrontierCount).toBeGreaterThanOrEqual(7);
    expect(analysis.quizLowerCount).toBeGreaterThanOrEqual(1);
  });

  test('launches placement diagnosis from welcome screen, handles export/import/reset, and stays responsive', async ({ page }) => {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(appUrl);
      await page.evaluate(() => localStorage.clear());
      await page.reload();

      await expect(page.locator('#welcomeTrackPicker')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }

    await page.locator('#welcomeDiagnosisBtn').click();
    await expect(page.locator('#mainApp')).toBeVisible();
    await expect(page.locator('#diagnosisPanel')).toBeVisible();
    await expect(page.locator('#diagnosisPanel')).toContainText('Spørsmål 1 av');
    await expect(page.locator('#homePage')).toBeHidden();

    // Export/import roundtrip + legacy backup fallback + clearAllLocalAppData()
    const roundtrip = await page.evaluate(() => {
      localStorage.clear();
      studentName = '9. trinn eksport';
      setPracticeLevel('ungdomsskole', { persist: true, refresh: false, starterBand: 'A1' });
      const exported = buildProgressExportData();
      clearAllLocalAppData();
      const clearedBand = localStorage.getItem('spansk123_starterBand');
      importProgressData(exported);
      const restoredBand = getStarterBand();
      importProgressData({
        version: 'spansk123_export_v1',
        studentName: 'Eldre elev',
        practiceLevel: 'ungdomsskole',
        vocabData: []
      });
      return {
        exportedBand: exported.starterBand,
        clearedBand,
        restoredBand,
        legacyBand: getStarterBand()
      };
    });

    expect(roundtrip).toEqual({
      exportedBand: 'A1',
      clearedBand: null,
      restoredBand: 'A1',
      legacyBand: 'A0'
    });

    // Culture/QR welcome hides secondary footer cleanly
    await page.evaluate(() => localStorage.clear());
    await page.goto('about:blank');
    await page.goto(`${appUrl}#gloser/jul-spania-chile`);
    await expect(page.locator('#cultureWelcomeContext')).toBeVisible();
    await expect(page.locator('#welcomeSecondarySection')).toBeHidden();
  });
});

test.describe('Fase 2 adaptive A0-B1 placement and placementBaseline', () => {
  test('branches across A0, A1, A2, and B1 paths (8 to 12 items) with adaptive answered threshold', async ({ page }) => {
    await page.goto(appUrl);

    const results = await page.evaluate(() => {
      const runBranch = (answerResolver) => {
        localStorage.clear();
        const t0 = '2026-10-15T09:00:00.000Z';
        startDiagnosis(t0);
        let guard = 0;
        while (guard < 20) {
          const state = loadDiagnosisState();
          const next = getNextDiagnosisQuestion(state);
          if (!next) break;
          const answer = answerResolver(next);
          answerDiagnosisQuestion(next.id, answer, `2026-10-15T09:${String(guard + 1).padStart(2, '0')}:00.000Z`);
          guard++;
        }
        const finalState = completeDiagnosisResult('2026-10-15T09:30:00.000Z');
        const lp = loadLearningProgress();
        return {
          questionCount: finalState.questionIds.length,
          stageHistory: finalState.stageHistory,
          resultBand: finalState.resultBand,
          insufficientEvidence: finalState.insufficientEvidence,
          practiceLevel: getPracticeLevel(),
          starterBand: getStarterBand(),
          placementBaseline: lp.placementBaseline
        };
      };

      const passIds = q => getDiagnosisAnswerValue(q.acceptedAnswers[0]);
      const failA1 = q => (q.stage === 'a1_entry' ? 'feil-svar' : passIds(q));
      const passA1FailA2 = q => (q.stage === 'a1_entry' ? passIds(q) : 'feil-svar');
      const passA1A2FailB1 = q => (q.stage === 'b1_frontier' ? 'feil-svar' : passIds(q));
      const passAll = q => passIds(q);
      const a1BranchWithSkip = q => {
        if (q.id === 'diag.a2.verbs.imperfecto.jugar') return '';
        return q.stage === 'a1_entry' ? passIds(q) : 'feil-svar';
      };

      return {
        a0Branch: runBranch(failA1),
        a1Branch: runBranch(passA1FailA2),
        a2Branch: runBranch(passA1A2FailB1),
        b1Branch: runBranch(passAll),
        a1SkippedOne: runBranch(a1BranchWithSkip),
        tooFewAnswered: runBranch(() => '')
      };
    });

    expect(results.a0Branch).toMatchObject({
      questionCount: 8,
      stageHistory: ['a1_entry', 'a0_confirm'],
      resultBand: 'A0+',
      insufficientEvidence: false,
      practiceLevel: 'ungdomsskole',
      starterBand: 'A0',
      placementBaseline: {
        band: 'A0+',
        practiceLevel: 'ungdomsskole',
        starterBand: 'A0',
        assumedMasteredThroughRank: 0,
        assumedMasteredThroughFineRank: -1
      }
    });

    expect(results.a1Branch).toMatchObject({
      questionCount: 8,
      stageHistory: ['a1_entry', 'a2_frontier'],
      resultBand: 'A1',
      insufficientEvidence: false,
      practiceLevel: 'ungdomsskole',
      starterBand: 'A1',
      placementBaseline: {
        band: 'A1',
        practiceLevel: 'ungdomsskole',
        starterBand: 'A1',
        assumedMasteredThroughRank: 0,
        assumedMasteredThroughFineRank: 0
      }
    });

    expect(results.a2Branch).toMatchObject({
      questionCount: 12,
      stageHistory: ['a1_entry', 'a2_frontier', 'b1_frontier'],
      resultBand: 'A2',
      insufficientEvidence: false,
      practiceLevel: 'vgs2',
      starterBand: 'A2',
      placementBaseline: {
        band: 'A2',
        practiceLevel: 'vgs2',
        starterBand: 'A2',
        assumedMasteredThroughRank: 1,
        assumedMasteredThroughFineRank: 1
      }
    });

    expect(results.b1Branch).toMatchObject({
      questionCount: 12,
      stageHistory: ['a1_entry', 'a2_frontier', 'b1_frontier'],
      resultBand: 'B1',
      insufficientEvidence: false,
      practiceLevel: 'vgs3',
      starterBand: 'B1',
      placementBaseline: {
        band: 'B1',
        practiceLevel: 'vgs3',
        starterBand: 'B1',
        assumedMasteredThroughRank: 2,
        assumedMasteredThroughFineRank: 2
      }
    });

    // 7/8 answered on an 8-question branch must not trigger insufficientEvidence
    expect(results.a1SkippedOne.questionCount).toBe(8);
    expect(results.a1SkippedOne.insufficientEvidence).toBe(false);
    expect(results.a1SkippedOne.resultBand).toBe('A1');
    // Skipping every item without passing any branch triggers insufficientEvidence
    expect(results.tooFewAnswered.insufficientEvidence).toBe(true);
    expect(results.tooFewAnswered.resultBand).toBe('A0+');
  });

  test('gates A2/B1 diagnosis items (including word items) out of ungdomsskole and persists placementBaseline without fake attempts', async ({ page }) => {
    await page.goto(appUrl);

    const audit = await page.evaluate(() => {
      localStorage.clear();
      init();
      const lp = loadLearningProgress();
      const diag = loadDiagnosisState();

      // Inject synthetic A2 word question temporarily to ensure targetType: 'word' cannot leak
      diagnosisQuestionCatalog.push({
        id: 'diag.test.a2.word.leak_check',
        contentVersion: 1,
        instructionNb: 'Test',
        prompt: 'la tecnología',
        targetType: 'word',
        targetId: 'core.hola',
        direction: 'esToNo',
        cefrLevel: 'A2',
        informativeBands: ['A2'],
        responseMode: 'typed',
        acceptedAnswers: [{ answerId: 'a1', value: 'teknologi', canonicalMeaningId: 'test' }],
        primaryConstruct: 'concrete_vocabulary',
        sourceNote: 'written-original'
      });

      const ungdomCandidates = buildMixedQuizCandidates({
        cards,
        skillsCatalog: learningCatalog,
        learningProgress: lp,
        diagnosis: diag,
        level: 'ungdomsskole'
      });
      const vgs1Candidates = buildMixedQuizCandidates({
        cards,
        skillsCatalog: learningCatalog,
        learningProgress: lp,
        diagnosis: diag,
        level: 'vgs1'
      });
      diagnosisQuestionCatalog.pop();

      // Run A2 placement while missing a1.gustar.basic in Stage 1
      startDiagnosis('2026-10-15T10:00:00.000Z');
      let step = 0;
      while (step < 20) {
        const next = getNextDiagnosisQuestion(loadDiagnosisState());
        if (!next) break;
        let answer = getDiagnosisAnswerValue(next.acceptedAnswers[0]);
        if (next.targetId === 'a1.gustar.basic' || next.stage === 'b1_frontier') {
          answer = 'feil-svar';
        }
        answerDiagnosisQuestion(next.id, answer, `2026-10-15T10:${String(step + 1).padStart(2, '0')}:00.000Z`);
        step++;
      }
      completeDiagnosisResult('2026-10-15T10:30:00.000Z');

      const afterSave = loadLearningProgress('2026-10-15T10:30:00.000Z');
      const exported = buildProgressExportData();
      localStorage.clear();
      importProgressData(exported);
      const afterImport = loadLearningProgress('2026-10-15T10:31:00.000Z');
      const feedVgs1 = getHomeFeedCards(afterImport, new Date('2026-10-15T11:00:00.000Z'), false, 'vgs1', 'A2');

      return {
        ungdomHasA2OrB1: ungdomCandidates.some(c => /^A2|^B1/i.test(String(c.cefrLevel || ''))),
        ungdomHasSyntheticWord: ungdomCandidates.some(c => c.questionId === 'diag.test.a2.word.leak_check'),
        vgs1HasA2Diag: vgs1Candidates.some(c => c.questionId === 'diag.a2.prepositions.por_para.choice'),
        vgs1HasB1: vgs1Candidates.some(c => /^B1/i.test(String(c.cefrLevel || ''))),
        baselineAfterSave: afterSave.placementBaseline,
        baselineAfterImport: afterImport.placementBaseline,
        unansweredA0Cell: afterSave.skillProgress['a0.identity.age'] || null,
        unansweredA1Cell: afterSave.skillProgress['a1.adjectives.agreement'] || null,
        missedGustarCell: afterSave.skillProgress['a1.gustar.basic'] || null,
        gustarFeedCard: feedVgs1.find(card => card.id === 'grammar:a1.gustar.basic') || null
      };
    });

    expect(audit.ungdomHasA2OrB1).toBe(false);
    expect(audit.ungdomHasSyntheticWord).toBe(false);
    expect(audit.vgs1HasA2Diag).toBe(true);
    expect(audit.vgs1HasB1).toBe(false);
    expect(audit.baselineAfterSave).toMatchObject({
      band: 'A2',
      practiceLevel: 'vgs2',
      starterBand: 'A2',
      assumedMasteredThroughRank: 1
    });
    expect(audit.baselineAfterImport).toEqual(audit.baselineAfterSave);
    expect(audit.unansweredA0Cell).toBeNull();
    expect(audit.unansweredA1Cell).toBeNull();
    expect(audit.missedGustarCell).toMatchObject({ attempts: 1, correct: 0, strength: 0 });
    expect(audit.gustarFeedCard?.isGapPatch).toBe(true);
  });

  test('completes an interactive A1 placement flow from the welcome screen at 390px without overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(appUrl);
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    await page.locator('#welcomeDiagnosisBtn').click();
    await expect(page.locator('#diagnosisPanel')).toBeVisible();
    await expect(page.locator('#diagnosisPanel')).toContainText('Del 1: Kjerne på A1');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    // 8 questions: answer 4 A1 items correctly, skip all 4 A2 items via Vet ikke / hopp over
    for (let i = 0; i < 8; i++) {
      const panel = page.locator('#diagnosisPanel');
      const mode = await panel.getAttribute('data-response-mode');
      const accepted = await panel.getAttribute('data-accepted-answer');
      if (i < 4) {
        if (mode === 'typed') {
          await page.locator('#diagnosisAnswerInput').fill(accepted);
          await panel.getByRole('button', { name: 'Svar', exact: true }).click();
        } else {
          await panel.locator('.homework-summary .button-group button').filter({ hasText: accepted }).first().click();
        }
      } else {
        await page.locator('#diagnosisSkipBtn').click();
      }
      await expect(page.locator('[data-diagnosis-feedback]')).toBeVisible();
      const nextBtn = page.locator('[data-diagnosis-feedback] button');
      await nextBtn.click();
    }

    await expect(page.locator('#diagnosisPanel')).toBeHidden();
    await expect(page.locator('#homePage')).toBeVisible();
    await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: Ungdomsskole');
    expect(await page.evaluate(() => ({
      band: getStarterBand(),
      baseline: loadLearningProgress().placementBaseline,
      overflow: document.documentElement.scrollWidth > window.innerWidth
    }))).toMatchObject({
      band: 'A1',
      baseline: { band: 'A1', practiceLevel: 'ungdomsskole', starterBand: 'A1' },
      overflow: false
    });
  });
});

test.describe('Fase 3 QR v2 teacher focus, Feide coexistence, and Lag 3 exam card', () => {
  test('encodes compact v2 focus QR within 370-byte limit and handles teacher focus expiry/export/reset', async ({ page }) => {
    await page.goto(appUrl);

    const qrCheck = await page.evaluate(() => {
      const pureFocusToken = SpanskQrSvg.encodeChapterPayload({
        title: 'Fortid i VGS I',
        words: [],
        focus: { level: 'vgs1', grammarTopicId: 'pastContrast', verbTense: 'indefinido' }
      });
      const pureFocusUrl = `https://www.spansk123.no/#kapittel=${pureFocusToken}`;
      const pureSvg = SpanskQrSvg.createQrSvgElement(pureFocusUrl, 'Test');
      const pureDecoded = SpanskQrSvg.decodeChapterPayload(pureFocusToken);

      const combinedWords = [
        { es: 'ayer', no: 'i går' },
        { es: 'siempre', no: 'alltid' },
        { es: 'el viaje', no: 'reisen' },
        { es: 'hablar', no: 'å snakke' },
        { es: 'vivir', no: 'å bo' },
        { es: 'comer', no: 'å spise' }
      ];
      const combinedToken = SpanskQrSvg.encodeChapterPayload({
        title: 'Uke 42',
        words: combinedWords,
        focus: { level: 'vgs1', grammarTopicId: 'pastContrast' }
      });
      const combinedUrl = `https://www.spansk123.no/#kapittel=${combinedToken}`;
      const combinedSvg = SpanskQrSvg.createQrSvgElement(combinedUrl, 'Combined');
      const combinedDecoded = SpanskQrSvg.decodeChapterPayload(combinedToken);

      const vgs3Token = SpanskQrSvg.encodeChapterPayload({
        title: 'Konjunktiv VGS III',
        words: [],
        focus: { level: 'vgs3', grammarTopicId: 'subjuntivo', verbTense: 'subjuntivo' }
      });
      const vgs3Decoded = SpanskQrSvg.decodeChapterPayload(vgs3Token);

      const legacyToken = SpanskQrSvg.encodeChapterPayload({
        title: 'Gammel økt',
        words: [{ es: 'hola', no: 'hei' }]
      });
      const legacyDecoded = SpanskQrSvg.decodeChapterPayload(legacyToken);

      return {
        pureFocusUrlBytes: new TextEncoder().encode(pureFocusUrl).length,
        pureHasSvg: Boolean(pureSvg),
        pureDecoded,
        combinedUrlBytes: new TextEncoder().encode(combinedUrl).length,
        combinedHasSvg: Boolean(combinedSvg),
        combinedDecoded,
        vgs3Decoded,
        legacyHasV2Marker: atob(legacyToken.replace(/-/g, '+').replace(/_/g, '/')).startsWith('@v2'),
        legacyDecoded
      };
    });

    expect(qrCheck.pureFocusUrlBytes).toBeLessThanOrEqual(370);
    expect(qrCheck.pureHasSvg).toBe(true);
    expect(qrCheck.pureDecoded).toEqual({
      version: 2,
      title: 'Fortid i VGS I',
      words: [],
      focus: { level: 'vgs1', grammarTopicId: 'pastContrast', verbTense: 'indefinido', listeningStoryId: null }
    });
    expect(qrCheck.vgs3Decoded).toEqual({
      version: 2,
      title: 'Konjunktiv VGS III',
      words: [],
      focus: { level: 'vgs3', grammarTopicId: 'subjuntivo', verbTense: 'subjuntivo', listeningStoryId: null }
    });
    expect(qrCheck.combinedUrlBytes).toBeLessThanOrEqual(370);
    expect(qrCheck.combinedHasSvg).toBe(true);
    expect(qrCheck.combinedDecoded.words).toHaveLength(6);
    expect(qrCheck.combinedDecoded.focus).toMatchObject({ level: 'vgs1', grammarTopicId: 'pastContrast' });
    expect(qrCheck.legacyHasV2Marker).toBe(false);
    expect(qrCheck.legacyDecoded).toMatchObject({ version: 1, title: 'Gammel økt', focus: null });

    const focusLifecycle = await page.evaluate(() => {
      localStorage.clear();
      const tNow = Date.now();
      saveTeacherFocus({
        title: 'Past contrast',
        level: 'vgs1',
        grammarTopicId: 'pastContrast',
        verbTense: 'indefinido'
      }, tNow);
      const loadedActive = loadTeacherFocus(tNow + 1000);
      const loadedExpired = loadTeacherFocus(tNow + 8 * 24 * 60 * 60 * 1000);

      saveTeacherFocus({
        title: 'B1 Subjuntivo',
        level: 'vgs3',
        grammarTopicId: 'subjuntivo'
      }, tNow);
      const exported = buildProgressExportData();
      clearAllLocalAppData();
      const afterClear = localStorage.getItem('spansk123_teacherFocus_v1');
      importProgressData(exported);
      const afterImport = loadTeacherFocus(tNow + 1000);

      const host = document.createElement('div');
      renderHomeTeacherFocus(host, { feideHasPriority: true });
      const compactCount = host.querySelectorAll('.home-teacher-focus-compact').length;
      const compactHeroCount = host.querySelectorAll('.home-primary-action').length;
      renderHomeTeacherFocus(host, { feideHasPriority: false });
      const soloHeroCount = host.querySelectorAll('.home-primary-action.home-teacher-focus').length;

      return {
        loadedActive: loadedActive?.grammarTopicId,
        loadedExpired,
        exportedTitle: exported.teacherFocus?.title,
        afterClear,
        afterImportTitle: afterImport?.title,
        compactCount,
        compactHeroCount,
        soloHeroCount
      };
    });

    expect(focusLifecycle).toEqual({
      loadedActive: 'pastContrast',
      loadedExpired: null,
      exportedTitle: 'B1 Subjuntivo',
      afterClear: null,
      afterImportTitle: 'B1 Subjuntivo',
      compactCount: 1,
      compactHeroCount: 0,
      soloHeroCount: 1
    });
  });

  test('generates pure focus QR and near-370-byte glossary+grammar QR on /laerer/, opens directly on mobile, pins Lag 1 Fra læreren, and dismisses in one click', async ({ page }) => {
    const server = await startStaticAppServer();
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));

    try {
      // Flow (a): pure wordless focus QR (VGS I + indefinido + sofia-bilbao-a2) on big screen -> mobile
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(`${server.url}laerer/index.html`);

      await page.locator('#chapterQrTitle').fill('Uke 43: Fortid og Bilbao');
      await page.locator('#chapterQrFocusDetails > summary').click();
      await page.locator('#chapterQrLevel').selectOption('vgs1');
      await page.locator('#chapterQrVerbTense').selectOption('indefinido');
      await page.locator('#chapterQrListening').selectOption('sofia-bilbao-a2');
      await page.locator('#chapterQrGenerateBtn').click();

      await expect(page.locator('#chapterQrSvgWrap svg')).toBeVisible();
      await expect(page.locator('#chapterQrStatus')).toContainText('Lærerfokus pakket i lenke og QR-kode');
      await expect(page.locator('#chapterQrFullscreenBtn')).toBeVisible();

      await page.locator('#chapterQrFullscreenBtn').click();
      await expect(page.locator('#chapterQrStageDialog')).toBeVisible();
      const stageBoxA = await page.locator('#chapterQrStageSvgWrap svg').boundingBox();
      expect(stageBoxA?.width).toBeGreaterThanOrEqual(400);
      await page.keyboard.press('Escape');
      await expect(page.locator('#chapterQrStageDialog')).toBeHidden();

      const focusUrl = await page.locator('#chapterQrLinkInput').inputValue();
      expect(focusUrl).toContain('#kapittel=');

      // Clean student opens pure focus QR URL on mobile viewport without intermediate welcome screen
      await page.setViewportSize({ width: 390, height: 844 });
      await page.evaluate(() => localStorage.clear());
      await page.goto(focusUrl);
      await expect(page.locator('#welcomeScreen')).toBeHidden();
      await expect(page.locator('#mainApp')).toBeVisible();
      await expect(page.locator('#homePage')).toBeVisible();
      await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: VGS I');
      await expect(page.locator('#homeTeacherFocus')).toBeVisible();
      await expect(page.locator('#homeTeacherFocus')).toContainText('Fra læreren');
      await expect(page.locator('#homeTeacherFocus')).toContainText('Uke 43: Fortid og Bilbao');
      await expect(page.locator('#homeTeacherFocus [data-teacher-focus-action="verb"]')).toContainText('Preteritum (indefinido)');
      await expect(page.locator('#homeTeacherFocus [data-teacher-focus-action="listening"]')).toContainText('Sofía velger fremtiden i Bilbao');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

      // Verify #homePrimaryContent still has strictly 2 top-level sections
      await expect(page.locator('#homePrimaryContent > section')).toHaveCount(2);

      // Verify Lag 3 Eksamensverkstedet card in feed for vgs1/vgs2/vgs3 vs omitted on ungdomsskole
      const lag3 = await page.evaluate(() => {
        const today = new Date('2026-10-15T10:00:00Z');
        const lp = loadLearningProgress();
        const getExam = (lvl, band) => {
          const cardsList = getHomeFeedCards(lp, today, false, lvl, band);
          const examIdx = cardsList.findIndex(c => c.id === 'exam:vgs');
          const firstLowerIdx = cardsList.findIndex(c => c.cefrRank < (lvl === 'vgs3' ? 3 : 2) && !c.isGapPatch && c.id !== 'quiz' && c.id !== 'review');
          return {
            examCard: cardsList[examIdx] ? { id: cardsList[examIdx].id, href: cardsList[examIdx].href, title: cardsList[examIdx].title } : null,
            examIdx,
            firstLowerIdx
          };
        };
        return {
          ungdom: getExam('ungdomsskole', 'A0'),
          vgs1: getExam('vgs1', 'A2'),
          vgs2: getExam('vgs2', 'A2'),
          vgs3: getExam('vgs3', 'B1')
        };
      });

      expect(lag3.ungdom.examCard).toBeNull();
      expect(lag3.vgs1.examCard).toEqual({
        id: 'exam:vgs',
        href: 'eksamen/index.html?spor=vgs-1',
        title: 'Eksamensverkstedet for VGS I'
      });
      expect(lag3.vgs1.examIdx).toBeGreaterThan(0);
      expect(lag3.vgs1.examIdx).toBeLessThan(lag3.vgs1.firstLowerIdx);
      expect(lag3.vgs2.examCard).toEqual({
        id: 'exam:vgs',
        href: 'eksamen/index.html?spor=vgs-2',
        title: 'Eksamensverkstedet for VGS II'
      });
      expect(lag3.vgs3.examCard).toEqual({
        id: 'exam:vgs',
        href: 'eksamen/index.html?spor=vgs-3',
        title: 'Eksamensverkstedet for VGS III'
      });
      expect(lag3.vgs3.examIdx).toBeGreaterThan(0);
      expect(lag3.vgs3.examIdx).toBeLessThan(lag3.vgs3.firstLowerIdx);

      // Verb CTA launches verbExercise, then back to Øv and listening CTA launches listeningExercise
      await page.locator('#homeTeacherFocus [data-teacher-focus-action="verb"]').click();
      await expect(page.locator('#verbExercise')).toBeVisible();
      await page.evaluate(() => {
        if (activeSessionType) abandonActiveSession();
        showPage('home');
      });
      await page.locator('#homeTeacherFocus [data-teacher-focus-action="listening"]').click();
      await expect(page.locator('#listeningExercise')).toBeVisible();
      await page.evaluate(() => {
        if (activeSessionType) abandonActiveSession();
        showPage('home');
      });

      // One-click dismiss removes Fra læreren card permanently (even across reload)
      await page.locator('#homeTeacherFocus [data-teacher-focus-dismiss="true"]').click();
      await expect(page.locator('#homeTeacherFocus')).toBeHidden();
      await page.reload();
      await expect(page.locator('#homeTeacherFocus')).toBeHidden();

      // Flow (b): chapter glossary + grammar focus near 370-byte QR v12 ceiling
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(`${server.url}laerer/index.html`);
      await page.locator('#chapterQrTitle').fill('Kap 4: Fortid');
      await page.locator('#chapterQrWords').fill([
        'el tiempo libre - fritiden',
        'quedar con amigos - møte venner',
        'tocar la guitarra - spille gitar',
        'leer un libro - lese en bok',
        'el fin de semana - helgen',
        'ayer por la tarde - i går ettermiddag',
        'de repente - plutselig',
      ].join('\n'));
      await page.locator('#chapterQrFocusDetails > summary').click();
      await page.locator('#chapterQrLevel').selectOption('vgs1');
      await page.locator('#chapterQrGrammar').selectOption('pastContrast');
      await page.locator('#chapterQrGenerateBtn').click();

      await expect(page.locator('#chapterQrSvgWrap svg')).toBeVisible();
      await expect(page.locator('#chapterQrStatus')).toContainText('Vis på storskjerm');
      const combinedUrl = await page.locator('#chapterQrLinkInput').inputValue();
      const combinedBytes = await page.evaluate((u) => new TextEncoder().encode(u).length, combinedUrl);
      expect(combinedBytes).toBeGreaterThanOrEqual(330);
      expect(combinedBytes).toBeLessThanOrEqual(367);

      await page.locator('#chapterQrFullscreenBtn').click();
      await expect(page.locator('#chapterQrStageDialog')).toBeVisible();
      const stageBoxB = await page.locator('#chapterQrStageSvgWrap svg').boundingBox();
      expect(stageBoxB?.width).toBeGreaterThanOrEqual(400);
      await page.locator('#chapterQrStageCloseBtn').click();

      // Open near-370-byte QR URL on clean mobile viewport -> direct entry into vocabStudy + Øv Lag 1
      await page.setViewportSize({ width: 390, height: 844 });
      await page.evaluate(() => localStorage.clear());
      await page.goto(combinedUrl);
      await expect(page.locator('#welcomeScreen')).toBeHidden();
      await expect(page.locator('#vocabStudy')).toBeVisible();
      await expect(page.locator('#cultureVocabularyContext')).toContainText('Kap 4: Fortid');

      await page.locator('[data-kapittel-go-home="true"]').click();
      await expect(page.locator('#homePage')).toBeVisible();
      await expect(page.locator('#homeTeacherFocus')).toBeVisible();
      await expect(page.locator('#homeTeacherFocus')).toContainText('Fra læreren');
      await expect(page.locator('#homeTeacherFocus [data-teacher-focus-action="words"]')).toContainText('Øv på 7 gloser');
      await expect(page.locator('#homeTeacherFocus [data-teacher-focus-action="grammar"]')).toContainText('Preteritum vs. Imperfektum');

      await page.locator('#homeTeacherFocus [data-teacher-focus-action="grammar"]').click();
      await expect(page.locator('#grammarExercise')).toBeVisible();
      await page.evaluate(() => {
        if (activeSessionType) abandonActiveSession();
        showPage('home');
      });

      await page.locator('#homeTeacherFocus [data-teacher-focus-dismiss="true"]').click();
      await expect(page.locator('#homeTeacherFocus')).toBeHidden();
      await page.reload();
      await expect(page.locator('#homeTeacherFocus')).toBeHidden();

      // Flow (c): VGS Spansk III focus QR on /laerer/ + /eksamen/ track inheritance for all 4 levels
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(`${server.url}laerer/index.html`);
      await page.locator('#chapterQrTitle').fill('Uke 44: Konjunktiv VGS III');
      await page.locator('#chapterQrFocusDetails > summary').click();
      await page.locator('#chapterQrLevel').selectOption('vgs3');
      await page.locator('#chapterQrGrammar').selectOption('subjuntivo');
      await page.locator('#chapterQrGenerateBtn').click();
      await expect(page.locator('#chapterQrSvgWrap svg')).toBeVisible();
      const vgs3QrUrl = await page.locator('#chapterQrLinkInput').inputValue();

      await page.setViewportSize({ width: 390, height: 844 });
      await page.evaluate(() => localStorage.clear());
      await page.goto(vgs3QrUrl);
      await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: VGS III');
      await expect(page.locator('#homeTeacherFocus')).toContainText('VGS Spansk III (B1)');

      for (const [practiceLevel, expectedTrack] of [
        ['ungdomsskole', '10-trinn'],
        ['vgs1', 'vgs-1'],
        ['vgs2', 'vgs-2'],
        ['vgs3', 'vgs-3'],
      ]) {
        await page.evaluate((lvl) => localStorage.setItem('spansk123_practiceLevel', lvl), practiceLevel);
        await page.goto(`${server.url}eksamen/index.html`);
        await expect(page.locator(`.track-tab[data-track="${expectedTrack}"]`)).toHaveAttribute('aria-pressed', 'true');
      }

      expect(errors).toEqual([]);
    } finally {
      await server.close();
    }
  });
});

test.describe('Fase 4 level-first Mitt nivå, 0-5 session deltas, and upgrade prompt', () => {
  for (const width of [390, 1440]) {
    test(`renders level-first Mitt nivå, assumed baseline, gap state, and peek-up safely at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(appUrl);
      await page.evaluate(() => {
        localStorage.clear();
        studentName = 'Kart Elev';
        setPracticeLevel('vgs1', { persist: true, refresh: false });
        const nowIso = new Date().toISOString();
        const lp = loadLearningProgress(nowIso);
        lp.placementBaseline = {
          band: 'A2',
          practiceLevel: 'vgs1',
          starterBand: 'A2',
          assumedMasteredThroughRank: 1,
          assumedMasteredThroughFineRank: 1,
          completedAt: nowIso
        };
        lp.skillProgress['a2.prepositions.por_para'] = {
          strength: 4,
          attempts: 3,
          correct: 3,
          lapses: 0,
          dueAt: null,
          lastSeenAt: nowIso
        };
        lp.skillProgress['a1.ser_estar.identity_or_location'] = {
          strength: 1,
          attempts: 1,
          correct: 0,
          lapses: 1,
          dueAt: nowIso,
          lastSeenAt: nowIso
        };
        saveLearningProgress(lp);
        showMainApp();
        showPage('brainmap');
      });

      await expect(page.locator('#brainmapBandSummary')).toContainText('VGS Spansk I og II (A2): 1 av 10 ferdigheter mestret');
      await expect(page.locator('#brainmapBandSummary')).toContainText('Aktivt nivå');
      await expect(page.locator('#brainmapBandSwitcher [data-brainmap-band="A2"]')).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('[data-brainmap-skill-action]')).toHaveCount(10);
      expect(await page.locator('[data-brainmap-skill-action]').evaluateAll(nodes =>
        nodes.every(node => node.querySelector('.brainmap-node-level')?.textContent === 'A2')
      )).toBe(true);
      await expect(page.locator('.brainmap-legend')).toContainText('Blå (stiplet) = antatt grunnlag');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

      // Peek down to A0–A1: distinguish assumed baseline, real mastery, and gap patch
      await page.locator('#brainmapBandSwitcher [data-brainmap-band="A0-A1"]').click();
      await expect(page.locator('#brainmapBandSwitcher [data-brainmap-band="A0-A1"]')).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#brainmapBandSummary')).toContainText('antatt grunnlag fra nivåsjekken');

      const a1Gap = page.locator('[data-brainmap-skill-action][onclick*="a1.ser_estar.identity_or_location"]');
      const a0Assumed = page.locator('[data-brainmap-skill-action][onclick*="a0.identity.me_llamo"]');
      await expect(a1Gap).toHaveAttribute('data-brainmap-status', 'red');
      await expect(a1Gap).toHaveAttribute('data-brainmap-state', 'needs-practice');
      await expect(a1Gap).toContainText('Trenger øving (1/5)');
      await expect(a0Assumed).toHaveAttribute('data-brainmap-status', 'assumed');
      await expect(a0Assumed).toHaveAttribute('data-brainmap-state', 'assumed');
      await expect(a0Assumed).toContainText('Antatt grunnlag');
      const fakeAttempts = await page.evaluate(() => loadLearningProgress().skillProgress['a0.identity.me_llamo']?.attempts || 0);
      expect(fakeAttempts).toBe(0);

      // Peek up to B1 without mutating active practice level
      await page.locator('#brainmapBandSwitcher [data-brainmap-band="B1"]').click();
      await expect(page.locator('.brainmap-peek-notice')).toContainText('Du kikker på neste mål (VGS Spansk III (B1))');
      await expect(page.locator('[data-brainmap-skill-action]')).toHaveCount(16);
      expect(await page.evaluate(() => getPracticeLevel())).toBe('vgs1');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    });
  }

  test('shows uniform 0-5 session skill deltas without percentages across grammar, verbs, and mixed quiz', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(appUrl);
    await page.evaluate(() => {
      localStorage.clear();
      studentName = 'Delta Elev';
      setPracticeLevel('vgs1', { persist: true, refresh: false });
      showMainApp();
      showPage('grammar');
      startGrammarTopic('porPara');
    });
    await page.getByRole('button', { name: /Start øvelser/ }).click();
    const grammarCount = await page.evaluate(() => grammarExercises.length);
    for (let i = 0; i < grammarCount; i++) {
      const answer = await page.evaluate(() => grammarExercises[grammarCurrentIndex].answer);
      const answerPattern = new RegExp(`^${answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
      const choice = page.locator('.grammar-options').getByRole('button', { name: answerPattern });
      if (await choice.count()) {
        await choice.click();
      } else if (await page.locator('#grammarSelect').count()) {
        const value = await page.locator('#grammarSelect option').evaluateAll(
          (options, expectedAnswer) => options.find(option => option.value.toLowerCase() === expectedAnswer.toLowerCase())?.value,
          answer
        );
        await page.locator('#grammarSelect').selectOption(value);
        await page.locator('#grammarSubmitBtn').click();
      } else {
        await page.locator('#grammarAnswerInput').fill(answer);
        await page.locator('#grammarSubmitBtn').click();
      }
      await page.locator('#grammarFeedback [data-feedback-next]').click();
    }
    const grammarDelta = page.locator('#grammarExerciseArea [data-session-skill-deltas]');
    await expect(grammarDelta).toBeVisible();
    await expect(grammarDelta).toContainText(/0\/5 → \d\/5/);
    await expect(grammarDelta).toContainText(/På vei|Sitter godt|Sitter svært godt/);
    expect(await grammarDelta.innerText()).not.toContain('%');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    // 2. Mixed quiz session
    await page.evaluate(() => {
      showPage('vocab');
      startBrainmapSkillPractice('a2.pronouns.direct_indirect');
    });
    const quizCount = await page.evaluate(() => mixedQuizState.quiz.items.length);
    for (let i = 0; i < quizCount; i++) {
      const answer = await page.evaluate(() => {
        const item = mixedQuizState.quiz.items[mixedQuizState.index];
        return getDiagnosisAnswerValue(item.acceptedAnswers[0]);
      });
      await page.evaluate(val => submitMixedQuizAnswer(val), answer);
      await page.locator('#mixedQuizFeedback [data-feedback-next]').click();
    }
    const quizDelta = page.locator('#mixedQuizQuestion [data-session-skill-deltas]');
    await expect(quizDelta).toBeVisible();
    await expect(quizDelta).toContainText(/0\/5 → \d\/5/);
    expect(await quizDelta.innerText()).not.toContain('%');

    // 3. Verb session
    await page.evaluate(() => {
      showPage('verbs');
      selectedVerbs = new Set(['hablar']);
      selectedTense = 'indefinido';
      startVerbSession();
    });
    const verbTotal = await page.evaluate(() => verbStats.total);
    for (let i = 0; i < verbTotal; i++) {
      const expected = await page.locator('#verbInput').getAttribute('data-expected');
      await page.locator('#verbInput').fill(expected);
      await page.getByRole('button', { name: /Sjekk svar/ }).click();
      await page.locator('#verbFeedback [data-feedback-next]').click();
    }
    const verbDelta = page.locator('#verbExerciseArea [data-session-skill-deltas]');
    await expect(verbDelta).toBeVisible();
    await expect(verbDelta).toContainText(/0\/5 → \d\/5/);
    expect(await verbDelta.innerText()).not.toContain('%');
  });

  test('triggers level upgrade suggestion at 80% ready-skill threshold and supports 1-click upgrade, dismiss, and reset', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(appUrl);

    const thresholdCheck = await page.evaluate(() => {
      localStorage.clear();
      studentName = 'Mester Elev';
      setPracticeLevel('ungdomsskole', { persist: true, refresh: false });
      const nowIso = new Date().toISOString();
      const readyA0A1 = learningCatalog.skills.filter(s => s.contentStatus !== 'planned' && (s.level === 'A0' || s.level === 'A1'));
      const lp = loadLearningProgress(nowIso);
      const makeMasteredCell = skill => {
        if (/^a1\.verbs\.(regular_ar|regular_er|regular_ir|ser|estar|ir|tener|hacer)\.present$/.test(skill.id)) {
          const verbs = skill.id.includes('regular_ar')
            ? ['hablar', 'trabajar']
            : skill.id.includes('regular_er')
              ? ['comer', 'beber']
              : skill.id.includes('regular_ir')
                ? ['vivir', 'escribir']
                : [skill.id.split('.')[2]];
          const verbForms = verbs.flatMap(v => ['0', '1', '2'].map(p => `${v}:${p}`));
          return { strength: 4, attempts: 6, correct: 6, lapses: 0, dueAt: null, lastSeenAt: nowIso, verbForms };
        }
        return { strength: 4, attempts: 3, correct: 3, lapses: 0, dueAt: null, lastSeenAt: nowIso };
      };
      // Mark 30 of 38 (78.9%) -> below 80% threshold
      readyA0A1.slice(0, 30).forEach(skill => {
        lp.skillProgress[skill.id] = makeMasteredCell(skill);
      });
      saveLearningProgress(lp);
      const belowSummary = getBandMasterySummary('A0-A1', lp);
      const belowSuggestion = getLevelUpgradeSuggestion(lp, 'ungdomsskole');

      // Mark 31st skill (81.6%) -> meets 80% threshold
      const extraSkill = readyA0A1[30];
      lp.skillProgress[extraSkill.id] = makeMasteredCell(extraSkill);
      saveLearningProgress(lp);
      const aboveSummary = getBandMasterySummary('A0-A1', lp);
      showMainApp();
      return {
        totalReady: readyA0A1.length,
        belowMeets: belowSummary.meetsUpgradeThreshold,
        belowSuggestion,
        aboveMeets: aboveSummary.meetsUpgradeThreshold
      };
    });

    expect(thresholdCheck.totalReady).toBe(38);
    expect(thresholdCheck.belowMeets).toBe(false);
    expect(thresholdCheck.belowSuggestion).toBeNull();
    expect(thresholdCheck.aboveMeets).toBe(true);

    // Banner visible on Øv without adding a third top-level <section>
    const homeBanner = page.locator('#homeLevelUpgrade [data-level-upgrade-banner]');
    await expect(homeBanner).toBeVisible();
    await expect(homeBanner).toContainText('Klar for neste nivå?');
    await expect(homeBanner).toContainText('Prøv VGS Spansk II (A2)');
    await expect(page.locator('#homePrimaryContent > section')).toHaveCount(2);

    // Also visible in Mitt nivå
    await openNavItem(page, '#navBrainmap');
    const brainmapBanner = page.locator('#brainmapLevelUpgrade [data-level-upgrade-banner]');
    await expect(brainmapBanner).toBeVisible();
    await brainmapBanner.getByRole('button', { name: 'Prøv VGS Spansk II (A2)' }).click();

    await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: VGS II');
    await expect(page.locator('#brainmapBandSummary')).toContainText('VGS Spansk I og II (A2): 0 av 10 ferdigheter mestret');

    // Reach >= 80% on vgs2 (8 of 10 = 80%) and verify dismiss + clearAllLocalAppData()
    await page.evaluate(() => {
      const nowIso = new Date().toISOString();
      const lp = loadLearningProgress(nowIso);
      const readyA2 = learningCatalog.skills.filter(s => s.contentStatus !== 'planned' && s.level === 'A2');
      readyA2.slice(0, 8).forEach(s => {
        lp.skillProgress[s.id] = { strength: 4, attempts: 3, correct: 3, lapses: 0, dueAt: null, lastSeenAt: nowIso };
      });
      saveLearningProgress(lp);
      renderBrainmap();
    });
    await expect(page.locator('#brainmapLevelUpgrade [data-level-upgrade-banner]')).toContainText('Prøv VGS Spansk III (B1)');
    await page.locator('#brainmapLevelUpgrade').getByRole('button', { name: 'Ikke nå' }).click();
    await expect(page.locator('#brainmapLevelUpgrade [data-level-upgrade-banner]')).toHaveCount(0);
    expect(await page.evaluate(() => localStorage.getItem('spansk123_dismissedLevelUpgrade'))).toBe('vgs2');

    const clearedKey = await page.evaluate(() => {
      clearAllLocalAppData();
      return localStorage.getItem('spansk123_dismissedLevelUpgrade');
    });
    expect(clearedKey).toBeNull();
  });

  test('renders all 12 verb tenses in recall mode without undefined and never builds undefined VGS verb quiz prompts', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('Verb Sjekk');
    await page.locator('.login-btn-primary').click();

    const audit = await page.evaluate(() => {
      const tenseKeys = Object.keys(VERB_TENSE_LABELS);
      const feedResults = {};
      for (const tense of tenseKeys) {
        selectedVerbs = new Set(['hablar']);
        selectedTense = tense;
        startVerbSession({
          exercises: [{
            verb: verbDatabase.hablar,
            tense,
            pronounIndex: tense.startsWith('imperativo') ? 1 : 0
          }],
          feedRecall: true
        });
        const promptEl = document.querySelector('#verbExerciseArea .conjugation-prompt');
        const spans = [...promptEl.querySelectorAll('span')].map(el => ({
          cls: el.className,
          text: el.textContent.trim()
        }));
        feedResults[tense] = {
          promptText: promptEl.textContent.replace(/\s+/g, ' ').trim(),
          spans,
          hasEmptySpan: spans.some(s => s.text.length === 0)
        };
      }
      endVerbSession();
      verbFeedRecall = false;

      const candidateIssues = [];
      for (const level of ['ungdomsskole', 'vgs1', 'vgs2', 'vgs3']) {
        const candidates = buildFrontierVerbQuizCandidates({
          level,
          learningProgress: normalizeLearningProgress(null)
        });
        for (const c of candidates) {
          if (/undefined|\bnull\b|\(\s*\)/i.test(`${c.prompt} ${c.instructionNb}`)) {
            candidateIssues.push({ level, id: c.questionId, prompt: c.prompt });
          }
        }
      }

      return { tenseKeys, feedResults, candidateIssues };
    });

    expect(audit.tenseKeys).toHaveLength(13);
    expect(audit.candidateIssues).toEqual([]);
    for (const tense of audit.tenseKeys) {
      const entry = audit.feedResults[tense];
      expect(entry.promptText, `tense ${tense}`).not.toContain('undefined');
      expect(entry.hasEmptySpan, `empty span for ${tense}`).toBe(false);
    }
    expect(audit.feedResults.subjuntivo.promptText).toContain('Es importante que');
    expect(audit.feedResults.imperativoNegativo.spans.filter(s => !s.cls)).toEqual([]);
  });

  test('keeps mobile nav visible after Dagens quiz or recognition panel and prevents 390px header squeeze', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('Aleksander Kristiansen-Solberg');
    await page.locator('.login-btn-primary').click();

    await expect(page.locator('#practiceLevelPill')).toHaveText('Nivå: Ungdomsskole');
    const headerLayout = await page.evaluate(() => {
      const brand = document.querySelector('.nav-brand');
      const userInfo = document.querySelector('.user-info');
      const range = document.createRange();
      range.selectNodeContents(brand);
      const lineRects = [...range.getClientRects()].filter(r => r.width > 0 && r.height > 0);
      const uniqueTops = new Set(lineRects.map(r => Math.round(r.top)));
      return {
        brandBox: brand.getBoundingClientRect().toJSON(),
        userInfoBox: userInfo.getBoundingClientRect().toJSON(),
        brandLineCount: uniqueTops.size,
        overflow: document.documentElement.scrollWidth > window.innerWidth
      };
    });

    expect(headerLayout.overflow).toBe(false);
    expect(headerLayout.brandLineCount).toBe(1);
    expect(headerLayout.brandBox.bottom).toBeLessThanOrEqual(headerLayout.userInfoBox.top + 2);

    // Start Dagens quiz -> nav bar hides during active quiz -> Se Kunnskapskart restores nav bar
    await openNavItem(page, '#navVocab');
    await page.locator('#startMixedQuizBtn').click();
    await expect(page.locator('#mixedQuizStudy')).toBeVisible();
    await expect(page.locator('.nav-bar')).toBeHidden();

    await page.evaluate(() => {
      mixedQuizState.answered = mixedQuizState.quiz.items.length;
      finishMixedQuiz();
    });
    await page.locator('#mixedQuizQuestion').getByRole('button', { name: 'Se Kunnskapskart' }).first().click();
    await expect(page.locator('#brainmapPage')).toBeVisible();
    await expect(page.locator('#mixedQuizStudy')).toBeHidden();
    await expect(page.locator('.nav-bar')).toBeVisible();
    expect(await page.evaluate(() => document.body.classList.contains('in-practice-session'))).toBe(false);

    // Even if recognition inputs remain inside hidden #recognitionThemePanel, nav bar stays visible on other pages
    await page.evaluate(() => {
      showPage('vocab');
      const panel = document.getElementById('recognitionThemePanel');
      panel.classList.remove('hidden');
      panel.innerHTML = '<input id="recognitionAnswerInput" value="hola">';
      syncPracticeSessionBodyClass();
    });
    await expect(page.locator('.nav-bar')).toBeHidden();

    await page.evaluate(() => showPage('brainmap'));
    await expect(page.locator('#brainmapPage')).toBeVisible();
    await expect(page.locator('.nav-bar')).toBeVisible();
    expect(await page.evaluate(() => document.body.classList.contains('in-practice-session'))).toBe(false);
  });

  test('VGS III exposes imperfecto de subjuntivo with -ra/-se acceptance and expanded B1 verbs while VGS II stays A2-scoped', async ({ page }) => {
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('VGS3 Verbelev');
    await page.locator('.login-btn-primary').click();

    await page.evaluate(() => setPracticeLevel('vgs2'));
    await openNavItem(page, '#navVerbs');
    await page.locator('#verbCustomizeDisclosure > summary').click();
    await expect(page.locator('#tenseImperfectoSubjuntivo')).toBeHidden();
    const vgs2HasB1Verb = await page.evaluate(() => getVisibleVerbEntries('vgs2').some(([k]) => k === 'proponer'));
    expect(vgs2HasB1Verb).toBe(false);

    await page.evaluate(() => setPracticeLevel('vgs3'));
    await expect(page.locator('#tenseImperfectoSubjuntivo')).toBeVisible();
    const vgs3Count = await page.evaluate(() => getVisibleVerbEntries('vgs3').length);
    expect(vgs3Count).toBeGreaterThanOrEqual(75);

    await page.evaluate(() => {
      selectTense('imperfectoSubjuntivo');
      startVerbSession({
        exercises: [
          { verb: verbDatabase.proponer, pronounIndex: 0, tense: 'imperfectoSubjuntivo' },
          { verb: verbDatabase.comprometerse, pronounIndex: 3, tense: 'imperfectoSubjuntivo' }
        ]
      });
    });

    // Test -se variant acceptance on proponer (yo -> propusiese accepted alongside propusiera)
    await page.locator('#verbInput').fill('propusiese');
    await page.getByRole('button', { name: /Sjekk svar/ }).click();
    await expect(page.locator('#verbFeedback')).toContainText(/Riktig|Helt riktig/i);

    await page.locator('#verbExercise').getByRole('button', { name: /Neste/ }).click();
    // Test canonical -ra reflexive nosotros form with written accent
    await page.locator('#verbInput').fill('nos comprometiéramos');
    await page.getByRole('button', { name: /Sjekk svar/ }).click();
    await expect(page.locator('#verbFeedback')).toContainText(/Riktig|Helt riktig/i);
  });
});
