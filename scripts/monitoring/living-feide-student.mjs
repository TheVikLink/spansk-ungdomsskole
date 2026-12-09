#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import {
  SYNTHETIC_MONITOR_USER_AGENT,
  assertNoHorizontalOverflow,
  attachMonitoringGuards,
  redactSecrets,
  sanitizeUrl,
  safeReadJson,
  safeWriteJson,
} from './monitoring-utils.mjs';
import { buildStorageStateForOrigin } from './living-local-cohort-helpers.mjs';
import {
  buildFeideCanaryJournal,
  parseLivingFeideArgs,
  resolveFeideCredentials,
  selectNextBankQuestion,
  verifyStudentExportPayload,
} from './living-feide-helpers.mjs';

async function captureScreenshot(page, screenshotCtx, name, screenshots) {
  if (!screenshotCtx.enabled) return;
  try {
    fs.mkdirSync(screenshotCtx.dir, { recursive: true });
    const filename = `feide-${name}.png`;
    await page.screenshot({ path: path.join(screenshotCtx.dir, filename), fullPage: true });
    screenshots.push(path.posix.join('screenshots', screenshotCtx.dateIso, filename));
  } catch {
    // Do not fail a healthy run on screenshot capture issues.
  }
}

async function performFeideLogin(page, options, creds) {
  await page.goto(`${options.target}/school`, { waitUntil: 'domcontentloaded' });

  if (options.mode === 'local-oidc') {
    const loginLink = page.getByRole('link', { name: 'Åpne lokal testinnlogging' });
    await loginLink.waitFor({ state: 'visible', timeout: 15_000 });
    await loginLink.click();
    const accountBtn = page.getByRole('button', { name: options.localAccount, exact: true });
    await accountBtn.waitFor({ state: 'visible', timeout: 15_000 });
    await accountBtn.click();
    await page.waitForURL(
      (url) => url.origin === options.target && !url.pathname.startsWith('/auth/'),
      { timeout: 25_000 },
    );
    return;
  }

  const feideLink = page.getByRole('link', { name: /Logg inn med Feide/i }).first();
  await feideLink.waitFor({ state: 'visible', timeout: 15_000 });
  await feideLink.click();

  const orgSearchInput = page.locator('#org_selector_filter, input[name="select_org"]').first();
  const orgDirectChoice = page
    .locator('a.section-list, li.list-group-item, li.orglist_item.match, .orglist_item')
    .filter({ hasText: creds.orgName })
    .first();
  const passwordField = page.locator('input[type="password"]').first();
  const usernameByLabel = page.getByLabel(/brukernavn/i).first();

  await Promise.race([
    orgDirectChoice.waitFor({ state: 'visible', timeout: 25_000 }),
    orgSearchInput.waitFor({ state: 'visible', timeout: 25_000 }),
    passwordField.waitFor({ state: 'visible', timeout: 25_000 }),
    usernameByLabel.waitFor({ state: 'visible', timeout: 25_000 }),
  ]);

  if (!(await passwordField.isVisible().catch(() => false))) {
    if (await orgDirectChoice.isVisible().catch(() => false)) {
      await orgDirectChoice.click();
    } else if (await orgSearchInput.isVisible().catch(() => false)) {
      await orgSearchInput.click();
      await orgSearchInput.pressSequentially(creds.orgName, { delay: 25 });
      await orgDirectChoice.waitFor({ state: 'visible', timeout: 10_000 });
      await orgDirectChoice.click();
    }
    await page.waitForTimeout(300);
    const selectOrgBtn = page.locator('#selectorg_button').first();
    if (await selectOrgBtn.isVisible().catch(() => false)) {
      await selectOrgBtn.click();
    } else if (await page.getByRole('button', { name: /^fortsett$/i }).first().isVisible().catch(() => false)) {
      await page.getByRole('button', { name: /^fortsett$/i }).first().click();
    }
  }

  await passwordField.waitFor({ state: 'visible', timeout: 25_000 });
  const usernameField = (await page.locator('#username, input[name="feidename"]').first().isVisible().catch(() => false))
    ? page.locator('#username, input[name="feidename"]').first()
    : ((await usernameByLabel.isVisible().catch(() => false))
      ? usernameByLabel
      : page.locator('input[name="username"], input[type="text"]').first());
  await usernameField.fill(creds.username);
  await passwordField.fill(creds.password);
  const exactLoginBtn = page.getByRole('button', { name: 'Logg inn', exact: true }).first();
  if (await exactLoginBtn.isVisible().catch(() => false)) {
    await exactLoginBtn.click();
  } else {
    await page.getByRole('button', { name: /^logg inn$/i }).first().click();
  }

  const consentBtn = page.getByRole('button', { name: /godta og fortsett/i }).first();
  const backToApp = page.waitForURL(
    (url) => url.origin === options.target && !url.pathname.startsWith('/auth/'),
    { timeout: 35_000 },
  );
  const consentVisible = await consentBtn
    .waitFor({ state: 'visible', timeout: 6_000 })
    .then(() => true)
    .catch(() => false);
  if (consentVisible) {
    await consentBtn.click();
  }
  await backToApp;
}

