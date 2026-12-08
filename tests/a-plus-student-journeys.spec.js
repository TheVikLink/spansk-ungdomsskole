import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { startStaticAppServer } from './helpers/static-app-server.js';
import { openNavItem } from './helpers/nav.js';

let server;

test.use({
  permissions: ['microphone'],
  launchOptions: {
    args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
  },
});

test.beforeAll(async () => {
  server = await startStaticAppServer();
});

test.afterAll(async () => {
  await server.close();
});

test.describe('A+ student journeys (Journeys 1–4)', () => {
  test('Journey 1 (390px): keeps nav-bar visible on Quiz ferdig, enables flip autoplay when toggled, and avoids card-category overlap', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => {
      window.__playedAudioSrcs = [];
      const origPlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        window.__playedAudioSrcs.push(this.getAttribute('src') || this.currentSrc || '');
        return origPlay.apply(this, arguments).catch(() => {});
      };
    });
    await page.goto(server.url);
    await page.locator('#studentNameInput').fill('Mobil 8. trinn');
    await page.locator('.login-btn-primary').click();

    // Quiz ferdig keeps .nav-bar visible and clears body.in-practice-session
    await page.locator('#homeStartMixedQuizBtn').click();
    await expect(page.locator('#mixedQuizStudy')).toBeVisible();
    await expect(page.locator('.nav-bar')).toBeHidden();
    await page.evaluate(() => {
      mixedQuizState.answered = mixedQuizState.quiz.items.length;
      finishMixedQuiz();
    });
    await expect(page.locator('#mixedQuizStudy .mixed-quiz-results')).toBeVisible();
    await expect(page.locator('.nav-bar')).toBeVisible();
    expect(await page.evaluate(() => document.body.classList.contains('in-practice-session'))).toBe(false);

    // Open Gloser -> autoplay is OFF by default -> toggle ON -> next flipped card triggers autoplay without overlapping .card-category
    await openNavItem(page, '#navVocab');
    await page.evaluate(() => {
      const card1 = cards.find(c => normalizeApprovedAudioLookup(c.es) === 'hola') || cards[0];
      const card2 = cards.find(c => normalizeApprovedAudioLookup(c.es) === 'gracias') || cards[1];
      startVocabSession('mixed', [card1, card2], { newLimit: 2 });
      sessionCards = [
        { card: card1, direction: 'no-es', responseMode: 'flip', typed: false },
        { card: card2, direction: 'no-es', responseMode: 'flip', typed: false },
      ];
      currentIndex = 0;
      showingAnswer = false;
      currentCardRated = false;
      showVocabCard();
    });

    await page.evaluate(() => flipCard());
    const autoToggle = page.locator('#flashcardArea [data-approved-audio-auto-toggle]');
    await expect(autoToggle).toHaveAttribute('aria-pressed', 'false');
    const playsBeforeToggle = await page.evaluate(() => window.__playedAudioSrcs.length);
    expect(playsBeforeToggle).toBe(0);

    await autoToggle.click();
    await expect(autoToggle).toHaveAttribute('aria-pressed', 'true');
    const statusAndCategoryBoxes = await page.evaluate(() => {
      const status = document.querySelector('#flashcardArea .correct-audio-status')?.getBoundingClientRect();
      const cat = document.querySelector('#flashcardArea .card-category')?.getBoundingClientRect();
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        statusBottom: status ? status.bottom : 0,
        catTop: cat ? cat.top : 0,
      };
    });
    expect(statusAndCategoryBoxes.overflow).toBe(false);
    expect(statusAndCategoryBoxes.statusBottom).toBeLessThanOrEqual(statusAndCategoryBoxes.catTop);

    // Rate card 1 and flip card 2 -> card 2 auto-plays
    await page.locator('#buttonArea .rating-good').click();
    await page.evaluate(() => flipCard());
    await expect.poll(() => page.evaluate(() => window.__playedAudioSrcs.length)).toBeGreaterThan(playsBeforeToggle);
  });

  test('Journey 2: missed A1 skill in adaptive diagnosis surfaces as isGapPatch on Øv', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(server.url);

    const feedResult = await page.evaluate(() => {
      localStorage.clear();
      studentName = 'Diagnose 9–10';
      setPracticeLevel('ungdomsskole', { persist: true, refresh: false, starterBand: 'A1' });
      const nowIso = new Date().toISOString();
      saveDiagnosisState({
        schemaVersion: 2,
        status: 'complete',
        startedAt: nowIso,
        completedAt: nowIso,
        questionIds: ['diag.grammar.gustar.es'],
        answers: [{ questionId: 'diag.grammar.gustar.es', targetType: 'skill', targetId: 'a1.gustar.basic', correct: false }],
        resultBand: 'A1',
        recommendedSkillIds: ['a1.gustar.basic'],
        confidence: 'medium',
        evidenceCount: 7,
        productiveAnchorCount: 1,
        insufficientEvidence: false,
      });
      const lp = loadLearningProgress(nowIso);
      lp.skillProgress['a1.gustar.basic'] = { strength: 1, attempts: 1, correct: 0, lapses: 1, dueAt: nowIso, lastSeenAt: nowIso };
      saveLearningProgress(lp);
      showMainApp();
      const feed = getHomeFeedCards(loadLearningProgress(), new Date(), false, 'ungdomsskole', 'A1');
      return {
        topThreeIds: feed.slice(0, 3).map(c => ({ id: c.id, isGapPatch: Boolean(c.isGapPatch), reason: c.reason })),
      };
    });

    const gustarIdx = feedResult.topThreeIds.findIndex(c => c.id === 'grammar:a1.gustar.basic');
    expect(gustarIdx).toBeGreaterThan(0);
    expect(gustarIdx).toBeLessThanOrEqual(2);
    expect(feedResult.topThreeIds[gustarIdx].isGapPatch).toBe(true);
    expect(feedResult.topThreeIds[gustarIdx].reason).toContain('Fra nivåsjekken');
    await expect(page.locator('#homeLearningFeed')).toContainText('Bruke gustar med én ting eller aktivitet');
  });

  test('Journey 3 (VGS III): Lag 3 visible without Vis flere, verb cues, Shift+letter & ü toolbar, choice focus, and B1 listening order/completion', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(server.url);
    await page.locator('#studentNameInput').fill('VGS III Elev');
    await page.locator('.welcome-track-card[data-welcome-track="vgs3"]').click();
    await page.locator('.login-btn-primary').click();

    // Lag 3 card is visible in initial 4 cards without clicking "Vis flere"
    await expect(page.locator('#homeLearningFeed article')).toHaveCount(4);
    await expect(page.locator('#homeLearningFeed')).toContainText('Eksamensverkstedet for VGS III');

    // #navExam displays Eksamensverkstedet
    await expect(page.locator('#navExam')).toContainText('Eksamensverkstedet');

    // buildFrontierVerbQuizCandidates includes time cues
    const verbCandidateCheck = await page.evaluate(() => {
      const cands = buildFrontierVerbQuizCandidates({ level: 'vgs3', learningProgress: normalizeLearningProgress(null) });
      return {
        indefinidoPrompt: cands.find(c => c.primaryConstruct === 'verb_indefinido')?.prompt || '',
        subjuntivoPrompt: cands.find(c => c.primaryConstruct === 'verb_subjuntivo')?.prompt || '',
        condicionalPrompt: cands.find(c => c.primaryConstruct === 'verb_condicional')?.prompt || '',
      };
    });
    expect(verbCandidateCheck.indefinidoPrompt).toContain('Ayer:');
    expect(verbCandidateCheck.subjuntivoPrompt).toContain('Es importante que:');
    expect(verbCandidateCheck.condicionalPrompt).toContain('Con más tiempo:');

    // Multiple-choice Dagens quiz focuses first [data-mixed-answer] + Shift+letter long-press + roving ü toolbar
    await page.locator('#homeStartMixedQuizBtn').click();
    await page.evaluate(() => {
      const choiceIdx = mixedQuizState.quiz.items.findIndex(item => item.responseMode === 'choice');
      if (choiceIdx >= 0) {
        mixedQuizState.index = choiceIdx;
        renderMixedQuizQuestion();
      }
    });
    const hasChoiceQuestion = await page.locator('[data-mixed-answer]').count();
    if (hasChoiceQuestion > 0) {
      await expect(page.locator('[data-mixed-answer]').first()).toBeFocused();
    }

    // Open #verb -> verify dynamic #verbPageSubtitle + time cue without feedRecall + Shift+A -> Á + ü toolbar
    await page.evaluate(() => {
      if (activeSessionType) abandonActiveSession();
      showPage('verbs');
    });
    await expect(page.locator('#verbPageSubtitle')).toContainText('kondisjonalis');
    await page.evaluate(() => {
      selectedVerbs = new Set(['decidir']);
      selectedTense = 'indefinido';
      startVerbSession();
    });
    await expect(page.locator('#verbExerciseArea .conjugation-prompt')).toContainText('Ayer');

    // Hold Shift+A for 450ms -> Á
    const verbInput = page.locator('#verbInput');
    await verbInput.focus();
    await page.keyboard.down('Shift');
    await page.keyboard.down('KeyA');
    await page.waitForTimeout(450);
    await page.keyboard.up('KeyA');
    await page.keyboard.up('Shift');
    await expect(verbInput).toHaveValue('Á');

    // Keyboard roving toolbar reaches ü and returns focus to #verbInput
    await page.locator('#verbExerciseArea .app-accent-btn').first().focus();
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('ArrowRight');
    }
    await expect(page.locator('#verbExerciseArea [data-accent-char="ü"]')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(verbInput).toHaveValue('Áü');
    await expect(verbInput).toBeFocused();

    // Listening overview sorts B1 first for VGS II, focuses h2 on open, and clears activeSessionType on completion
    await page.evaluate(() => {
      abandonActiveSession();
      showPage('dictation');
    });
    const firstListeningMeta = await page.locator('#listeningStoryList .listening-story-card .dictation-meta').first().innerText();
    expect(firstListeningMeta).toMatch(/^B1/);

    await page.locator('#listeningStoryList .listening-story-card button').first().click();
    await expect(page.locator('#listeningExercise h2')).toBeFocused();
    const completionActiveSession = await page.evaluate(() => {
      listeningState.answers = listeningState.story.questions.map(q => q.correctOptionId);
      renderListeningStoryCompletion();
      return {
        activeSessionType,
        inPracticeClass: document.body.classList.contains('in-practice-session'),
      };
    });
    expect(completionActiveSession).toEqual({ activeSessionType: null, inPracticeClass: false });
    await page.locator('#navHome').click();
    await expect(page.locator('#homePage')).toBeVisible();
  });

  test('Journey 4 (/eksamen/): self-recording releases tracks cleanly, removes grade-pressure text, supports Shift+N & ü, and separates timer status', async ({ page }) => {
    // 1. eksamen/pronunciation-recording.js matches src/pronunciation-recording.js byte-for-byte
    expect(readFileSync('eksamen/pronunciation-recording.js', 'utf8')).toBe(readFileSync('src/pronunciation-recording.js', 'utf8'));
    expect(readFileSync('eksamen/exam-data.js', 'utf8')).not.toContain('høy karakter');

    await page.addInitScript(() => {
      window.__examStreams = [];
      const origGet = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
      navigator.mediaDevices.getUserMedia = async (constraints) => {
        const s = await origGet(constraints);
        window.__examStreams.push(s);
        return s;
      };
    });

    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(`${server.url}eksamen/index.html`);

    // Timer display and status text are on separate lines / visually separated
    await page.getByRole('button', { name: 'Nullstill' }).click();
    const timerBoxes = await page.evaluate(() => {
      const disp = document.getElementById('examTimerDisplay').getBoundingClientRect();
      const statusEl = document.querySelector('.timer-box span.status-note');
      const status = statusEl.getBoundingClientRect();
      return { dispBottom: disp.bottom, statusTop: status.top, statusText: statusEl.textContent };
    });
    expect(timerBoxes.statusText).toBe('Nullstilt.');
    expect(timerBoxes.dispBottom).toBeLessThanOrEqual(timerBoxes.statusTop + 1);

    // Shift+N long-press -> Ñ and roving toolbar reaches ü in stikkordark
    const introField = page.locator('textarea[data-draft-field="intro"]');
    await introField.focus();
    await page.keyboard.down('Shift');
    await page.keyboard.down('KeyN');
    await page.waitForTimeout(450);
    await page.keyboard.up('KeyN');
    await page.keyboard.up('Shift');
    await expect(introField).toHaveValue('Ñ');

    await page.locator('.accent-bar .accent-btn').first().focus();
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('ArrowRight');
    }
    await expect(page.locator('.accent-bar .accent-btn', { hasText: 'ü' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(introField).toHaveValue('Ñü');

    // Open optional 15s self-recording in Sensorsamtale -> record -> stop releases tracks -> record again & switch question releases tracks
    const details = page.locator('.examiner-self-record');
    await details.locator('summary').click();
    await expect(details).toHaveAttribute('open', '');
    await details.getByRole('button', { name: 'Ta opp stemmen min' }).click();
    await expect(details.locator('#pronunciationRecordingStatus')).toContainText('Tar opp', { timeout: 15000 });
    await page.waitForTimeout(400);
    await details.getByRole('button', { name: 'Stopp opptaket' }).click();
    await expect(details.getByRole('button', { name: 'Hør mitt opptak' })).toBeEnabled();
    expect(await page.evaluate(() => window.__examStreams.at(-1).getTracks().map(t => t.readyState))).toEqual(['ended']);

    // Start a second recording and click Neste sensorspørsmål -> tracks must stop immediately
    await details.getByRole('button', { name: 'Ta et nytt opptak' }).click();
    await expect(details.locator('#pronunciationRecordingStatus')).toContainText('Tar opp', { timeout: 15000 });
    await page.getByRole('button', { name: 'Neste sensorspørsmål' }).click();
    expect(await page.evaluate(() => window.__examStreams.every(s => s.getTracks().every(t => t.readyState === 'ended')))).toBe(true);

    // Start recording, close details -> tracks stop; start recording, trigger visibilitychange(hidden) -> tracks stop
    await details.locator('summary').click();
    await details.getByRole('button', { name: 'Ta opp stemmen min' }).click();
    await expect(details.locator('#pronunciationRecordingStatus')).toContainText('Tar opp', { timeout: 15000 });
    await details.locator('summary').click();
    await expect.poll(() => page.evaluate(() => window.__examStreams.every(s => s.getTracks().every(t => t.readyState === 'ended')))).toBe(true);

    await details.locator('summary').click();
    await details.getByRole('button', { name: 'Ta opp stemmen min' }).click();
    await expect(details.locator('#pronunciationRecordingStatus')).toContainText('Tar opp', { timeout: 15000 });
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(await page.evaluate(() => window.__examStreams.every(s => s.getTracks().every(t => t.readyState === 'ended')))).toBe(true);
  });
});
