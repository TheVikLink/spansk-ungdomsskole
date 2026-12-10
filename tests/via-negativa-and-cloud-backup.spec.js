import { test, expect } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { startLocalDevServer } from '../scripts/local-dev-server.mjs';
import { buildEksamenSite } from '../scripts/build-eksamen-site.mjs';

async function startStaticServer() {
  const srv = await startLocalDevServer({ enforcePaywall: false });
  return { url: srv.origin, close: srv.close };
}

for (const viewport of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  test(`standalone Eksamensverkstedet has clean branding and zero ungdomsskole/Feide cross-clutter (${viewport.name})`, async ({ page }) => {
    const server = await startStaticServer();
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    try {
      await page.setViewportSize(viewport);
      await page.goto(`${server.url}/eksamen/`);

      await expect(page.getByRole('heading', { name: 'Eksamensverksted i spansk' })).toBeVisible();
      await expect(page.locator('.brand-wordmark')).toHaveText('Spanskeksamen.no');
      await expect(page.locator('.top-nav a')).toHaveCount(6);
      await expect(page.locator('.top-nav a[href="/skole"]')).toHaveCount(0);
      await expect(page.locator('#for-spansklaereren a[href="/skole"]')).toHaveCount(1);
      await expect(page.locator('a[href*="/school"]')).toHaveCount(0);
      await expect(page.locator('a[href*="undervisning"]')).toHaveCount(0);
      await expect(page.locator('#for-spansklaereren a[href="https://www.spansk123.no/laerer/"]')).toHaveCount(1);
      await expect(page.locator('a[href*="laerer"]')).toHaveCount(1);
      await expect(page.locator('#for-spansklaereren')).not.toContainText('Feide');
      await expect(page.locator('#for-spansklaereren')).not.toContainText('DBA');

      for (const track of ['10. trinn (muntlig)', 'VGS Spansk I', 'VGS Spansk II', 'VGS Spansk III', 'Utvidede tider']) {
        await expect(page.getByRole('button', { name: track, exact: true })).toBeVisible();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      expect(errors).toEqual([]);
    } finally {
      await server.close();
    }
  });

  test(`simplified ungdomsskole app keeps 2-track start, 2-tab nav, 3 tenses, A0-A1 listening, and direct Preposisjonsjakt (${viewport.name})`, async ({ page }) => {
    const server = await startStaticServer();
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    try {
      await page.setViewportSize(viewport);
      await page.goto(`${server.url}/`);

      // Welcome screen: 2 ungdomsskole tracks, Drive/OneDrive restore, no VGS/placement/Madrigal/Feide
      await expect(page.locator('[data-welcome-track]')).toHaveCount(2);
      await expect(page.locator('[data-welcome-track="a0"]')).toBeVisible();
      await expect(page.locator('[data-welcome-track="a1"]')).toBeVisible();
      await expect(page.locator('#welcomeDiagnosisBtn')).toHaveCount(0);
      await expect(page.locator('#welcomeMadrigalPreview')).toHaveCount(0);
      await expect(page.locator('#welcomeCloudOpenBtn')).toBeVisible();
      await expect(page.locator('#welcomeScreen a[href*="/school"]')).toHaveCount(0);
      await expect(page.locator('#welcomeScreen a[href*="eksamen"]')).toHaveCount(0);

      await expect(page.locator('#studentNameInput')).toHaveCount(0);
      await page.locator('[data-welcome-track="a1"]').click();
      await page.getByRole('button', { name: 'Start øving' }).click();

      // Top navigation: clean Øv + Min fremgang + Innstillinger, no dropdown, VGS pill or teacher link clutter
      await expect(page.locator('#navExploreMenu')).toHaveCount(0);
      await expect(page.locator('#practiceLevelPill')).toHaveCount(0);
      await expect(page.locator('#navHome')).toHaveAttribute('aria-current', 'page');
      await expect(page.locator('#navBrainmap')).toHaveText('Min fremgang');
      await expect(page.locator('.app-footer a[href*="/school"]')).toHaveCount(0);

      // Home shortcuts: balanced 4 practice areas (2x2 on mobile); Preposisjonsjakt lives inside Grammatikk
      await expect(page.locator('#homePracticeShortcuts .home-shortcut-card')).toHaveCount(4);
      for (const key of ['vocab', 'verbs', 'grammar', 'listening']) {
        await expect(page.locator(`.home-shortcut-card[data-shortcut="${key}"]`)).toBeVisible();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);

      // Verbs: strictly 3 ungdomsskole tenses visible
      await page.locator('.home-shortcut-card[data-shortcut="verbs"]').click();
      await page.locator('#verbCustomizeDisclosure > summary').click();
      const visibleTenses = await page.locator('#verbTenseSelector .tense-btn:visible').evaluateAll((els) =>
        els.map((el) => el.dataset.tense),
      );
      expect(visibleTenses).toEqual(['presente', 'futuro', 'perfecto']);
      await page.locator('#verbSettings').getByRole('button', { name: /Tilbake til Øv/ }).click();

      // Listening: A0-A1 stories visible, Diktat hidden
      await page.locator('.home-shortcut-card[data-shortcut="listening"]').click();
      await expect(page.locator('#listeningOverview')).toBeVisible();
      await expect(page.locator('#dictationOverview')).toHaveCount(0);
      await page.locator('#listeningOverview').getByRole('button', { name: /Tilbake til Øv/ }).click();

      // Preposisjonsjakt: accessed directly from Grammatikk without hidden 4-game menu
      await page.locator('.home-shortcut-card[data-shortcut="grammar"]').click();
      await page.locator('#grammarPage [data-shortcut="prepo"]').click();
      await expect(page.locator('#prepoInvadersSetup')).toBeVisible();
      await expect(page.locator('#gamesMenu')).toHaveCount(0);
      await page.locator('#prepoInvadersSetup').getByRole('button', { name: /Tilbake til Grammatikk/ }).click();

      // Min fremgang: unified Drive/OneDrive + weekly summary + 4 area cards
      await page.locator('#navBrainmap').click();
      await expect(page.locator('#navBrainmap')).toHaveAttribute('aria-current', 'page');
      await expect(page.locator('[data-cloud-backup-card]')).toBeVisible();
      await expect(page.locator('#minFremgangWeek')).toBeVisible();
      await expect(page.locator('#minFremgangAreas .min-fremgang-card')).toHaveCount(4);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);

      expect(errors).toEqual([]);
    } finally {
      await server.close();
    }
  });
}

