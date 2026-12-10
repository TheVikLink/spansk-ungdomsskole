import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { assertSingleVisibleMainView, attachRuntimeGuards, injectHumanChaos } from './helpers/chaos-harness.js';
import { openNavItem } from './helpers/nav.js';

const baseUrl = (process.env.PROD_URL || 'https://www.spansk123.no').replace(/\/$/, '');

test.use({
  serviceWorkers: 'block',
  extraHTTPHeaders: {
    DNT: '1',
    'Sec-GPC': '1',
  },
});

async function attachAnalyticsHygiene(page) {
  const analyticsRequests = [];
  await page.addInitScript(() => {
    try {
      Object.defineProperty(navigator, 'doNotTrack', { configurable: true, get: () => '1' });
      Object.defineProperty(navigator, 'globalPrivacyControl', { configurable: true, get: () => true });
    } catch {
      // Ignore if host browser disallows redefining properties.
    }
  });
  page.on('request', (req) => {
    if (req.url().includes('/_vercel/insights/')) {
      analyticsRequests.push(req.url());
    }
  });
  return analyticsRequests;
}

test.describe('Lag 3: Syntetisk produksjonspuls', () => {
  test('SW og CSS matcher app-build, 0 analyse-støy, og kjerneflyt fungerer på mobil og desktop', async ({ page }) => {
    test.setTimeout(90000);
    const analyticsRequests = await attachAnalyticsHygiene(page);
    const guards = await attachRuntimeGuards(page);

    for (const viewport of [
      { name: 'mobile', width: 390, height: 844 },
      { name: 'desktop', width: 1280, height: 800 },
    ]) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      const homeResp = await page.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
      expect(homeResp, `${viewport.name}: missing response from ${baseUrl}/`).not.toBeNull();
      expect(homeResp.status(), `${viewport.name}: expected HTTP 200`).toBe(200);

      await page.evaluate(() => localStorage.clear());
      await page.reload({ waitUntil: 'domcontentloaded' });

      const appBuild = await page.locator('meta[name="app-build"]').getAttribute('content');
      expect(appBuild, `${viewport.name}: missing meta[name="app-build"]`).toBeTruthy();

      if (viewport.name === 'mobile') {
        const swResp = await page.request.get(`${baseUrl}/sw.js`);
        expect(swResp.status(), 'sw.js must return HTTP 200').toBe(200);
        const swText = await swResp.text();
        expect(swText).toMatch(/const\s+CACHE_NAME\s*=\s*`spansk123-/);
        const swBuildMatch = swText.match(/const\s+APP_BUILD\s*=\s*'([^']+)'/);
        expect(swBuildMatch, 'sw.js must declare APP_BUILD').not.toBeNull();
        expect(swBuildMatch[1], 'sw.js APP_BUILD must match HTML meta app-build').toBe(appBuild);

        const cssResp = await page.request.get(`${baseUrl}/dist/tailwind.css`);
        expect(cssResp.status(), 'dist/tailwind.css must return HTTP 200').toBe(200);
        const cssText = await cssResp.text();
        expect(cssText).toContain('--app-css-version');
      }

      await expect(page.locator('#welcomeScreen')).toBeVisible();
      await page.locator('#studentNameInput').fill('Syntetisk Puls');
      await page.locator('.login-btn-primary').click();
      await expect(page.locator('#mainApp')).toBeVisible();

      // Start Dagens quiz og gjennomfør 2 oppgaver + fane-bytte
      await page.locator('#homeStartMixedQuizBtn').click();
      await expect(page.locator('#mixedQuizStudy')).toBeVisible();

      for (let i = 0; i < 2; i++) {
        const q = page.locator('#mixedQuizQuestion .mixed-quiz-question');
        await expect(q).toBeVisible();
        const mode = await q.getAttribute('data-response-mode');
        if (mode === 'typed') {
          const input = page.locator('#mixedQuizAnswerInput');
          await input.fill('hola');
          await input.press('Enter');
        } else if (mode === 'select') {
          await page.locator('#mixedQuizSelect').selectOption({ index: 1 });
          await page.locator('#mixedQuizQuestion button:has-text("Sjekk svar")').click();
        } else {
          await page.locator('#mixedQuizQuestion [data-mixed-answer]').first().click();
        }
        const nextBtn = page.locator('#mixedQuizFeedback [data-feedback-next]');
        await expect(nextBtn).toBeVisible();
        if (i === 0) {
          await injectHumanChaos(page, { tabSwitch: true, blurFocus: true });
        }
        await nextBtn.click();
      }

      if (viewport.name === 'mobile') {
        page.once('dialog', (dialog) => dialog.accept());
        await page.locator('#mixedQuizStudy button:has-text("Avslutt")').click();

        // Sjekk Gloser: autolyd av som standard + at minst én godkjent ordlyd svarer HTTP 200
        await openNavItem(page, '#navVocab');
        await page.locator('.vocab-mode-card[data-vocab-mode="mixed"]').click();
        await page.locator('#vocabSettings button:has-text("Velg alle")').click();
        await page.locator('#vocabModeStartAction button:has-text("Start gloseøkt")').click();
        await expect(page.locator('#vocabStudy')).toBeVisible();

        if (await page.locator('#flashcardArea .flashcard').count() && !(await page.locator('#typedVocabInput').count()) && !(await page.locator('#vocabSelect').count())) {
          await page.locator('#flashcardArea .flashcard').click();
          const autoToggle = page.locator('#flashcardArea [data-approved-audio-auto-toggle]');
          if (await autoToggle.count()) {
            await expect(autoToggle).toHaveAttribute('aria-pressed', 'false');
          }
          const audioPath = await page.locator('#flashcardArea [data-approved-audio-path]').getAttribute('data-approved-audio-path').catch(() => null);
          if (audioPath) {
            const audioUrl = new URL(audioPath, `${baseUrl}/`).toString();
            const audioResp = await page.request.get(audioUrl);
            expect(audioResp.status(), `approved audio ${audioUrl} must return HTTP 200`).toBe(200);
          }
        }
      }

      await guards.assertClean(`Prod-puls (${viewport.name})`);
    }

    expect(analyticsRequests, 'Prod pulse must NEVER trigger /_vercel/insights/ requests').toEqual([]);
  });

  test('offentlige hovedruter svarer HTTP 200 uten konsollfeil, overflow eller analyse-støy på 390px', async ({ page }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width: 390, height: 844 });
    const analyticsRequests = await attachAnalyticsHygiene(page);
    const guards = await attachRuntimeGuards(page);

    const htmlRoutes = ['/laerer/', '/undervisning/', '/about', '/contact', '/privacy'];
    for (const route of htmlRoutes) {
      const resp = await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded' });
      expect(resp, `${route}: missing response`).not.toBeNull();
      expect(resp.status(), `${route}: expected HTTP 200`).toBe(200);
      await guards.assertClean(`Prod-puls (${route})`);
    }

    const legacySchoolResp = await page.request.get(`${baseUrl}/school`, { maxRedirects: 0 });
    expect(legacySchoolResp.status(), '/school must permanently redirect to /laerer/').toBe(301);
    expect(legacySchoolResp.headers()['location']).toBe('/laerer/');

    const legacyExamResp = await page.request.get(`${baseUrl}/eksamen/?spor=vgs-2`, { maxRedirects: 0 });
    expect(legacyExamResp.status(), '/eksamen/ must permanently redirect to Spanskeksamen.no').toBe(301);
    expect(legacyExamResp.headers()['location']).toBe('https://www.spanskeksamen.no/?spor=vgs-2');

    const llmsResp = await page.request.get(`${baseUrl}/llms.txt`);
    expect(llmsResp.status(), '/llms.txt must return HTTP 200').toBe(200);
    expect(analyticsRequests, 'Public route pulse must NEVER trigger /_vercel/insights/ requests').toEqual([]);
  });

  test('live stikkprøve: Tavlemodus, mobil spam-vern, sikkerhetskopi, flertydige gloser og Spanskeksamen.no', async ({ page }) => {
    test.setTimeout(90000);
    const analyticsRequests = await attachAnalyticsHygiene(page);
    const guards = await attachRuntimeGuards(page);

    // 1. Tavlemodus på /undervisning/jul-spania-chile/ (1280×800)
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${baseUrl}/undervisning/jul-spania-chile/`, { waitUntil: 'domcontentloaded' });
    const openBoardBtn = page.getByRole('button', { name: 'Tavlemodus' });
    await openBoardBtn.click();
    const board = page.locator('#boardModeOverlay');
    await expect(board).toBeVisible();

    await page.keyboard.press('ArrowRight');
    await expect(board.locator('.board-stage-heading')).toContainText('2. Skriv');
    const stageTextBefore = await board.locator('.board-stage-body').innerText();
    expect(stageTextBefore).not.toContain('Mi familia cena junta.');
    await board.getByRole('button', { name: 'Vis eksempelsvar' }).click();
    await expect(board.locator('.board-stage-body')).toContainText('Mi familia cena junta.');

    for (let i = 0; i < 3; i++) {
      await page.keyboard.press('ArrowRight');
    }
    await expect(board.locator('.board-stage-heading')).toContainText('5. Hent fram');
    const nextBoardBtn = board.getByRole('button', { name: 'Neste del →' });
    await expect(nextBoardBtn).toBeDisabled();
    const disabledOpacity = await nextBoardBtn.evaluate((el) => Number.parseFloat(getComputedStyle(el).opacity));
    expect(disabledOpacity).toBeLessThan(0.7);
    await page.keyboard.press('Escape');
    await expect(board).toBeHidden();
    await expect(openBoardBtn).toBeFocused();
    await guards.assertClean('Prod-stikkprøve (Tavlemodus)');

    // 2. Mobil 390×844: forenklet startskjerm, skjult footer i quiz, spam-klikk på Neste, én hovedvisning og Min fremgang
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'domcontentloaded' });

    await page.locator('#studentNameInput').fill('QA Retest');
    await page.locator('.login-btn-primary').click();
    await expect(page.locator('#homePage')).toBeVisible();
    await page.locator('#homeStartMixedQuizBtn').click();
    await expect(page.locator('#mixedQuizStudy')).toBeVisible();
    await expect(page.locator('.app-footer')).toBeHidden();
    await assertSingleVisibleMainView(page, 'Prod-stikkprøve (Dagens quiz)');

    const q = page.locator('#mixedQuizQuestion .mixed-quiz-question');
    await expect(q).toBeVisible();
    const mode = await q.getAttribute('data-response-mode');
    if (mode === 'typed') {
      await page.locator('#mixedQuizAnswerInput').fill('feil');
      await page.locator('#mixedQuizAnswerInput').press('Enter');
    } else if (mode === 'select') {
      await page.locator('#mixedQuizSelect').selectOption({ index: 1 });
      await page.locator('#mixedQuizQuestion button:has-text("Sjekk svar")').click();
    } else {
      await page.locator('#mixedQuizQuestion [data-mixed-answer]').first().click();
    }

    const nextBtn = page.locator('#mixedQuizFeedback [data-feedback-next]');
    await expect(nextBtn).toBeVisible();
    const beforeCounter = Number.parseInt(await page.locator('#mixedQuizCounter').innerText(), 10);
    const nextBox = await nextBtn.boundingBox();
    expect(nextBox).not.toBeNull();
    await page.mouse.dblclick(nextBox.x + nextBox.width / 2, nextBox.y + nextBox.height / 2);
    expect(new URL(page.url()).pathname).toBe('/');
    await expect(page.locator('.app-footer')).toBeHidden();
    const afterCounter = Number.parseInt(await page.locator('#mixedQuizCounter').innerText(), 10);
    expect(afterCounter - beforeCounter).toBeLessThanOrEqual(1);

    page.once('dialog', (dialog) => dialog.accept());
    await page.locator('#mixedQuizStudy button:has-text("Avslutt")').click();
    await expect(page.locator('#homePage')).toBeVisible();
    await assertSingleVisibleMainView(page, 'Prod-stikkprøve (etter avsluttet quiz)');

    await page.locator('#navBrainmap').click();
    await expect(page.locator('#brainmapPage')).toBeVisible();
    await guards.assertClean('Prod-stikkprøve (Min fremgang 390px)');

    // 3. Sikkerhetskopi-nedlasting (Last ned fremgang)
    await openNavItem(page, '.logout-btn');
    const modal = page.locator('.settings-modal');
    await expect(modal).toBeVisible();
    await modal.locator('details summary:has-text("Sikkerhetskopi")').click();
    const downloadPromise = page.waitForEvent('download');
    await modal.getByRole('button', { name: /Last ned fremgang/ }).click();
    const download = await downloadPromise;
    expect(await download.failure()).toBeNull();
    const dlPath = await download.path();
    expect(dlPath).toBeTruthy();
    const exported = JSON.parse(await readFile(dlPath, 'utf8'));
    expect(exported.studentName).toBe('QA Retest');
    await modal.getByRole('button', { name: 'Lagre', exact: true }).click();
    await expect(modal).toBeHidden();

    // 4. Flertydig glose (mañana -> morgen med «Betyr også: i morgen.»)
    await page.evaluate(() => {
      showPage('vocab', { skipGuard: true, skipHashUpdate: true });
      const mananaCard = cards.find((c) => c.es === 'mañana' && c.no === 'i morgen');
      sessionCards = [{ card: mananaCard, direction: 'es-no', responseMode: 'typed', typed: true }];
      currentIndex = 0;
      activeSessionType = 'vocabulary';
      document.getElementById('vocabSettings').classList.add('hidden');
      document.getElementById('vocabStudy').classList.remove('hidden');
      showVocabCard();
    });
    await page.locator('#typedVocabInput').fill('morgen');
    await page.locator('#typedVocabInput').press('Enter');
    await expect(page.locator('#typedVocabFeedback [data-alt-meaning-note]')).toContainText('Betyr også: i morgen.');

    // 5. Egen eksamensplattform via 301-viderekobling fra /eksamen/?spor=vgs-2 til Spanskeksamen.no
    await page.goto(`${baseUrl}/eksamen/?spor=vgs-2`, { waitUntil: 'domcontentloaded' });
    expect(page.url()).toBe('https://www.spanskeksamen.no/?spor=vgs-2');
    await expect(page.locator('.track-tab[data-track="vgs-2"]')).toHaveAttribute('aria-pressed', 'true');
    await guards.assertClean('Prod-stikkprøve (Spanskeksamen.no)');
    expect(analyticsRequests, 'Prod spot-check must NEVER trigger /_vercel/insights/ requests').toEqual([]);
  });
});
