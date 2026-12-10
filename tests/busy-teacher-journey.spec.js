import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { startLocalDevServer } from '../scripts/local-dev-server.mjs';
import { createSchoolLicenseCode } from '../src/domain/school-license.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const TEST_SECRET = 'playwright-busy-teacher-secret-32-chars';

test.use({ serviceWorkers: 'block' });

async function startBusyTeacherServer() {
  const srv = await startLocalDevServer({
    rootDir: projectRoot,
    getSecret: () => TEST_SECRET,
    cookieSecure: false,
    enforcePaywall: true,
  });
  return { url: srv.origin, close: srv.close };
}

function countPdfPages(buffer) {
  const matches = buffer.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g);
  return matches ? matches.length : 0;
}

for (const viewport of [
  { width: 1280, height: 800 },
  { width: 390, height: 844 },
]) {
  test(`Travle spansklærers 10-minutters flyt fra /laerer/ til /undervisning/, Tavlemodus, prøvekode, elev.html og utskriftsark ved ${viewport.width}px`, async ({ browser, page }) => {
    const server = await startBusyTeacherServer();
    const pageErrors = [];
    const consoleErrors = [];
    page.on('pageerror', (err) => pageErrors.push(`teacher pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`teacher console.error: ${msg.text()}`);
    });

    try {
      await page.setViewportSize(viewport);

      // 1. Start på /laerer/ -> 1-klikks elevforhåndsvisning (/?demo=laerer) -> /undervisning/
      await page.goto(`${server.url}/laerer/`);
      await expect(page.getByRole('heading', { name: /Spanskøving elevene faktisk husker/ })).toBeVisible();
      await page.getByRole('link', { name: 'Test elevappen (1 klikk)' }).click();
      await expect(page).toHaveURL(/\/\?demo=laerer|\/index\.html\?demo=laerer/);
      await expect(page.locator('#mainApp')).toBeVisible();
      await expect(page.locator('#teacherDemoBanner')).toBeVisible();
      await page.locator('#teacherDemoBanner').getByRole('link', { name: '46 undervisningstimer' }).click();
      await expect(page).toHaveURL(/\/undervisning\/index\.html$/);
      await expect(page.locator('#licensePanel')).toBeVisible();

      // 2. Åpne gratis prøvetime (jul-spania-chile), sjekk tydelig lærerside og kjør hele 45-minutteren i Tavlemodus
      await page.getByRole('link', { name: /Planlegg julekvelden/ }).click();
      await expect(page).toHaveURL(/\/undervisning\/jul-spania-chile\/index\.html$/);
      await expect(page.locator('.role-header-teacher')).toBeVisible();
      await expect(page.locator('.role-badge-teacher')).toHaveText('Lærerside');
      await expect(page.locator('.role-header-student')).toHaveCount(0);

      // Vis/skjul norsk betydning på lærersiden (uten at det lekker til elevsiden)
      const toggleNbBtn = page.locator('[data-toggle-teacher-nb]');
      await expect(toggleNbBtn).toHaveAttribute('aria-pressed', 'false');
      await toggleNbBtn.click();
      await expect(toggleNbBtn).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#steg-1 .vocab-nb-hint').first()).toContainText('jul');
      await toggleNbBtn.click();
      await expect(page.locator('#steg-1 .vocab-nb-hint')).toHaveCount(0);

      // Tavlemodus: kjør gjennom alle 5 steg
      await page.getByRole('button', { name: 'Tavlemodus' }).click();
      const board = page.locator('#boardModeOverlay');
      await expect(board).toBeVisible();

      // Steg 1: klikkbare glosekort + vis alle oversettelser + gloseøktlenke
      await expect(board.locator('.board-stage-heading')).toContainText('1. Gloser');
      const firstCard = board.locator('.board-vocab-card').first();
      await expect(firstCard).toHaveAttribute('aria-pressed', 'false');
      await expect(firstCard.locator('.board-vocab-nb')).toBeHidden();
      await firstCard.click();
      await expect(firstCard).toHaveAttribute('aria-pressed', 'true');
      await expect(firstCard.locator('.board-vocab-nb')).toBeVisible();
      await board.getByRole('button', { name: 'Vis alle oversettelser' }).click();
      await expect(board.getByRole('button', { name: 'Skjul alle oversettelser' })).toBeVisible();
      await expect(board.getByRole('link', { name: 'Åpne glosene (ny fane)' })).toBeVisible();

      // Steg 2: skriving + opt-in eksempelsvar
      await board.getByRole('button', { name: 'Neste del →' }).click();
      await expect(board.locator('.board-stage-heading')).toContainText('2. Skriv');
      await expect(board.locator('.board-examples-box')).toBeHidden();
      await board.getByRole('button', { name: 'Vis eksempelsvar' }).click();
      await expect(board.locator('.board-examples-box')).toBeVisible();

      // Steg 3: lytting med 1x, 0,75x, 0,5x, tidslinje og spoilerfri svarvisning
      await board.getByRole('button', { name: 'Neste del →' }).click();
      await expect(board.locator('.board-stage-heading')).toContainText('3. Lytt');
      await expect(board.locator('.board-audio-range')).toBeVisible();
      await expect(board.locator('.board-audio-time')).toBeVisible();
      await expect(board).not.toContainText('For læreren: manus, fasit og forberedelse');
      await expect(board).not.toContainText('Fasit til lytteøvelsen');

      await board.locator('button[data-rate="0.75"]').click();
      expect(await page.locator('audio').evaluate((el) => el.playbackRate)).toBe(0.75);
      await board.locator('button[data-rate="0.5"]').click();
      expect(await page.locator('audio').evaluate((el) => el.playbackRate)).toBe(0.5);
      await board.locator('button[data-rate="1"]').click();
      expect(await page.locator('audio').evaluate((el) => el.playbackRate)).toBe(1);

      const boardAnswerBtn = board.getByRole('button', { name: 'Vis svar etter gjennomgang' });
      await expect(boardAnswerBtn).toHaveAttribute('aria-expanded', 'false');
      await expect(board.locator('.board-examples-box')).toHaveCount(0);
      await boardAnswerBtn.click();
      const hideAnswerBtn = board.getByRole('button', { name: 'Skjul svar' });
      await expect(hideAnswerBtn).toHaveAttribute('aria-expanded', 'true');
      await expect(board.locator('.board-examples-box')).toBeVisible();
      await hideAnswerBtn.click();
      await expect(boardAnswerBtn).toHaveAttribute('aria-expanded', 'false');
      await expect(board.locator('.board-examples-box')).toHaveCount(0);

      // Steg 4: snakk i par med spanske støttefraser
      await board.getByRole('button', { name: 'Neste del →' }).click();
      await expect(board.locator('.board-stage-heading')).toContainText('4. Snakk i par');
      await expect(board.locator('.board-phrases-box')).toBeVisible();
      await expect(board.locator('.board-phrases-list li').first()).toBeVisible();

      // Steg 5: hent fram ordene igjen (elevrettet, uten "Elevene sier")
      await board.getByRole('button', { name: 'Neste del →' }).click();
      await expect(board.locator('.board-stage-heading')).toContainText('5. Hent fram');
      await expect(board.locator('.board-stage')).not.toContainText('Elevene sier');
      await expect(board.locator('.board-retrieval-chips li')).toHaveCount(10);

      await board.getByRole('button', { name: 'Avslutt tavlemodus' }).click();
      await expect(board).toBeHidden();

      // 3. Forsøk låst time -> /undervisning/?las=familie -> aktiver signert 14-dagers prøvekode -> gå rett til timen
      const trialCode = createSchoolLicenseCode({
        school: 'Solbakken ungdomsskole (prøvetilgang)',
        expiresAt: '2027-08-31',
        licenseId: 'demo-solbakken',
      }, TEST_SECRET);
      await page.goto(`${server.url}/undervisning/familie/index.html`);
      await expect(page).toHaveURL(/\/undervisning\/\?las=familie$/);
      await expect(page.locator('#lockedNotice')).toBeVisible();
      await page.locator('#licenseCodeInput').fill(trialCode);
      await page.getByRole('button', { name: 'Lås opp alle 46 timer' }).click();
      await expect(page.locator('#licensePanel')).toContainText('Aktiv skolelisens: Solbakken ungdomsskole (prøvetilgang)');
      const directOpenLink = page.locator('#licensePanel').getByRole('link', { name: /Åpne «Familie – Hvem kommer på besøk\?» nå/ });
      await expect(directOpenLink).toBeVisible();
      await directOpenLink.click();
      await expect(page).toHaveURL(/\/undervisning\/familie\/index\.html$/);
      await expect(page.locator('.role-badge-teacher')).toHaveText('Lærerside');

      // 4. Spill dialog i 1x, 0.75x, 0.5x på lærersiden og sjekk at lyd og rate vedvarer
      await expect.poll(async () => page.locator('audio').evaluate((el) => el.readyState)).toBeGreaterThanOrEqual(1);
      const duration = await page.locator('audio').evaluate((el) => el.duration);
      expect(duration).toBeGreaterThan(5);
      await page.locator('#steg-3 [data-audio-speed] button[data-rate="0.75"]').click();
      expect(await page.locator('audio').evaluate((el) => el.playbackRate)).toBe(0.75);
      await page.locator('#steg-3 [data-audio-speed] button[data-rate="0.5"]').click();
      expect(await page.locator('audio').evaluate((el) => el.playbackRate)).toBe(0.5);
      await page.locator('#steg-3 [data-audio-speed] button[data-rate="1"]').click();
      expect(await page.locator('audio').evaluate((el) => el.playbackRate)).toBe(1);

      // Lærerforhåndsvisning av elevside har tydelig banner + Elevside-merke
      await page.locator('.toolbar-print-menu > summary').click();
      await page.getByRole('link', { name: 'Forhåndsvis elevside' }).click();
      await expect(page).toHaveURL(/\/undervisning\/familie\/elev\.html$/);
      await expect(page.locator('.teacher-preview-banner')).toContainText('Lærerforhåndsvisning');
      await expect(page.locator('.teacher-preview-banner')).toContainText('Ikke kopier adressefeltet');
      await expect(page.locator('.role-badge-student')).toHaveText('Elevside');
      await page.getByRole('link', { name: '← Tilbake til lærersiden' }).click();
      await expect(page).toHaveURL(/\/undervisning\/familie\/index\.html$/);

      // 5. Åpne elevsiden (elev.html) på en annen enhet (isolert nettleserkontekst uten lærercookie)
      const studentLinkData = await page.evaluate(async () => {
        const res = await fetch('/api/license/student-link', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ lessonId: 'familie' }),
        });
        return { status: res.status, data: await res.json() };
      });
      expect(studentLinkData.status).toBe(200);
      expect(studentLinkData.data.url).toMatch(/^\/undervisning\/familie\/elev\.html\?elev=SP123E\./);

      const studentContext = await browser.newContext({ viewport });
      const studentPage = await studentContext.newPage();
      studentPage.on('pageerror', (err) => pageErrors.push(`student pageerror: ${err.message}`));
      studentPage.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(`student console.error: ${msg.text()}`);
      });

      try {
        await studentPage.goto(`${server.url}${studentLinkData.data.url}`);
        await expect(studentPage).toHaveURL(/\/undervisning\/familie\/elev\.html$/);
        await expect(studentPage.locator('.role-header-student')).toBeVisible();
        await expect(studentPage.locator('.role-badge-student')).toHaveText('Elevside');
        await expect(studentPage.locator('.role-badge-teacher')).toHaveCount(0);
        await expect(studentPage.locator('.teacher-preview-banner')).toHaveCount(0);
        await expect(studentPage.locator('.teacher-back-link')).toHaveCount(0);
        await expect(studentPage.locator('main')).not.toContainText('For læreren');
        await expect(studentPage.locator('main')).not.toContainText('Fasit');
        await expect(studentPage.locator('#steg-1 .vocab-nb-hint')).toHaveCount(0);
        await expect(studentPage.locator('#steg-1 [data-nb]')).toHaveCount(0);

        const studentOverflow = await studentPage.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        );
        expect(studentOverflow).toBe(false);

        await expect.poll(async () => studentPage.locator('audio').evaluate((el) => el.readyState)).toBeGreaterThanOrEqual(1);
        await studentPage.locator('[data-audio-speed] button[data-rate="0.75"]').click();
        expect(await studentPage.locator('audio').evaluate((el) => el.playbackRate)).toBe(0.75);
        await studentPage.locator('[data-audio-speed] button[data-rate="0.5"]').click();
        expect(await studentPage.locator('audio').evaluate((el) => el.playbackRate)).toBe(0.5);

        await studentPage.reload();
        await expect(studentPage.locator('.role-badge-student')).toHaveText('Elevside');

        const teacherLeakAttempt = await studentPage.request.get(`${server.url}/undervisning/familie/index.html`, {
          maxRedirects: 0,
        });
        expect(teacherLeakAttempt.status()).toBe(302);
      } finally {
        await studentContext.close();
      }

      // 6. Verifiser utskrivbare A4-ark (HTML med @media print) for elevark og A/B-partnerkort
      for (const sheetName of ['arbeidsark.html', 'partnerkort.html', 'partnerkort-a.html', 'partnerkort-b.html']) {
        const res = await page.request.get(`${server.url}/undervisning/familie/${sheetName}`);
        expect(res.status(), sheetName).toBe(200);
        const body = await res.text();
        expect(body, sheetName).toContain('<!doctype html>');
      }

      const teacherOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      );
      expect(teacherOverflow).toBe(false);

      expect(pageErrors).toEqual([]);
      expect(consoleErrors).toEqual([]);
    } finally {
      await server.close();
    }
  });
}

test('Utskriftsforhåndsvisning av elevark og A/B-partnerkort passer rent på én A4-side uten kappede linjer', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 688, height: 1017 } });
  try {
    await page.emulateMedia({ media: 'print' });

    for (const lessonId of ['familie-setninger', 'wordkeys-recognizable', 'jul-spania-chile', 'familie']) {
      // Sjekk partnerkort (A+B samlet og enkeltkort)
      for (const file of ['partnerkort.html', 'partnerkort-a.html', 'partnerkort-b.html']) {
        await page.goto(pathToFileURL(path.join(projectRoot, 'undervisning', lessonId, file)).href);
        const layout = await page.evaluate(() => ({
          docOverflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          tableOverflows: [...document.querySelectorAll('.gap-table')].map((t) => t.scrollWidth - t.parentElement.clientWidth),
          clippedCards: [...document.querySelectorAll('.info-gap-card')].map((c) => c.scrollHeight - c.clientHeight),
        }));
        expect(layout.docOverflowX, `${lessonId}/${file} docOverflowX`).toBeLessThanOrEqual(1);
        for (const diff of layout.tableOverflows) {
          expect(diff, `${lessonId}/${file} table overflow`).toBeLessThanOrEqual(1);
        }
        for (const diffH of layout.clippedCards) {
          expect(diffH, `${lessonId}/${file} clipped card`).toBeLessThanOrEqual(1);
        }
      }

      // Sjekk elevark
      await page.goto(pathToFileURL(path.join(projectRoot, 'undervisning', lessonId, 'arbeidsark.html')).href);
      const wsLayout = await page.evaluate(() => ({
        docOverflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        worksheetHeight: Math.round(document.querySelector('.worksheet').getBoundingClientRect().height),
      }));
      expect(wsLayout.docOverflowX, `${lessonId}/arbeidsark.html overflowX`).toBeLessThanOrEqual(1);
      expect(wsLayout.worksheetHeight, `${lessonId}/arbeidsark.html height`).toBeLessThanOrEqual(960);
    }
  } finally {
    await page.close();
  }
});