async function handleSchoolSelectionIfShown(page, preferredSchoolName) {
  await page.waitForLoadState('networkidle').catch(() => undefined);
  const selectHeading = page.getByRole('heading', { name: /Velg skole/i }).first();
  const appeared = await selectHeading
    .waitFor({ state: 'visible', timeout: 4_000 })
    .then(() => true)
    .catch(() => false);
  if (!appeared) return;

  if (preferredSchoolName) {
    const preferredBtn = page
      .locator('main button')
      .filter({ hasText: preferredSchoolName })
      .first();
    if (await preferredBtn.isVisible().catch(() => false)) {
      await preferredBtn.click();
      await selectHeading.waitFor({ state: 'hidden', timeout: 15_000 }).catch(() => undefined);
      await page.waitForLoadState('networkidle').catch(() => undefined);
      return;
    }
  }
  const firstSchoolBtn = page.locator('main button').first();
  await firstSchoolBtn.waitFor({ state: 'visible', timeout: 10_000 });
  await firstSchoolBtn.click();
  await selectHeading.waitFor({ state: 'hidden', timeout: 15_000 }).catch(() => undefined);
  await page.waitForLoadState('networkidle').catch(() => undefined);
}

async function openAssignmentFromList(page, assignmentTitle) {
  const row = page.locator('li').filter({ hasText: assignmentTitle }).first();
  await row.waitFor({ state: 'visible', timeout: 12_000 });
  await row.locator('button').first().click();
  await page.locator('.homework-card, main h1').first().waitFor({ state: 'visible', timeout: 12_000 });
}

async function returnToMineLekser(page, targetOrigin) {
  const backBtn = page
    .getByRole('button', { name: /Tilbake til Mine lekser|← Mine lekser/i })
    .first();
  if (await backBtn.isVisible().catch(() => false)) {
    await backBtn.click();
  } else {
    await page.goto(`${targetOrigin}/school?view=assignments`, { waitUntil: 'domcontentloaded' });
  }
  await page.getByRole('heading', { name: 'Mine lekser', exact: true }).waitFor({
    state: 'visible',
    timeout: 12_000,
  });
}