test('1-click Google Drive / OneDrive save, reuse, abort, fallback, and Chromebook-wipe restore with VGS migration', async ({ page }) => {
  const server = await startStaticServer();
  try {
    await page.addInitScript(() => {
      window.__fsState = {
        savePickerCalls: 0,
        lastSavePickerOpts: null,
        lastOpenPickerOpts: null,
        writes: [],
        permissionState: 'granted',
        requestPermissionCalls: 0,
        saveMode: 'ok',
        openPayload: null,
        openFileSizeOverride: null,
      };

      const makeHandle = (name) => ({
        name,
        async queryPermission() {
          return window.__fsState.permissionState;
        },
        async requestPermission() {
          window.__fsState.requestPermissionCalls += 1;
          window.__fsState.permissionState = 'granted';
          return 'granted';
        },
        async createWritable() {
          if (window.__fsState.saveMode === 'write-fail') {
            const err = new Error('Deleted');
            err.name = 'NotFoundError';
            throw err;
          }
          return {
            async write(text) {
              window.__fsState.writes.push({ name, text });
            },
            async close() {},
          };
        },
        async getFile() {
          const text = window.__fsState.openPayload || '{}';
          return {
            name,
            size: window.__fsState.openFileSizeOverride ?? text.length,
            async text() {
              return text;
            },
          };
        },
      });

      window.showSaveFilePicker = async (opts) => {
        window.__fsState.savePickerCalls += 1;
        window.__fsState.lastSavePickerOpts = opts;
        if (window.__fsState.saveMode === 'abort') {
          const err = new Error('User cancelled');
          err.name = 'AbortError';
          throw err;
        }
        if (window.__fsState.saveMode === 'security-error') {
          const err = new Error('Blocked by ChromeOS policy');
          err.name = 'SecurityError';
          throw err;
        }
        return makeHandle(opts?.suggestedName || 'spansk123-fremgang.json');
      };

      window.showOpenFilePicker = async (opts) => {
        window.__fsState.lastOpenPickerOpts = opts;
        return [makeHandle('min-chromebook-backup.json')];
      };
    });

    await page.goto(`${server.url}/`);
    await page.getByRole('button', { name: 'Start øving' }).click();
    await page.evaluate(() => { studentName = 'Emil'; localStorage.setItem('spansk123_studentName', 'Emil'); });

    // Open Min fremgang and test 1st save (opens picker) + 2nd save (1-click overwrite, NO picker!)
    await page.locator('#navBrainmap').click();
    const saveBtn = page.locator('[data-cloud-backup-card] [data-cloud-backup-save]');
    await saveBtn.click();

    await expect(page.locator('[data-cloud-backup-card] [data-cloud-backup-status]')).toContainText('Lagret i spansk123-fremgang.json');
    let fsState = await page.evaluate(() => ({
      calls: window.__fsState.savePickerCalls,
      pickerId: window.__fsState.lastSavePickerOpts?.id,
      writes: window.__fsState.writes.length,
      parsed: JSON.parse(window.__fsState.writes[0].text),
      itpWarnings: document.querySelectorAll('[data-cloud-backup-itp-warning]').length,
    }));
    expect(fsState.calls).toBe(1);
    expect(fsState.pickerId).toBe('spansk123-backup');
    expect(fsState.writes).toBe(1);
    expect(fsState.parsed.studentName).toBe('Emil');
    expect(fsState.parsed.version).toBe('spansk123_export_v1');
    expect(fsState.itpWarnings).toBe(0);

    // Second click overwrites same handle directly without reopening picker
    await saveBtn.click();
    fsState = await page.evaluate(() => ({
      calls: window.__fsState.savePickerCalls,
      writes: window.__fsState.writes.length,
    }));
    expect(fsState.calls).toBe(1);
    expect(fsState.writes).toBe(2);

    // Permission 'prompt' after browser restart triggers 1 permission request and still avoids picker
    await page.evaluate(() => { window.__fsState.permissionState = 'prompt'; });
    await saveBtn.click();
    fsState = await page.evaluate(() => ({
      calls: window.__fsState.savePickerCalls,
      writes: window.__fsState.writes.length,
      reqCalls: window.__fsState.requestPermissionCalls,
    }));
    expect(fsState.calls).toBe(1);
    expect(fsState.reqCalls).toBe(1);
    expect(fsState.writes).toBe(3);

    // AbortError on forcePicker shows friendly Norwegian cancel message
    await page.evaluate(() => { window.__fsState.saveMode = 'abort'; });
    await page.locator('[data-cloud-backup-rechoose]').click();
    await expect(page.locator('[data-cloud-backup-card] [data-cloud-backup-status]')).toContainText('Lagring avbrutt');

    // ChromeOS SecurityError falls back cleanly to standard file download
    await page.evaluate(async () => {
      await window.CloudBackup.clearHandle();
      window.__fsState.saveMode = 'security-error';
    });
    const downloadPromise = page.waitForEvent('download');
    await saveBtn.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^spansk-fremgang-\d{4}-\d{2}-\d{2}\.json$/);
    await expect(page.locator('[data-cloud-backup-card] [data-cloud-backup-status]')).toContainText('lastet ned som fil');

    // Simulate Chromebook wipe: clear storage, restore legacy VGS backup from Google Drive, verify non-destructive migration + relink
    const legacyVgsBackup = JSON.stringify({
      version: 'spansk123_export_v1',
      studentName: 'Nora',
      practiceLevel: 'vgs2',
      starterBand: 'B1',
      vocabData: [],
      practiceHistory: [{ date: '2026-12-08', words: 12, correct: 10, sessions: 1 }],
    });
    await page.evaluate((payload) => {
      localStorage.clear();
      window.__fsState.openPayload = payload;
      window.__fsState.saveMode = 'ok';
    }, legacyVgsBackup);
    await page.reload();
    await expect(page.locator('#welcomeCloudOpenBtn')).toBeVisible();

    // Oversized (> 5 MiB) file rejected cleanly
    await page.evaluate((payload) => {
      window.__fsState.openPayload = payload;
      window.__fsState.openFileSizeOverride = 6 * 1024 * 1024;
    }, legacyVgsBackup);
    await page.locator('#welcomeCloudOpenBtn').click();
    await expect(page.locator('#welcomeScreen [data-cloud-backup-status]')).toContainText('5 MB');

    // Valid Chromebook restore imports progress, normalizes legacy VGS level to ungdomsskole A1, and relinks filename
    await page.evaluate((payload) => {
      window.__fsState.openPayload = payload;
      window.__fsState.openFileSizeOverride = null;
    }, legacyVgsBackup);
    await Promise.all([
      page.waitForNavigation(),
      page.locator('#welcomeCloudOpenBtn').click(),
    ]);
    await expect(page.locator('#userName')).toHaveText('Nora');
    const migrated = await page.evaluate(() => ({
      level: localStorage.getItem('spansk123_practiceLevel'),
      band: localStorage.getItem('spansk123_starterBand'),
      meta: window.CloudBackup.getMeta(),
    }));
    expect(migrated.level).toBe('ungdomsskole');
    expect(migrated.band).toBe('A1');
    expect(migrated.meta?.fileName).toBe('min-chromebook-backup.json');

    // Session completion shows 1-click Drive/OneDrive prompt without stealing focus
    await page.locator('#navHome').click();
    await page.locator('.home-shortcut-card[data-shortcut="vocab"]').click();
    await page.locator('[data-vocab-mode="mixed"]').click();
    await page.locator('#vocabStudy').getByRole('button', { name: '✕ Avslutt' }).click();
    await expect(page.locator('#flashcardArea [data-cloud-backup-prompt]')).toBeVisible();
    await expect(page.locator('#flashcardArea [data-cloud-backup-save]')).not.toBeFocused();
    await page.locator('#flashcardArea [data-cloud-backup-save]').click();
    await expect(page.locator('#flashcardArea [data-cloud-backup-status]')).toContainText('Lagret i min-chromebook-backup.json');
  } finally {
    await server.close();
  }
});

