import { test, expect } from '@playwright/test';
import { startStaticAppServer } from './helpers/static-app-server.js';
import { legacyWorker } from './helpers/legacy-worker.js';
import { openNavItem } from './helpers/nav.js';

let server;
let serverMode = 'current';
let version = 'test-deploy-2';
let stripCssVersion = false;
let failCssStatus = 0;

test.beforeAll(async () => {
  server = await startStaticAppServer({
    transform: (filename, bytes) => {
      if (filename === 'sw.js' && serverMode === 'legacy') return legacyWorker;
      if (filename === 'sw.js') {
        return bytes
          .toString()
          .replace(/const APP_BUILD = '[^']*'/, `const APP_BUILD = '${version}'`) + `\n// ${version}`;
      }
      if (filename === 'index.html') {
        const htmlVersion = serverMode === 'legacy' ? 'test-legacy' : version;
        return bytes
          .toString()
          .replace(/name="app-build" content="[^"]*"/, `name="app-build" content="${htmlVersion}"`);
      }
      if (filename === 'dist/tailwind.css' && stripCssVersion) {
        return bytes.toString().replace(/--app-css-version:[^;]+;/g, '');
      }
      return bytes;
    }
  });
});

test.afterEach(async ({ page, context }) => {
  server.setOffline(false);
  await context.setOffline(false);
  await context.unrouteAll({ behavior: 'ignoreErrors' });
  await page.unrouteAll({ behavior: 'ignoreErrors' });
  serverMode = 'current';
  version = 'test-deploy-2';
  stripCssVersion = false;
  failCssStatus = 0;
});

test.afterAll(async () => {
  await server.close();
});

async function injectSpeechSpy(page) {
  await page.addInitScript(() => {
    window.__speechCalls = [];
    window.SpeechSynthesisUtterance = function (text) {
      window.__speechCalls.push(String(text));
    };
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        getVoices: () => [{ lang: 'es-ES', localService: true }],
        cancel: () => window.__speechCalls.push('cancel'),
        speak: () => window.__speechCalls.push('speak')
      }
    });
  });
}