async function main() {
  const options = parseLivingFeideArgs(process.argv.slice(2));
  const creds = resolveFeideCredentials(process.env);
  const now = new Date();
  const dateIso = now.toISOString().slice(0, 10);

  if (options.dryCheckConfig) {
    console.log(
      JSON.stringify(
        {
          target: options.target,
          mode: options.mode,
          maxAnswers: options.maxAnswers,
          stateDir: options.stateDir,
          outDir: options.outDir,
          credentialsConfigured: options.mode === 'local-oidc' ? true : creds.configured,
          credentialSource: options.mode === 'local-oidc' ? 'local-oidc' : creds.source,
          orgName: creds.orgName,
        },
        null,
        2,
      ),
    );
    if (options.mode === 'feide' && !creds.configured) process.exitCode = 1;
    return;
  }

  if (options.mode === 'feide' && !creds.configured) {
    console.error(
      'Levende Feide-elev krever FEIDE_CANARY_USERNAME og FEIDE_CANARY_PASSWORD (eller FEIDE_TEST_*).',
    );
    process.exitCode = 1;
    return;
  }

  const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET || '';
  const secrets = [creds.username, creds.password, bypassSecret].filter(Boolean);
  const rawTextCanary = `CANARY_FEIDE_RATEXT_${dateIso.replaceAll('-', '')}`;

  fs.mkdirSync(options.outDir, { recursive: true });
  fs.mkdirSync(options.stateDir, { recursive: true });

  const localStatePath = path.join(options.stateDir, 'feide-local-storage.json');
  const savedLocalState = safeReadJson(localStatePath, null);
  const screenshotCtx = {
    enabled: options.captureScreenshots,
    dateIso,
    dir: path.join(options.outDir, 'screenshots', dateIso),
  };
  const screenshots = [];

  const startedAt = now.toISOString();
  let phaseReached = 'preflight';
  let healthzOk = false;
  let unauthSession401 = false;
  let loginVerified = false;
  let practiceCoexistenceVerified = false;
  let assignmentsVisible = 0;
  let listeningAudioVerified = false;
  let answersSubmitted = 0;
  let remainingBankAttempts = null;
  let lowCapacityWarning = false;
  let exportVerified = false;
  let exportEventCount = 0;
  let rawTextLeakFree = false;
  let logoutVerified = false;
  let postLogout401 = false;
  let errorMessage = null;
  let browser;

  try {
    browser = await chromium.launch({ headless: true });
    const storageState = buildStorageStateForOrigin(options.target, savedLocalState);
    const context = await browser.newContext({
      userAgent: SYNTHETIC_MONITOR_USER_AGENT,
      viewport: { width: 390, height: 844 },
      serviceWorkers: 'block',
      extraHTTPHeaders: { DNT: '1', 'Sec-GPC': '1' },
      ...(storageState ? { storageState } : {}),
    });

    if (bypassSecret) {
      await context.route('**/*', async (route) => {
        const request = route.request();
        let reqOrigin = '';
        try {
          reqOrigin = new URL(request.url()).origin;
        } catch {
          reqOrigin = '';
        }
        if (reqOrigin === options.target) {
          await route.continue({
            headers: {
              ...request.headers(),
              'x-vercel-protection-bypass': bypassSecret,
              'x-vercel-set-bypass-cookie': 'true',
            },
          });
        } else {
          await route.continue();
        }
      });
    }

    const page = await context.newPage();
    page.setDefaultTimeout(25_000);
    const guards = await attachMonitoringGuards(page, {
      targetOrigin: options.target,
      secrets,
      allowUnauthSession401: true,
      ignoreThirdPartyPageErrors: true,
      checkAnalyticsHygiene: true,
      checkTypography: true,
    });

    // 1. Preflight: /healthz and unauthenticated /api/session -> 401
    const healthResp = await page.request.get(`${options.target}/healthz`);
    if (healthResp.status() !== 200) {
      throw new Error(`/healthz svarte HTTP ${healthResp.status()}`);
    }
    const healthBody = await healthResp.json();
    if (healthBody?.status !== 'ok' || healthBody?.securityJournal !== 'ok') {
      throw new Error(`/healthz rapporterte ufrisk tilstand: ${JSON.stringify(healthBody)}`);
    }
    healthzOk = true;

    const unauthResp = await page.request.get(`${options.target}/api/session`);
    if (unauthResp.status() !== 401) {
      throw new Error(`Uinnlogget /api/session svarte HTTP ${unauthResp.status()}, forventet 401`);
    }
    unauthSession401 = true;

    // 2. Real Feide login (or local OIDC in verification mode)
    phaseReached = 'login';
    await performFeideLogin(page, options, creds);
    await handleSchoolSelectionIfShown(page, creds.schoolName);

    const sessionCheck = await page.evaluate(async () => {
      const resp = await fetch('/api/session', { credentials: 'same-origin', cache: 'no-store' });
      return { status: resp.status, body: resp.ok ? await resp.json() : null };
    });
    if (sessionCheck.status !== 200 || sessionCheck.body?.role !== 'student') {
      throw new Error(
        `Innlogging ga ikke aktiv elevøkt (status=${sessionCheck.status}, role=${sessionCheck.body?.role}, url=${sanitizeUrl(page.url())})`,
      );
    }
    loginVerified = true;

    // 3. Verify local app coexistence on /?school=start (works for both Move-4 redirect and older /school deploy)
    phaseReached = 'practice-coexistence';
    const landedOnPractice = page.url().includes('/?school=start');
    if (!landedOnPractice) {
      await page.goto(`${options.target}/?school=start`, { waitUntil: 'domcontentloaded' });
    }
    await Promise.race([
      page.locator('#mainApp').waitFor({ state: 'visible', timeout: 12_000 }),
      page.locator('#welcomeScreen').waitFor({ state: 'visible', timeout: 12_000 }),
    ]);
    if (await page.locator('#welcomeScreen').isVisible().catch(() => false)) {
      await page.locator('#studentNameInput').fill('QA Feide Elev');
      await page.locator('.login-btn-primary').click();
      await page.locator('#mainApp').waitFor({ state: 'visible', timeout: 12_000 });
    }
    await assertNoHorizontalOverflow(page, 'feide:school-start');
    await captureScreenshot(page, screenshotCtx, 'school-start', screenshots);

    const localEntries = await page.evaluate(() => {
      const list = [];
      for (let i = 0; i < localStorage.length; i++) {
        const name = localStorage.key(i);
        if (name !== null) list.push({ name, value: localStorage.getItem(name) || '' });
      }
      return list;
    });
    if (localEntries.length > 0) {
      safeWriteJson(localStatePath, {
        updatedAt: new Date().toISOString(),
        entries: localEntries,
      });
    }
    practiceCoexistenceVerified = true;

    // 4. Open Mine lekser (/school?view=assignments) and inspect homework bank
    phaseReached = 'mine-lekser';
    const mineLekserLink = page.getByRole('link', { name: 'Mine lekser' }).first();
    if (await mineLekserLink.isVisible().catch(() => false)) {
      await mineLekserLink.click();
    } else {
      await page.goto(`${options.target}/school?view=assignments`, { waitUntil: 'domcontentloaded' });
    }
    await page.getByRole('heading', { name: 'Mine lekser', exact: true }).waitFor({ state: 'visible', timeout: 12_000 });
    await assertNoHorizontalOverflow(page, 'feide:mine-lekser');

    const assignmentList = await page.evaluate(async () => {
      const resp = await fetch('/api/assignments', { credentials: 'same-origin', cache: 'no-store' });
      if (!resp.ok) throw new Error(`/api/assignments svarte HTTP ${resp.status}`);
      const json = await resp.json();
      return json.assignments || [];
    });
    assignmentsVisible = assignmentList.length;

    const assignmentDetails = [];
    for (const item of assignmentList) {
      const detail = await page.evaluate(async (id) => {
        const resp = await fetch(`/api/assignments/${id}`, { credentials: 'same-origin', cache: 'no-store' });
        if (!resp.ok) throw new Error(`/api/assignments/${id} svarte HTTP ${resp.status}`);
        return resp.json();
      }, item.id);
      assignmentDetails.push(detail);
    }

    const bankPlan = selectNextBankQuestion(assignmentDetails);
    remainingBankAttempts = bankPlan.remainingBankAttempts;
    lowCapacityWarning = bankPlan.lowCapacityWarning;

    // 4a. Verify listening assignment pre-recorded audio (0 TTS) if present
    if (bankPlan.listeningAssignmentId) {
      const listeningMeta = assignmentList.find((a) => a.id === bankPlan.listeningAssignmentId);
      if (listeningMeta) {
        await openAssignmentFromList(page, listeningMeta.title);
        const audioEl = page.locator('audio').first();
        await audioEl.waitFor({ state: 'visible', timeout: 10_000 });
        const audioSrc = await audioEl.getAttribute('src');
        if (!audioSrc) throw new Error('Lyttelekse mangler lyd-URL i <audio>');
        const audioResp = await page.request.get(new URL(audioSrc, `${options.target}/`).toString());
        if (audioResp.status() !== 200) {
          throw new Error(`Lyttelekse-lydfil ${audioSrc} svarte HTTP ${audioResp.status()}`);
        }
        listeningAudioVerified = true;
        await returnToMineLekser(page, options.target);
      }
    }

    // 4b. Submit up to maxAnswers on the safest eligible question without hitting 20-attempt cap
    if (options.maxAnswers > 0 && bankPlan.selected) {
      phaseReached = 'submit-answer';
      const targetItem = bankPlan.selected;
      await openAssignmentFromList(page, targetItem.assignmentTitle);

      // Handle both completed-screen retry ("Øv igjen på feil svar") and inline receipt retry ("Prøv et nytt svar")
      const retryIncorrectBtn = page.getByRole('button', { name: 'Øv igjen på feil svar', exact: true });
      if (await retryIncorrectBtn.isVisible().catch(() => false)) {
        await retryIncorrectBtn.click();
      }
      const tryNewAnswerBtn = page.getByRole('button', { name: 'Prøv et nytt svar', exact: true });
      if (await tryNewAnswerBtn.isVisible().catch(() => false)) {
        await tryNewAnswerBtn.click();
      }

      const writeSelfBtn = page.getByRole('button', { name: 'Skriv svaret selv', exact: true });
      if (targetItem.area !== 'listening' && (await writeSelfBtn.isVisible().catch(() => false))) {
        await writeSelfBtn.click();
        const input = page.getByLabel('Skriv svaret på spansk', { exact: true });
        await input.waitFor({ state: 'visible', timeout: 8_000 });
        // Include an accent click and raw-text canary so we verify in-memory evaluation + 0 raw-text persistence
        await input.fill(rawTextCanary);
        const accentI = page.locator('.accent-row').getByRole('button', { name: 'í', exact: true });
        if (await accentI.isVisible().catch(() => false)) {
          await accentI.click();
        }
        await page.getByRole('button', { name: 'Sjekk svaret', exact: true }).click();
        await page.getByRole('status').filter({ hasText: /Svar lagret\./u }).waitFor({
          state: 'visible',
          timeout: 12_000,
        });
        answersSubmitted += 1;
      } else {
        const firstRadio = page.locator('.answer-list input[type="radio"]').first();
        if (await firstRadio.isVisible().catch(() => false)) {
          await firstRadio.check();
          await page.getByRole('button', { name: 'Sjekk svaret', exact: true }).click();
          await page.getByRole('status').filter({ hasText: /Svar lagret\./u }).waitFor({
            state: 'visible',
            timeout: 12_000,
          });
          answersSubmitted += 1;
        }
      }
      await captureScreenshot(page, screenshotCtx, 'homework-receipt', screenshots);
      await returnToMineLekser(page, options.target);
    } else if (assignmentList.length > 0) {
      // Even if all assignments are 100% completed, verify historical completed assignment loads cleanly
      phaseReached = 'read-historical-assignment';
      await openAssignmentFromList(page, assignmentList[0].title);
      await returnToMineLekser(page, options.target);
    }

    await captureScreenshot(page, screenshotCtx, 'mine-lekser', screenshots);

    // 5. Student data export via real UI + strict zero-raw-text check
    phaseReached = 'student-export';
    const downloadPromise = page.waitForEvent('download', { timeout: 12_000 });
    await page.getByRole('button', { name: 'Last ned egne øvingsdata', exact: true }).click();
    const download = await downloadPromise;
    const dlFailure = await download.failure();
    if (dlFailure) throw new Error(`Nedlasting av egne øvingsdata feilet: ${dlFailure}`);
    const dlPath = await download.path();
    const exportJson = JSON.parse(await readFile(dlPath, 'utf8'));
    const exportSummary = verifyStudentExportPayload(exportJson, rawTextCanary);
    exportVerified = true;
    exportEventCount = exportSummary.eventCount;
    rawTextLeakFree = true;

    // 6. Clean two-step logout (local CSRF logout + explicit Feide logout) + verify 401
    phaseReached = 'logout';
    await page.getByRole('button', { name: 'Logg ut', exact: true }).click();
    await page.getByRole('heading', { name: 'Den lokale økten er avsluttet.' }).waitFor({
      state: 'visible',
      timeout: 15_000,
    });

    const feideLogoutLink = page.getByRole('link', { name: 'Logg ut av Feide', exact: true });
    if (await feideLogoutLink.isVisible().catch(() => false)) {
      await feideLogoutLink.click();
      if (options.mode === 'local-oidc') {
        const confirmBtn = page.getByRole('button', { name: 'Yes, sign me out' });
        await confirmBtn.waitFor({ state: 'visible', timeout: 10_000 });
        await confirmBtn.click();
        await page.getByRole('heading', { name: 'Den lokale økten er avsluttet.' }).waitFor({
          state: 'visible',
          timeout: 15_000,
        });
      } else {
        await page
          .waitForURL((url) => url.origin === options.target, { timeout: 20_000 })
          .catch(() => undefined);
      }
    }
    logoutVerified = true;

    const afterLogoutResp = await page.request.get(`${options.target}/api/session`);
    if (afterLogoutResp.status() !== 401) {
      throw new Error(`/api/session svarte HTTP ${afterLogoutResp.status()} etter utlogging, forventet 401`);
    }
    postLogout401 = true;

    await guards.assertClean('living-feide-student');
    phaseReached = 'completed';
    await context.close();
  } catch (err) {
    errorMessage = redactSecrets(err instanceof Error ? err.message : String(err), secrets);
  } finally {
    if (browser) await browser.close();
  }

  const journal = buildFeideCanaryJournal({
    dateIso,
    target: options.target,
    mode: options.mode,
    startedAt,
    ok: !errorMessage,
    phaseReached,
    healthzOk,
    unauthSession401,
    loginVerified,
    practiceCoexistenceVerified,
    assignmentsVisible,
    listeningAudioVerified,
    answersSubmitted,
    remainingBankAttempts,
    lowCapacityWarning,
    exportVerified,
    exportEventCount,
    rawTextLeakFree,
    logoutVerified,
    postLogout401,
    screenshots,
    error: errorMessage,
    secrets,
  });

  safeWriteJson(path.join(options.outDir, `living-feide-${dateIso}.json`), journal);
  safeWriteJson(path.join(options.outDir, 'living-feide-latest.json'), journal);

  console.log(
    JSON.stringify({
      ok: journal.ok,
      phaseReached: journal.phaseReached,
      assignmentsVisible: journal.assignmentsVisible,
      answersSubmitted: journal.answersSubmitted,
      remainingBankAttempts: journal.remainingBankAttempts,
      lowCapacityWarning: journal.lowCapacityWarning,
      exportEventCount: journal.exportEventCount,
    }),
  );

  if (!journal.ok) {
    console.error(`Levende Feide-elev feilet i fase "${phaseReached}": ${errorMessage}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