test('browsers without File System Access API fall back cleanly to JSON download', async ({ page }) => {
  const server = await startStaticServer();
  try {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'showSaveFilePicker', { value: undefined, configurable: true });
      Object.defineProperty(window, 'showOpenFilePicker', { value: undefined, configurable: true });
    });
    await page.goto(`${server.url}/`);
    await page.getByRole('button', { name: 'Start øving' }).click();
    await page.locator('#navBrainmap').click();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('[data-cloud-backup-card] [data-cloud-backup-save]').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^spansk-fremgang-\d{4}-\d{2}-\d{2}\.json$/);
    await expect(page.locator('[data-cloud-backup-card] [data-cloud-backup-status]')).toContainText('Fremgangsfil lastet ned');
  } finally {
    await server.close();
  }
});

test('iPadOS Safari with keyboard triggers Web Share file backup, shows 7-day ITP notice, and survives QuotaExceededError', async ({ page }) => {
  const server = await startStaticServer();
  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));

  try {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.addInitScript(() => {
      window.__shareCalls = [];
      window.__shareMode = 'ok';
      Object.defineProperty(window, 'showSaveFilePicker', { value: undefined, configurable: true });
      Object.defineProperty(window, 'showOpenFilePicker', { value: undefined, configurable: true });
      Object.defineProperty(navigator, 'userAgent', {
        value: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15',
        configurable: true,
      });
      Object.defineProperty(navigator, 'platform', { value: 'MacIntel', configurable: true });
      Object.defineProperty(navigator, 'maxTouchPoints', { value: 5, configurable: true });
      Object.defineProperty(navigator, 'canShare', {
        value: (data) => Boolean(data && Array.isArray(data.files) && data.files.length > 0),
        configurable: true,
      });
      Object.defineProperty(navigator, 'share', {
        value: async (payload) => {
          window.__shareCalls.push({
            title: payload?.title,
            fileCount: payload?.files?.length || 0,
            fileName: payload?.files?.[0]?.name || '',
            fileType: payload?.files?.[0]?.type || '',
          });
          if (window.__shareMode === 'abort') {
            const err = new Error('Cancelled');
            err.name = 'AbortError';
            throw err;
          }
          if (window.__shareMode === 'fail') {
            const err = new Error('Share rejected');
            err.name = 'NotAllowedError';
            throw err;
          }
        },
        configurable: true,
      });
    });

    await page.goto(`${server.url}/`);
    await page.getByRole('button', { name: 'Start øving' }).click();
    await page.locator('#navBrainmap').click();

    const env = await page.evaluate(() => window.CloudBackup.getEnvironment());
    expect(env).toMatchObject({
      isIPad: true,
      isIosOrIpadOs: true,
      canWebShareFile: true,
      itpRisk: true,
      isStandalone: false,
    });

    // Calm 7-day ITP notice is shown on iPadOS Safari, and button labels Web Share honestly
    await expect(page.locator('[data-cloud-backup-card] [data-cloud-backup-itp-warning]')).toContainText('7 dager uten besøk');
    await expect(page.locator('[data-cloud-backup-card] [data-cloud-backup-save]')).toContainText('Del til Filer, OneDrive eller Google Drive');

    // Clicking save invokes Web Share with a JSON File even when pointer is fine (attached keyboard)
    await page.locator('[data-cloud-backup-card] [data-cloud-backup-save]').click();
    await expect(page.locator('[data-cloud-backup-card] [data-cloud-backup-status]')).toContainText('Delt fremgangsfil');
    const shareCall = await page.evaluate(() => window.__shareCalls[0]);
    expect(shareCall).toMatchObject({
      fileCount: 1,
      fileType: 'application/json',
    });
    expect(shareCall.fileName).toMatch(/^spansk-fremgang-\d{4}-\d{2}-\d{2}\.json$/);

    // AbortError shows friendly cancel status
    await page.evaluate(() => { window.__shareMode = 'abort'; });
    await page.locator('[data-cloud-backup-card] [data-cloud-backup-save]').click();
    await expect(page.locator('[data-cloud-backup-card] [data-cloud-backup-status]')).toContainText('Deling avbrutt');

    // Non-abort share error falls back cleanly to JSON download with Filer-app guidance
    await page.evaluate(() => { window.__shareMode = 'fail'; });
    const downloadPromise = page.waitForEvent('download');
    await page.locator('[data-cloud-backup-card] [data-cloud-backup-save]').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^spansk-fremgang-\d{4}-\d{2}-\d{2}\.json$/);
    await expect(page.locator('[data-cloud-backup-card] [data-cloud-backup-status]')).toContainText('Filer-appen');

    // Standalone PWA on iPad suppresses the Safari 7-day ITP notice
    const standaloneCheck = await page.evaluate(() => {
      const standaloneEnv = window.CloudBackup.getEnvironment(
        { userAgent: navigator.userAgent, platform: 'MacIntel', maxTouchPoints: 5, standalone: true },
        window
      );
      return {
        itpRisk: standaloneEnv.itpRisk,
        notice: window.CloudBackup.getItpNotice(standaloneEnv),
      };
    });
    expect(standaloneCheck.itpRisk).toBe(false);
    expect(standaloneCheck.notice).toBe('');

    // QuotaExceededError on localStorage writes & imports fails gracefully without uncaught errors
    const quotaResult = await page.evaluate(() => {
      const proto = Storage.prototype;
      const origSet = proto.setItem;
      proto.setItem = function () {
        const err = new Error('Quota exceeded');
        err.name = 'QuotaExceededError';
        throw err;
      };
      try {
        const savedOk = saveData();
        const importRes = importProgressText(JSON.stringify({
          version: 'spansk123_export_v1',
          studentName: 'Test',
          vocabData: [],
        }));
        return { savedOk, importRes };
      } finally {
        proto.setItem = origSet;
      }
    });
    expect(quotaResult.savedOk).toBe(false);
    expect(quotaResult.importRes.format).toBe('quota_exceeded');
    expect(quotaResult.importRes.message).toContain('Lagringsplassen i nettleseren er full');
    await expect(page.locator('.toast')).toContainText('Lagringsplassen i nettleseren er full');
    expect(pageErrors).toEqual([]);
  } finally {
    await server.close();
  }
});