for (const viewport of [
  { name: 'desktop', width: 1280, height: 850 },
  { name: 'mobile', width: 390, height: 844 }
]) {
  test(`existing student upgrade, split-brain CSS heal, mid-session airplane mode, uncached audio, and reconnect (${viewport.name})`, async ({ page, context }) => {
    test.setTimeout(90000);
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await injectSpeechSpy(page);

    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));

    // 1. First visit on legacy profile + legacy v4 cache/worker
    serverMode = 'legacy';
    await page.goto(server.url);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);

    const cachedDictationUrl = await page.evaluate(async () => {
      localStorage.clear();
      localStorage.setItem('spansk123_studentName', 'Eksisterende Elev');
      localStorage.setItem('spansk123_practiceHistory', JSON.stringify([
        { date: '2026-11-28', words: 12, correct: 10, sessions: 1, activity: 'vocab', minutes: 4 },
        { date: '2026-11-29', words: 8, correct: 7, sessions: 1, activity: 'grammar', minutes: 3 }
      ]));
      localStorage.setItem('spansk123Grammar_v1', JSON.stringify({
        progress: { articles: { total: 4, correct: 3 } }
      }));
      localStorage.setItem('spansk123_learningProgress_v1', JSON.stringify({
        schemaVersion: 1,
        createdAt: '2026-11-20T10:00:00.000Z',
        updatedAt: '2026-11-29T10:00:00.000Z',
        wordProgress: {
          'core.hola': { noToEs: { strength: 2 }, esToNo: { strength: 3 } }
        },
        skillProgress: {
          'a0.articles.definite_singular': { strength: 2, attempts: 4, correct: 3 }
        }
      }));

      const url = getDictationAudioUrls(DICTATION_STORIES[0])[1];
      const legacyCache = await caches.open('spansk123-v4');
      await legacyCache.put(url, await fetch(url));
      await legacyCache.put('./dist/tailwind.css', new Response('body { color: rgb(1, 2, 3); }', {
        headers: { 'Content-Type': 'text/css' }
      }));
      await caches.open('unrelated-example');
      return url;
    });

    await expect(page.locator('#mainApp')).toBeVisible().catch(() => {});
    await page.evaluate(() => {
      studentName = localStorage.getItem('spansk123_studentName');
      showMainApp();
    });
    await expect(page.locator('#mainApp')).toBeVisible();
    await expect(page.locator('meta[name="app-build"]')).toHaveAttribute('content', 'test-legacy');

    // 2. Simulate new deploy with split-brain CSS on first load:
    // new HTML arrives, while the very first dist/tailwind.css response serves stale CSS without --app-css-version.
    serverMode = 'current';
    version = 'test-deploy-2';
    stripCssVersion = false;

    let cssRequestsAfterDeploy = 0;
    let loadEvents = 0;
    const onLoad = () => { loadEvents += 1; };
    page.on('load', onLoad);

    await context.route('**/dist/tailwind.css*', async route => {
      cssRequestsAfterDeploy += 1;
      if (cssRequestsAfterDeploy === 1) {
        const response = await route.fetch();
        const staleCss = (await response.text()).replace(/--app-css-version:[^;]+;/g, '');
        await route.fulfill({ response, body: staleCss });
        return;
      }
      await route.continue();
    });

    // Clear legacy HTML from spansk123-v4 so reload fetches the newly deployed HTML while CSS is still split-brain.
    await page.evaluate(async () => {
      const legacyCache = await caches.open('spansk123-v4');
      for (const req of await legacyCache.keys()) {
        if (!new URL(req.url).pathname.includes('/audio/')) {
          await legacyCache.delete(req);
        }
      }
    });
    await page.reload();

    // CSS healer should trigger a single self-heal reload, resolve split-brain, and clear its guard.
    await expect.poll(() => loadEvents, { timeout: 15000 }).toBeGreaterThanOrEqual(2);
    await expect.poll(() => page.evaluate(() => ({
      build: document.querySelector('meta[name="app-build"]')?.content,
      cssVersion: getComputedStyle(document.documentElement).getPropertyValue('--app-css-version').trim().replace(/^["']|["']$/g, ''),
      guard: sessionStorage.getItem('spansk123_cssHealAttempt'),
      swBuild: navigator.serviceWorker.controller?.scriptURL
    })).catch(() => null), { timeout: 15000 }).toMatchObject({
      build: 'test-deploy-2',
      cssVersion: '2026-12-04-ux4',
      guard: null
    });
    await page.waitForTimeout(250);
    expect(loadEvents).toBeLessThanOrEqual(2);
    await context.unrouteAll();
    page.off('load', onLoad);

    // Verify styling and no horizontal overflow, plus preserved caches & profile.
    const postUpgradeState = await page.evaluate(async url => ({
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      navBg: getComputedStyle(document.querySelector('.nav-bar')).backgroundColor,
      caches: await caches.keys(),
      migratedAudioOk: Boolean(await (await caches.open('spansk123-audio-v1')).match(url)),
      studentName: localStorage.getItem('spansk123_studentName'),
      historyCount: JSON.parse(localStorage.getItem('spansk123_practiceHistory') || '[]').length,
      articlesTotal: JSON.parse(localStorage.getItem('spansk123Grammar_v1') || '{}')?.progress?.articles?.total
    }), cachedDictationUrl);

    expect(postUpgradeState.overflow).toBe(false);
    expect(postUpgradeState.navBg).not.toBe('rgba(0, 0, 0, 0)');
    expect(postUpgradeState.caches).toContain('unrelated-example');
    expect(postUpgradeState.caches).not.toContain('spansk123-v4');
    expect(postUpgradeState.migratedAudioOk).toBe(true);
    expect(postUpgradeState.studentName).toBe('Eksisterende Elev');
    expect(postUpgradeState.historyCount).toBe(2);
    expect(postUpgradeState.articlesTotal).toBe(4);

    // 3. Start Gloser session online (2 typed cards; second card is 'hola' with approved word audio)
    await openNavItem(page, '#navVocab');
    await expect(page.locator('#vocabPage')).toBeVisible();
    await page.evaluate(() => {
      const holaCard = cards.find(c => normalizeApprovedAudioLookup(c.es) === 'hola') || cards[0];
      const otherCard = cards.find(c => c.id !== holaCard.id) || cards[1];
      startVocabSession('mixed', [otherCard, holaCard], { newLimit: 2 });
      sessionCards = [
        { card: otherCard, direction: 'no-es', responseMode: 'typed', typed: true },
        { card: holaCard, direction: 'no-es', responseMode: 'typed', typed: true }
      ];
      currentIndex = 0;
      showingAnswer = false;
      currentCardRated = false;
      showVocabCard();
    });

    await expect(page.locator('#vocabStudy')).toBeVisible();
    const firstExpected = await page.evaluate(() => getExpectedAnswerText(sessionCards[0]));
    await page.locator('#typedVocabInput').fill(firstExpected);
    await page.locator('#vocabStudy').getByRole('button', { name: 'Sjekk svar' }).click();
    await page.locator('#buttonArea [data-feedback-next]').click();
    await expect(page.locator('#typedVocabInput')).toBeVisible();

    // 4. Turn Airplane mode ON mid-session!
    server.setOffline(true);
    await context.setOffline(true);
    await expect(page.locator('#offlineStatusBanner')).toBeVisible();
    await expect(page.locator('#offlineStatusBanner')).toHaveClass(/is-offline/);
    await expect(page.locator('#offlineStatusBanner')).toContainText('Du er uten nett.');
    await expect(page.locator('#vocabStudy')).toBeVisible();

    // Answer second vocab card offline and test uncached approved word audio
    const secondExpected = await page.evaluate(() => getExpectedAnswerText(sessionCards[1]));
    await page.locator('#typedVocabInput').fill(secondExpected);
    await page.locator('#vocabStudy').getByRole('button', { name: 'Sjekk svar' }).click();

    const wordAudioBtn = page.locator('#typedVocabFeedback [data-approved-audio-path]');
    await expect(wordAudioBtn).toBeVisible();
    await wordAudioBtn.click();
    await expect(page.locator('#typedVocabFeedback .correct-audio-status.is-error')).toContainText(
      'Lydopptaket kunne ikke spilles av akkurat nå. Du er uten nett, og dette opptaket er ikke lastet ned.'
    );

    const directWordAudioFetch = await page.evaluate(async path => {
      const response = await fetch(path);
      return {
        status: response.status,
        contentType: response.headers.get('content-type') || '',
        body: await response.text()
      };
    }, await wordAudioBtn.getAttribute('data-approved-audio-path'));
    expect(directWordAudioFetch.status).toBe(503);
    expect(directWordAudioFetch.contentType).toContain('text/plain');
    expect(directWordAudioFetch.body).not.toContain('<html');

    await page.locator('#buttonArea [data-feedback-next]').click();
    await expect(page.locator('#vocabStudy')).toContainText('Økten er avsluttet');
    await page.locator('#vocabStudy').getByRole('button', { name: '← Tilbake' }).click();

    // 5. Complete Grammatikk offline
    await openNavItem(page, '#navGrammar');
    await expect(page.locator('#grammarPage')).toBeVisible();
    await page.evaluate(() => {
      currentGrammarTopic = grammarTopics.articles;
      startGrammarExercises({ limit: 3 });
    });
    for (let i = 0; i < 3; i++) {
      await expect(page.locator('#grammarExercise')).toBeVisible();
      const answer = await page.evaluate(() => grammarExercises[grammarCurrentIndex].answer);
      const optionButtons = page.locator('#grammarExerciseArea .grammar-option');
      if (await optionButtons.count()) {
        await optionButtons.getByText(answer, { exact: true }).click();
      } else if (await page.locator('#grammarSelect').count()) {
        await page.locator('#grammarSelect').selectOption(answer);
        await page.locator('#grammarSubmitBtn').click();
      } else {
        await page.locator('#grammarAnswerInput').fill(answer);
        await page.locator('#grammarSubmitBtn').click();
      }
      await page.locator('#grammarNextBtn').click();
    }
    await expect(page.locator('#grammarExerciseArea .session-complete')).toBeVisible();
    await page.locator('#grammarExerciseArea').getByRole('button', { name: '← Velg tema' }).click();

    // 6. Complete Verb offline
    await openNavItem(page, '#navVerbs');
    await expect(page.locator('#verbPage')).toBeVisible();
    await page.locator('#startRecommendedVerbBtn').click();
    await expect(page.locator('#verbExercise')).toBeVisible();
    const verbTotal = await page.evaluate(() => verbStats.total);
    expect(verbTotal).toBeGreaterThan(0);
    for (let i = 0; i < verbTotal; i++) {
      const expectedVerb = await page.locator('#verbInput').getAttribute('data-expected');
      await page.locator('#verbInput').fill(expectedVerb);
      await page.locator('#verbAnswerActions').getByRole('button', { name: /Sjekk svar/ }).click();
      await page.locator('#verbFeedback [data-feedback-next]').click();
    }
    await expect(page.locator('#verbExerciseArea .session-complete')).toBeVisible();
    await page.locator('#verbExerciseArea').getByRole('button', { name: '← Tilbake' }).click();

    // 7. Attempt uncached audio offline in Uttale and Lytteøvelser -> calm Norwegian error, no TTS
    await openNavItem(page, '#navPronunciation');
    await expect(page.locator('#pronunciationPage')).toBeVisible();
    await page.locator('[data-pron-start]').first().click();
    await page.locator('[data-pron-play="word"]').click();
    await expect(page.locator('#pronunciationAudioStatus.pron-status-error')).toContainText(
      'Lydopptaket er ikke tilgjengelig. Koble til nettet og prøv igjen, eller velg en annen øvelse.'
    );
    await page.locator('[data-pron-action="exit"]').click();

    await openNavItem(page, '#navDictation');
    await expect(page.locator('#dictationPage')).toBeVisible();
    await page.evaluate(() => startListeningStory('carmen-madrid-a0'));
    await expect(page.locator('#listeningStoryAudioError')).toBeVisible();
    await expect(page.locator('#listeningStoryAudioError')).toContainText('Lyden er ikke tilgjengelig');
    await expect(page.locator('#listeningStoryStartBtn')).toBeDisabled();

    // 8. Turn network back ON -> online banner appears, audio retries cleanly, reload preserves all progress
    server.setOffline(false);
    await context.setOffline(false);
    await expect(page.locator('#offlineStatusBanner')).toBeVisible();
    await expect(page.locator('#offlineStatusBanner')).toHaveClass(/is-online/);
    await expect(page.locator('#offlineStatusBanner')).toContainText('Tilbake på nett.');

    await page.locator('#listeningStoryAudioError').getByRole('button', { name: 'Prøv lyden igjen' }).click();
    await expect(page.locator('#listeningStoryAudioError')).toBeHidden();
    await expect(page.locator('#listeningStoryAudioStatus')).toContainText('Lyden er klar');

    await page.evaluate(() => endListeningStory());
    await page.reload();
    await expect(page.locator('#mainApp')).toBeVisible();

    const finalState = await page.evaluate(() => {
      const history = JSON.parse(localStorage.getItem('spansk123_practiceHistory') || '[]');
      const grammar = JSON.parse(localStorage.getItem('spansk123Grammar_v1') || '{}');
      const learning = JSON.parse(localStorage.getItem('spansk123_learningProgress_v1') || '{}');
      return {
        studentName: localStorage.getItem('spansk123_studentName'),
        build: document.querySelector('meta[name="app-build"]')?.content,
        cssVersion: getComputedStyle(document.documentElement).getPropertyValue('--app-css-version').trim().replace(/^["']|["']$/g, ''),
        healGuard: sessionStorage.getItem('spansk123_cssHealAttempt'),
        overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
        historyActivities: history.map(entry => entry.activity),
        historyLength: history.length,
        articlesTotal: grammar?.progress?.articles?.total || 0,
        preservedWord: learning?.wordProgress?.['core.hola']?.esToNo?.strength,
        preservedSkill: learning?.skillProgress?.['a0.articles.definite_singular']?.attempts,
        speechCalls: window.__speechCalls
      };
    });

    expect(finalState.studentName).toBe('Eksisterende Elev');
    expect(finalState.build).toBe('test-deploy-2');
    expect(finalState.cssVersion).toBe('2026-12-04-ux4');
    expect(finalState.healGuard).toBeNull();
    expect(finalState.overflow).toBe(false);
    expect(finalState.historyLength).toBeGreaterThanOrEqual(5);
    expect(finalState.historyActivities).toEqual(expect.arrayContaining(['vocab', 'grammar', 'verbs']));
    expect(finalState.articlesTotal).toBeGreaterThanOrEqual(7);
    expect(finalState.preservedWord).toBe(3);
    expect(finalState.preservedSkill).toBeGreaterThanOrEqual(4);
    expect(finalState.speechCalls).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
}

test('missing stylesheet (503) heals once when recovered and never reload-loops if CSS stays missing', async ({ page, context }) => {
  await injectSpeechSpy(page);
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  let cssCalls = 0;
  let loadEvents = 0;
  page.on('load', () => { loadEvents += 1; });

  await context.route('**/dist/tailwind.css*', async route => {
    cssCalls += 1;
    if (cssCalls === 1) {
      await route.fulfill({ status: 503, contentType: 'text/plain', body: 'CSS unavailable' });
      return;
    }
    await route.continue();
  });

  await page.goto(server.url);
  await expect.poll(() => loadEvents).toBeGreaterThanOrEqual(2);
  await expect.poll(() => page.evaluate(() => ({
    hasSheet: Boolean(document.querySelector('link[rel="stylesheet"][href*="tailwind.css"]')?.sheet),
    cssVersion: getComputedStyle(document.documentElement).getPropertyValue('--app-css-version').trim().replace(/^["']|["']$/g, ''),
    guard: sessionStorage.getItem('spansk123_cssHealAttempt')
  }))).toEqual({
    hasSheet: true,
    cssVersion: '2026-12-04-ux4',
    guard: null
  });

  await context.unrouteAll();

  // Persistent 503 CSS failure must stop after one reload attempt and keep the session guard.
  loadEvents = 0;
  await context.route('**/dist/tailwind.css*', route =>
    route.fulfill({ status: 503, contentType: 'text/plain', body: 'CSS still unavailable' })
  );
  await page.goto(server.url);
  await expect.poll(() => loadEvents).toBeGreaterThanOrEqual(2);
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('spansk123_cssHealAttempt')).catch(() => null)).toBe('1');
  await page.waitForTimeout(300);
  expect(loadEvents).toBeLessThanOrEqual(2);
  expect(pageErrors).toEqual([]);
});
