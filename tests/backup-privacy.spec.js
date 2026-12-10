import { test, expect } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const appUrl = pathToFileURL(path.resolve('index.html')).toString();

test.describe('privacy wording and local backup reminder', () => {
  test('starts without forcing a student name and keeps local-only privacy wording on the welcome screen', async ({ page }) => {
    await page.goto(appUrl);

    await expect(page.locator('#studentNameInput')).toHaveCount(0);
    await expect(page.locator('#welcomeForm')).toContainText('lagres lokalt på enheten');
    await expect(page.locator('#welcomeForm')).toContainText('sendes aldri til oss');
    await expect(page.locator('#welcomeCloudOpenBtn')).toContainText('Hent fremgang fra Drive eller OneDrive');

    // One-tap start works without forcing the student to invent a code first
    await page.locator('.login-btn-primary').click();
    await expect(page.locator('#mainApp')).toBeVisible();
    await expect(page.locator('#userName')).toBeHidden();
  });

  test('shows backup status and updates when a recent export is recorded', async ({ page }) => {
    await page.goto(appUrl);

    await page.evaluate(() => {
      localStorage.clear();
      localStorage.setItem('spansk123_practiceHistory', JSON.stringify([
        { date: new Date().toISOString().slice(0, 10), words: 6, correct: 5, sessions: 1 }
      ]));
      studentName = 'Elevkode 7';
      showMainApp();
      showPage('homework');
    });

    await expect(page.locator('[data-cloud-backup-card] [data-cloud-backup-status]')).toContainText('Ingen sikkerhetskopi');

    await page.evaluate(() => {
      markProgressExported();
      renderBrainmap();
    });

    await expect(page.locator('[data-cloud-backup-card] [data-cloud-backup-status]')).toContainText('Sikkerhetskopi tatt i dag');
  });

  test('keeps incomplete homework instructions readable', async ({ page }) => {
    await page.goto(appUrl);

    const styles = await page.evaluate(() => {
      localStorage.clear();
      studentName = 'Elevkode 7';
      practiceHistory = [];
      showMainApp();
      showPage('homework');

      const section = document.getElementById('minFremgangWeek');
      const button = section.querySelector('button[onclick="submitHomework()"]');
      const hint = section.querySelector('.login-hint');
      const summary = section.querySelector('p');
      const buttonStyles = getComputedStyle(button);
      const hintStyles = getComputedStyle(hint);
      const summaryStyles = getComputedStyle(summary);

      return {
        disabled: button.disabled,
        buttonOpacity: buttonStyles.opacity,
        buttonColor: buttonStyles.color,
        buttonBackground: buttonStyles.backgroundColor,
        hintColor: hintStyles.color,
        summaryColor: summaryStyles.color,
        hintText: hint.textContent
      };
    });

    expect(styles.disabled).toBe(false);
    expect(styles.buttonOpacity).toBe('1');
    expect(styles.buttonColor).not.toBe(styles.buttonBackground);
    expect(styles.hintText).toContain('Ingen elevdata sendes');
    expect(styles.hintColor).not.toBe('rgb(255, 255, 255)');
    expect(styles.summaryColor).not.toBe('rgb(255, 255, 255)');
  });

  test('homework delivery is always local-only in the pilot build', async ({ page }) => {
    await page.goto(appUrl);

    const result = await page.evaluate(() => {
      localStorage.clear();
      studentName = '9A-14';
      showMainApp();

      const days = getWeekDays().filter(day => !day.isClassDay).slice(0, 2);
      practiceHistory = days.map((day, index) => ({
        date: day.dateStr,
        words: 10 + index,
        correct: 8 + index,
        sessions: 1
      }));
      savePracticeHistory();
      showPage('homework');

      const openedUrls = [];
      const originalOpen = window.open;
      window.open = url => openedUrls.push(url);
      const submitResult = submitHomework();
      window.open = originalOpen;

      return {
        submitResult,
        openedUrls,
        hint: document.querySelector('#minFremgangWeek .login-hint').textContent,
        externalSubmissionHelper: typeof isHomeworkExternalSubmissionConfigured
      };
    });

    expect(result.submitResult).toMatchObject({ submittedExternally: false });
    expect(result.openedUrls).toEqual([]);
    expect(result.hint).toContain('Ingen elevdata sendes');
    expect(result.externalSubmissionHelper).toBe('undefined');
  });

  test('keeps student identifiers out of exported backup filenames', async ({ page }) => {
    await page.goto(appUrl);

    const filenames = await page.evaluate(() => [
      buildProgressExportFilename('Maria Nordmann', new Date('2026-05-17T12:00:00Z')),
      buildProgressExportFilename('9A-14', new Date('2026-05-17T12:00:00Z'))
    ]);

    expect(filenames).toEqual([
      'spansk-fremgang-2026-05-17.json',
      'spansk-fremgang-2026-05-17.json'
    ]);
    expect(filenames.join(' ')).not.toContain('Maria');
    expect(filenames.join(' ')).not.toContain('9A-14');
  });

  test('delete-all-data clears preserved recovery payloads too', async ({ page }) => {
    await page.goto(appUrl);

    const remainingKeys = await page.evaluate(() => {
      localStorage.clear();
      localStorage.setItem('spansk123_studentName', 'Elev 8');
      localStorage.setItem('spansk123Data_v4', '[]');
      localStorage.setItem('spansk123Grammar_v1', '{}');
      localStorage.setItem('spansk123_practiceHistory', '[]');
      localStorage.setItem('spansk123_lastExportDate', '2026-05-17');
      localStorage.setItem('spansk123_learningProgress_v1', '{}');
      localStorage.setItem('spansk123_diagnosis_v1', '{}');
      localStorage.setItem('spansk123_quizStats_v1', '{}');
      localStorage.setItem('spansk123_learningProgress_unsupported_2026-05-17', '{}');
      localStorage.setItem('spansk123_quizStats_unsupported_2026-05-17', '{}');
      localStorage.setItem('spansk123_corrupt_spansk123Data_v4_2026-05-17T12-00-00-000Z', '{ skadet }');
      localStorage.setItem('spansk123_oldImportDone', 'true');
      localStorage.setItem('spansk123_dailyAskedIds', JSON.stringify({ date: '2026-09-10', ids: ['q1'] }));
      localStorage.setItem('spanskSRData', JSON.stringify([{ es: 'hola', no: 'hei', reviews: 1 }]));
      localStorage.setItem('unrelated_key', 'behold meg');

      clearAllLocalAppData();

      return Object.keys(localStorage).sort();
    });

    expect(remainingKeys).toEqual(['unrelated_key']);
  });
});