test('teacher page and lesson catalog focus cleanly on ungdomsskole with stateless school code and no Feide/DBA clutter', async ({ page }) => {
  const server = await startStaticServer();
  try {
    await page.goto(`${server.url}/laerer/`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Spanskøving elevene faktisk husker');
    await expect(page.locator('a[href*="/school"]')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('Skolepakke med Feide');
    await expect(page.locator('#chapterQrVerbTense option')).toHaveCount(4); // Ingen + 3 core tenses

    await page.goto(`${server.url}/undervisning/`);
    await expect(page.locator('.top-nav a[href*="/school"]')).toHaveCount(0);
    await expect(page.locator('.top-nav a[href*="eksamen"]')).toHaveCount(0);
    await expect(page.locator('.package-hero')).not.toContainText('Skolepakke med Feide');
  } finally {
    await server.close();
  }
});

test('SM-2 vacation backlog protection paces large post-holiday queues gently without mutating card schedules', async ({ page }) => {
  const server = await startStaticServer();
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${server.url}/`);
    await page.getByRole('button', { name: 'Start øving' }).click();

    const snapshotBefore = await page.evaluate(() => {
      const overdueIso = new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString();
      const allowed = cards.filter(c => isCardAllowedForLevel(c, 'ungdomsskole')).slice(0, 40);
      for (const card of allowed) {
        card.noEs = { ...card.noEs, repetitions: 2, interval: 4, nextReview: overdueIso };
        card.esNo = { ...card.esNo, repetitions: 2, interval: 4, nextReview: overdueIso };
        card.reviews = 4;
      }
      const oldDate = new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
      practiceHistory.push({
        sessionId: 'before-christmas',
        date: oldDate,
        timestamp: overdueIso,
        area: 'vocabulary',
        durationMinutes: 6,
        xp: 20
      });
      saveData();
      renderHomePage();
      return JSON.stringify(cards.map(c => [c.id, c.noEs.nextReview, c.esNo.nextReview]));
    });

    // Home feed shows calm welcome-back message
    await expect(page.locator('#homePrimaryContent')).toContainText('Velkommen tilbake!');

    // Open Gloser: backlog banner appears and recommends a 15-item calm batch out of 80 due items
    await page.locator('.home-shortcut-card[data-shortcut="vocab"]').click();
    await expect(page.locator('#statDue')).toHaveText('80');
    await expect(page.locator('#vocabBacklogBanner')).toBeVisible();
    await expect(page.locator('#vocabBacklogBanner')).toContainText('Velkommen tilbake etter pausen!');
    await expect(page.locator('#vocabBacklogBanner')).toContainText('Vi tar 15 i dag');
    await expect(page.locator('#reviewModeMeta')).toContainText('15 i dagens bolk (80 venter totalt)');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    // Clicking 1-click calm batch starts a 15-card session (NOT 50 or 80) and does not mutate card schedules
    await page.locator('#startVocabBacklogBatchBtn').click();
    await expect(page.locator('#vocabStudy')).toBeVisible();
    const batchLength = await page.evaluate(() => sessionCards.length);
    expect(batchLength).toBe(15);
    const snapshotAfter = await page.evaluate(() => JSON.stringify(cards.map(c => [c.id, c.noEs.nextReview, c.esNo.nextReview])));
    expect(snapshotAfter).toBe(snapshotBefore);

    // Explicit student override of reviewCardsLimit is honored
    await page.locator('#vocabStudy').getByRole('button', { name: '✕ Avslutt' }).click();
    await page.locator('#buttonArea').getByRole('button', { name: '← Tilbake' }).click();
    await expect(page.locator('#vocabSettings')).toBeVisible();
    await page.locator('#vocabCustomizeDisclosure > summary').click();
    await page.locator('#reviewCardsLimit').fill('30');
    await expect(page.locator('#reviewModeMeta')).toContainText('30 ord klare');
    await page.locator('[data-vocab-mode="review"]').click();
    expect(await page.evaluate(() => sessionCards.length)).toBe(30);
  } finally {
    await server.close();
  }
});

test('open SEO landing pages (FSP6219, FSP6222, PSP5830), lazy-loaded standalone workshop, and 78-verb conjugator work under strict CSP at 1280px and 390px', async ({ page }) => {
  const tempDist = await mkdtemp(path.join(os.tmpdir(), 'spanskeksamen-seo-pw-'));
  await buildEksamenSite({ outputDir: tempDist });

  const strictCsp = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; media-src 'self' blob:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'";
  const srv = await startLocalDevServer({
    rootDir: tempDist,
    enforcePaywall: false,
    extraHeaders: { 'Content-Security-Policy': strictCsp },
  });
  const baseUrl = srv.origin;

  const pageErrors = [];
  const consoleErrors = [];
  const requestedPaths = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('request', (req) => {
    try {
      requestedPaths.push(new URL(req.url()).pathname);
    } catch {
      // Ignore non-URL requests.
    }
  });

  try {
    // Initial load of standalone / must render 10. trinn immediately without downloading VGS track chunks
    await page.setViewportSize({ width: 1280, height: 850 });
    await page.goto(`${baseUrl}/`);
    await expect(page.getByRole('heading', { name: 'Eksamensverksted i spansk' })).toBeVisible();
    await expect(page.locator('#workshopRoot')).toContainText('10. trinn muntlig');
    expect(requestedPaths.some((p) => p.includes('/assets/exam-boot.'))).toBe(true);
    expect(requestedPaths.some((p) => p.includes('/assets/track-vgs-'))).toBe(false);
    expect(requestedPaths.some((p) => p.includes('/assets/track-tider.'))).toBe(false);

    // Switching tabs dynamically loads each VGS track and Utvidede tider cleanly
    await page.getByRole('button', { name: 'VGS Spansk I', exact: true }).click();
    await expect(page.locator('.topic-card-btn')).toHaveCount(6);
    expect(requestedPaths.some((p) => p.includes('/assets/track-vgs-1.'))).toBe(true);

    await page.getByRole('button', { name: 'VGS Spansk II', exact: true }).click();
    await expect(page.locator('.topic-card-btn')).toHaveCount(6);
    expect(requestedPaths.some((p) => p.includes('/assets/track-vgs-2.'))).toBe(true);

    await page.getByRole('button', { name: 'VGS Spansk III', exact: true }).click();
    await expect(page.locator('.topic-card-btn')).toHaveCount(5);
    expect(requestedPaths.some((p) => p.includes('/assets/track-vgs-3.'))).toBe(true);

    await page.getByRole('button', { name: 'Utvidede tider', exact: true }).click();
    await expect(page.locator('#workshopRoot')).toContainText('Hurtigtrener');
    expect(requestedPaths.some((p) => p.includes('/assets/track-tider.'))).toBe(true);

    // Direct deep link /?spor=vgs-2 loads only track-vgs-2 (not vgs-1 or vgs-3) with VGS II header & collapsible rules
    requestedPaths.length = 0;
    await page.goto(`${baseUrl}/?spor=vgs-2`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('VGS Spansk II (FSP6222)');
    await expect(page.locator('.topic-card-btn')).toHaveCount(6);
    await expect(page.locator('.rule-banner-details')).not.toHaveAttribute('open', '');
    await expect(page.locator('.models-disclosure > summary').first()).toContainText('kommenterte mønstertekster');
    expect(requestedPaths.some((p) => p.includes('/assets/track-vgs-2.'))).toBe(true);
    expect(requestedPaths.some((p) => p.includes('/assets/track-vgs-1.'))).toBe(false);
    expect(requestedPaths.some((p) => p.includes('/assets/track-vgs-3.'))).toBe(false);
    for (const viewport of [
      { width: 1280, height: 850 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);

      for (const [slug, headingRe, setCount] of [
        ['10-trinn', /10\. trinn/, 6],
        ['fsp6219', /FSP6219/, 6],
        ['fsp6222', /FSP6222/, 6],
        ['psp5830', /PSP5830/, 5],
      ]) {
        await page.goto(`${baseUrl}/${slug}`);
        await expect(page.getByRole('heading', { level: 1 })).toContainText(headingRe);
        await expect(page.locator('.seo-set-card')).toHaveCount(setCount);
        if (slug !== '10-trinn') {
          await expect(page.locator('.proof-preview-grid .compass-card')).toHaveCount(2);
          await expect(page.locator('.seo-set-card.is-clickable .seo-set-cta')).toBeVisible();
        }
        await page.locator('.seo-faq-item > summary').first().click();
        await expect(page.locator('.seo-faq-item > p').first()).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      }

      // Dedicated B2B school license page (/skole)
      await page.goto(`${baseUrl}/skole`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Skolelisens for Spanskeksamen.no');
      await expect(page.locator('main')).toContainText('4 995 kr/år (uten mva.)');
      await expect(page.locator('main')).toContainText('Ingen automatisk fornyelse');
      await expect(page.getByRole('link', { name: 'Bestill med EHF-faktura (skolekode samme dag)' })).toHaveAttribute('href', /^mailto:ole@spansk123\.no\?/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);

      // Open interactive Spanish verb conjugator (/verbboyer)
      await page.goto(`${baseUrl}/verbboyer`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Spansk verbbøyer');
      await expect(page.locator('#selectedVerbHeading')).toContainText(/ser — å være/);
      await expect(page.locator('.verb-tense-card')).toHaveCount(13);
      await expect(page.locator('.ref-verbs-table tbody tr')).toHaveCount(15);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);

      // Search by conjugated irregular form "fui" -> matches ir and ser
      await page.locator('#verbSearchInput').fill('fui');
      await expect(page.locator('#verbIndexGrid .verb-index-btn')).toHaveCount(2);

      // Search by "hice" -> auto-selects hacer — å gjøre
      await page.locator('#verbSearchInput').fill('hice');
      await expect(page.locator('#selectedVerbHeading')).toContainText(/hacer — å gjøre/);
      await expect(page.locator('#verbDetailRoot')).toContainText('hice');

      // Level filters trim visible tenses cleanly (Ungdomsskole = 3, VGS I-II = 7)
      await page.locator('[data-verb-level="ungdomsskole"]').click();
      await expect(page.locator('.verb-tense-card')).toHaveCount(3);
      await page.locator('[data-verb-level="vgs"]').click();
      await expect(page.locator('.verb-tense-card')).toHaveCount(7);

      // Direct deep link ?verb=levantarse&niva=ungdomsskole renders reflexive forms cleanly
      await page.goto(`${baseUrl}/verbboyer?verb=levantarse&niva=ungdomsskole`);
      await expect(page.locator('#selectedVerbHeading')).toContainText('levantarse');
      await expect(page.locator('.verb-tense-card')).toHaveCount(3);
      await expect(page.locator('#verbDetailRoot')).toContainText('me levanto');
      await expect(page.locator('#verbDetailRoot')).toContainText('me he levantado');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    }

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  } finally {
    await srv.close();
    await rm(tempDist, { recursive: true, force: true });
  }
});
