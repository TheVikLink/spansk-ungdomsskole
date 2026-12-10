import { test, expect } from '@playwright/test';
import { startLocalDevServer } from '../scripts/local-dev-server.mjs';
import { openNavItem } from './helpers/nav.js';

async function startTestServer() {
  const srv = await startLocalDevServer({ enforcePaywall: false });
  return { url: srv.origin, close: srv.close };
}

for (const viewport of [
  { width: 1280, height: 800 },
  { width: 390, height: 844 },
]) {
  test(`Eksamensverkstedet, lærersiden, QR-kapittel, ?demo=laerer og trinnfilter fungerer uten CSP-feil ved ${viewport.width}px`, async ({ page }) => {
    const server = await startTestServer();
    const errors = [];
    const consoleErrors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    try {
      await page.setViewportSize(viewport);

      // 1. Eksamensverkstedet: 10. trinn
      await page.goto(`${server.url}/eksamen/`);
      await expect(page.getByRole('heading', { name: 'Eksamensverksted i spansk' })).toBeVisible();
      await expect(page.locator('#for-spansklaereren')).toBeVisible();
      await expect(page.locator('#examTeacherBridgeTitle')).toContainText('Bruker du Eksamensverkstedet med klassen?');
      await expect(page.locator('#for-spansklaereren').getByRole('link', { name: 'Send tilbakemelding til ole@spansk123.no' })).toHaveAttribute('href', /^mailto:ole@spansk123\.no\?/);
      await expect(page.locator('#for-spansklaereren')).not.toContainText('Feide');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);

      // Verify outline builder with accents, long-press, hint, phrase bank, persistence, print mirror, two-step clear, and random draw
      await expect(page.locator('#tenTrinnAccentHint')).toBeVisible();
      const firstTextarea = page.locator('textarea[data-draft-field="intro"]');
      await expect(firstTextarea).toHaveAccessibleDescription(/Hold inne.*a → á/);
      await firstTextarea.focus();
      await page.keyboard.down('a');
      await page.waitForTimeout(450);
      await page.keyboard.up('a');
      await page.keyboard.press('e');
      await page.keyboard.down('n');
      await page.waitForTimeout(450);
      await page.keyboard.up('n');
      await page.keyboard.down('Shift');
      await page.keyboard.down('?');
      await page.waitForTimeout(450);
      await page.keyboard.up('?');
      await page.keyboard.up('Shift');
      await expect(firstTextarea).toHaveValue('áeñ¿');
      const longPressMirror = await page.locator('.print-mirror[data-mirror-field="intro"]').textContent();
      expect(longPressMirror).toContain('áeñ¿');

      await page.getByRole('button', { name: 'Sett inn ñ' }).click();
      await page.locator('.phrase-chip').first().click();
      await expect(firstTextarea).not.toHaveValue('');
      const mirrorValue = await page.locator('.print-mirror[data-mirror-field="intro"]').textContent();
      expect(mirrorValue).toContain('ñ');

      await page.reload();
      await expect(page.locator('textarea[data-draft-field="intro"]')).not.toHaveValue('');
      await page.getByRole('button', { name: 'Tøm notater' }).click();
      await page.getByRole('button', { name: 'Bekreft tømming' }).click();
      await expect(page.locator('textarea[data-draft-field="intro"]')).toHaveValue('');

      await page.getByRole('button', { name: /Trekk tilfeldig eksamensoppgave/ }).click();

      // Step 1 timer alongside outline
      await page.getByRole('button', { name: 'Start timer' }).click();
      await page.getByRole('button', { name: 'Pause' }).click();

      // Switch to Step 3: Conversation strategies & Grade compass
      await page.getByRole('button', { name: '3. Strategier og Svarløft' }).click();
      await expect(page.locator('#section-samtalestrategier')).toBeVisible();
      await expect(page.locator('#section-samtalestrategier .strategy-card')).toHaveCount(4);
      await expect(page.locator('#section-samtalestrategier [data-strategy-scenario]')).toHaveCount(6);
      const firstStrategyPhraseBtn = page.locator('#section-samtalestrategier .strategy-phrase-btn').first();
      await firstStrategyPhraseBtn.click();
      await expect(page.locator('#section-samtalestrategier .strategy-insert-status')).toContainText('Lagt til i stikkordarket');
      await expect(page.locator('textarea[data-draft-field="closing"]')).toHaveValue(/Un momento, por favor\./);
      const firstScenarioOpt = page.locator('#section-samtalestrategier [data-strategy-scenario="1"] .quiz-option-btn').first();
      await firstScenarioOpt.click();
      await expect(firstScenarioOpt).toBeFocused();
      await expect(page.locator('#section-samtalestrategier [data-strategy-scenario="1"] .quiz-feedback')).toContainText('[Be om gjentakelse]');
      await page.getByRole('button', { name: 'Nullstill situasjonsøving' }).click();
      await expect(page.locator('#section-samtalestrategier [data-strategy-scenario="1"] .quiz-feedback')).toBeHidden();
      await expect(page.locator('.compass-card')).toHaveCount(3);

      // Switch to Step 2: Examiner trainer (verify local DOM update preserves focus)
      await page.getByRole('button', { name: '2. Øv med sensor' }).click();
      await page.getByRole('button', { name: 'Vis norsk hjelp' }).click();
      await expect(page.locator('.examiner-box')).toContainText('Norsk betydning:');
      await page.getByRole('button', { name: 'Vis tipssvar på spansk' }).click();
      await expect(page.locator('.examiner-box')).toContainText('Eksempelsvar:');
      const nextSensorBtn = page.getByRole('button', { name: 'Neste sensorspørsmål' });
      await nextSensorBtn.click();
      await expect(page.locator('.examiner-box')).toContainText('Sensorspørsmål 2 av');

      // 2. VGS Spansk I & II
      await page.getByRole('button', { name: 'VGS Spansk I', exact: true }).click();
      await expect(page.locator('.topic-selector-grid .topic-card-btn')).toHaveCount(6);
      await expect(page.locator('#section-sprak .exam-context-note')).toContainText('FSP6219');
      await expect(page.locator('#section-sprak .cloze-passage')).toBeVisible();
      await expect(page.locator('#section-sprak')).not.toContainText('[Ser og estar]');
      const firstVgsBtn = page.locator('#section-sprak .quiz-question').first().locator('.quiz-option-btn').first();
      await firstVgsBtn.click();
      await expect(firstVgsBtn).toBeFocused();
      await expect(page.locator('#section-sprak button[data-cloze-blank="1"]')).toHaveText(/\[1\] [✓✗] /);
      await expect(page.locator('#section-sprak .quiz-feedback').first()).toContainText('[Ser og estar]');
      await expect(page.locator('#section-kompass .compass-card')).toHaveCount(3);

      await expect(page.locator('#vgsWritingAccentHint')).toBeVisible();
      const vgsWriting = page.locator('#vgsWritingTextarea');
      await expect(vgsWriting).toHaveAccessibleDescription(/Hold inne.*a → á/);
      await expect(page.locator('label[for="vgsWritingTextarea"]')).toBeVisible();
      await vgsWriting.focus();
      await page.keyboard.down('e');
      await page.waitForTimeout(450);
      await page.keyboard.up('e');
      await page.keyboard.press('l');
      await page.keyboard.down('Shift');
      await page.keyboard.down('!');
      await page.waitForTimeout(450);
      await page.keyboard.up('!');
      await page.keyboard.up('Shift');
      await expect(vgsWriting).toHaveValue('él¡');
      await expect(page.locator('#vgsWordCounterBar')).toContainText('Antall ord: 1');
      await expect(page.locator('#vgsWritingPrintMirror')).toContainText('él¡');

      await vgsWriting.fill('Hola Lucía me llamo Nora y vivo en Bergen');
      await expect(page.locator('#vgsWordCounterBar')).toContainText('Antall ord: 9');
      await expect(page.locator('#vgsWritingPrintMirror')).toContainText('Hola Lucía me llamo Nora');
      await page.getByRole('button', { name: /Sett 4: Matkultur/ }).click();
      await expect(page.locator('#section-lesing')).toContainText('Comer bien y moverse en Sevilla');
      await expect(page.locator('#section-lesing .quiz-question')).toHaveCount(5);
      await expect(page.locator('#section-sprak button[data-cloze-blank]')).toHaveCount(6);
      await page.getByRole('button', { name: /Sett 6: Familie/ }).click();
      await expect(page.locator('#section-lesing')).toContainText('Una fiesta familiar en Cusco');
      await expect(page.locator('#section-kompass .compass-card')).toHaveCount(3);
      expect(await page.locator('#workshopRoot').innerText()).not.toMatch(/\b(?:null|undefined)\b/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);

      await page.getByRole('button', { name: 'VGS Spansk II', exact: true }).click();
      await expect(page.getByRole('heading', { name: /VGS Spansk II: Skriftlig og muntlig eksamen/ })).toBeVisible();
      await expect(page.locator('.topic-selector-grid .topic-card-btn')).toHaveCount(6);
      expect(await page.locator('#workshopRoot').innerText()).not.toMatch(/\b(?:null|undefined)\b/);
      await expect(page.locator('#section-lytting')).toHaveCount(0);
      await expect(page.locator('#section-sprak .exam-context-note')).toContainText('FSP6222');
      await expect(page.locator('#section-sprak .cloze-passage')).toBeVisible();
      await expect(page.locator('#section-sprak')).not.toContainText('[Imperfektum]');
      const vgs2Blank1Opt = page.locator('#section-sprak .quiz-question').first().locator('.quiz-option-btn').first();
      await vgs2Blank1Opt.click();
      await expect(vgs2Blank1Opt).toBeFocused();
      await expect(page.locator('#section-sprak button[data-cloze-blank="1"]')).toHaveText(/\[1\] [✓✗] /);
      await expect(page.locator('#section-sprak .quiz-feedback').first()).toContainText('[Imperfektum]');
      await expect(page.locator('#section-kompass .compass-card')).toHaveCount(3);

      await expect(page.locator('#section-kortskriving')).toBeVisible();
      const vgs2Short = page.locator('#vgsShortWritingTextarea');
      await expect(vgs2Short).toBeVisible();
      await vgs2Short.fill('¡Hola, Mateo! Gracias por escribirme. Espero que estés bien.');
      await expect(page.locator('#vgsShortWordCounterBar')).toContainText('Antall ord: 9');
      const vgs2ShortOver = Array.from({ length: 105 }, (_, i) => `hola${i}`).join(' ');
      await vgs2Short.fill(vgs2ShortOver);
      await expect(page.locator('#vgsShortWordCounterBar')).toHaveClass(/over-range/);

      await expect(page.locator('#vgsWritingAccentHint')).toBeVisible();
      const vgs2Writing = page.locator('#vgsWritingTextarea');
      await expect(vgs2Writing).toHaveAccessibleDescription(/Hold inne.*a → á/);
      await vgs2Writing.focus();
      await page.keyboard.down('a');
      await page.waitForTimeout(450);
      await page.keyboard.up('a');
      await expect(vgs2Writing).toHaveValue('á');
      const overMaxWords = Array.from({ length: 205 }, (_, i) => `palabra${i}`).join(' ');
      await vgs2Writing.fill(overMaxWords);
      await expect(page.locator('#vgsWordCounterBar')).toHaveClass(/over-range/);

      await page.getByRole('button', { name: /Sett 5: Utveksling/ }).click();
      await expect(page.locator('#section-lesing')).toContainText('Un mes con una familia en Costa Rica');
      await expect(page.locator('#section-lesing .quiz-question')).toHaveCount(5);
      await expect(page.locator('#section-sprak button[data-cloze-blank]')).toHaveCount(10);
      await expect(page.locator('#section-kortskriving')).toBeVisible();
      await page.getByRole('button', { name: /Sett 6: Frivillighet/ }).click();
      await expect(page.locator('#section-lesing')).toContainText('Un centro juvenil en Montevideo');
      await expect(page.locator('#section-kompass .compass-card')).toHaveCount(3);
      expect(await page.locator('#workshopRoot').innerText()).not.toMatch(/\b(?:null|undefined)\b/);

      await page.getByRole('button', { name: 'VGS Spansk III', exact: true }).click();
      await expect(page.getByRole('heading', { name: /VGS Spansk III: Eksamenstrener/ })).toBeVisible();
      await expect(page.locator('.topic-selector-grid .topic-card-btn')).toHaveCount(5);
      await expect(page.locator('#section-lytting')).toContainText('Spania (es-ES)');
      await expect(page.locator('#section-lytting')).toContainText('Prøvemodus');
      await expect(page.locator('#section-sprak .exam-context-note')).toContainText('PSP5830');
      await expect(page.locator('#section-sprak .cloze-passage')).toBeVisible();
      await expect(page.locator('#section-lesing .reading-passage p')).toHaveCount(3);
      const vgs3Blank1Opt = page.locator('#section-sprak .quiz-question').first().locator('.quiz-option-btn').first();
      await vgs3Blank1Opt.click();
      await expect(vgs3Blank1Opt).toBeFocused();
      await expect(page.locator('#section-sprak button[data-cloze-blank="1"]')).toHaveText(/\[1\] [✓✗] /);
      await expect(page.locator('#section-kompass .compass-card')).toHaveCount(3);

      // Verify interactive formell / uformell genre toggle and new democracy & art sets
      const uformellBtn = page.locator('#section-skriving [data-writing-genre="uformell"]');
      await expect(uformellBtn).toBeVisible();
      await uformellBtn.click();
      await expect(uformellBtn).toHaveAttribute('aria-pressed', 'true');
      await expect(uformellBtn).toBeFocused();
      await page.locator('#vgsWritingTextarea').fill('¡Hola a todos! Mi reflexión uformell.');
      await page.locator('#section-skriving [data-writing-genre="formell"]').click();
      await expect(page.locator('#vgsWritingTextarea')).toHaveValue('');
      await page.locator('#section-skriving [data-writing-genre="uformell"]').click();
      await expect(page.locator('#vgsWritingTextarea')).toHaveValue('¡Hola a todos! Mi reflexión uformell.');

      await page.getByRole('button', { name: /Sett 4: Demokrati/ }).click();
      await expect(page.locator('#section-lesing')).toContainText('La juventud y la democracia');
      await expect(page.locator('#section-lesing .quiz-question')).toHaveCount(6);
      await page.getByRole('button', { name: /Sett 5: Kunst og kultur/ }).click();
      await expect(page.locator('#section-lesing')).toContainText('Guernica');
      await expect(page.locator('#section-sprak .cloze-passage-body')).toHaveCount(2);
      expect(await page.locator('#workshopRoot').innerText()).not.toMatch(/\b(?:null|undefined)\b/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      await page.locator('.rule-banner .vgs-tense-cta button').click();

      // 3. Utvidede tider (gerundium, preteritum, pluskvamperfektum og konjunktiv)
      await expect(page.getByRole('button', { name: /Pluskvamperfektum/ })).toHaveAttribute('aria-pressed', 'true');
      await page.getByRole('button', { name: 'Utvidede tider', exact: true }).click();
      const firstTenseOpt = page.locator('.quiz-question').first().locator('.quiz-option-btn').first();
      await firstTenseOpt.click();
      await expect(firstTenseOpt).toBeFocused();
      await expect(page.locator('.quiz-feedback').first()).toBeVisible();
      await page.getByRole('button', { name: /Preteritum \(indefinido\)/ }).click();
      await page.locator('.quiz-question .quiz-option-btn').first().click();
      await expect(page.locator('.quiz-feedback').first()).toBeVisible();

      // 4. Lærersiden (/laerer/)
      await page.goto(`${server.url}/laerer/`);
      await expect(page.getByRole('heading', { name: /Spanskøving elevene faktisk husker/ })).toBeVisible();
      await expect(page.locator('#packagesTitle')).toContainText('To enkle valg');
      await expect(page.locator('main')).toContainText('Skolelisens: 46 undervisningstimer');
      await expect(page.locator('main')).toContainText('4 995 kr/år');
      await expect(page.locator('main')).toContainText('Ingen automatisk fornyelse');
      await expect(page.locator('main').getByRole('link', { name: 'Bestill skolelisens (EHF)' }).first()).toHaveAttribute('href', /^mailto:ole@spansk123\.no\?/);
      await expect(page.locator('main')).not.toContainText('7 900');
      await expect(page.locator('main')).not.toContainText('50 spanskelever');
      await expect(page.locator('main')).not.toContainText('Skolepakke med Feide');
      await expect(page.locator('main')).not.toContainText('Undervisningspakken');
      await expect(page.locator('main')).not.toContainText('3 490');
      await expect(page.locator('#smartRepetitionTitle')).toBeVisible();
      await expect(page.locator('#forgettingCurveSvg')).toBeVisible();
      await expect(page.locator('#forgettingCurveSvg')).toHaveAttribute('role', 'img');
      await expect(page.locator('#adminTitle')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);

      // Test Kapittelgloser -> QR & sharable link flow on /laerer/ (including long-press accent input)
      await expect(page.locator('#chapterQrAccentHint')).toBeVisible();
      const qrWords = page.locator('#chapterQrWords');
      await expect(qrWords).toHaveAccessibleDescription(/Hold inne.*a → á/);
      await qrWords.focus();
      await page.keyboard.down('a');
      await page.waitForTimeout(450);
      await page.keyboard.up('a');
      await expect(qrWords).toHaveValue('á');

      await page.getByRole('button', { name: 'Fyll inn eksempel' }).click();
      await expect(page.locator('#chapterQrSvgWrap svg')).toBeVisible();
      await expect(page.locator('#chapterQrFullscreenBtn')).toBeVisible();
      await page.locator('#chapterQrFullscreenBtn').click();
      await expect(page.locator('#chapterQrStageDialog')).toBeVisible();
      await expect(page.locator('#chapterQrStageSvgWrap svg')).toBeVisible();
      await page.locator('#chapterQrStageCloseBtn').click();
      await expect(page.locator('#chapterQrStageDialog')).toBeHidden();
      const sharedUrl = await page.locator('#chapterQrLinkInput').inputValue();
      expect(sharedUrl).toContain('#kapittel=');

      // Click grade filter link -> /undervisning/index.html?trinn=8
      await page.getByRole('link', { name: 'Se timer for 8. trinn' }).click();
      await expect(page).toHaveURL(/\/undervisning\/index\.html\?trinn=8$/);
      await expect(page.locator('[data-grade-filter="8"]')).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#catalogCount')).toContainText('Viser 16 av 46 undervisningstimer');

      // 5. 1-klikks lærerforhåndsvisning (?demo=laerer) with return banner
      await page.goto(`${server.url}/?demo=laerer`);
      await expect(page.locator('#mainApp')).toBeVisible();
      await expect(page.locator('#teacherDemoBanner')).toBeVisible();
      await expect(page.locator('#teacherDemoBanner').getByRole('link', { name: 'Tilbake til lærersiden' })).toHaveAttribute('href', 'laerer/index.html');
      await expect(page.locator('#userName')).toHaveText('Lærer (forhåndsvisning)');
      await expect(page.locator('#navHome')).toHaveText('Øv');
      await expect(page.locator('#navBrainmap')).toHaveText('Min fremgang');
      await expect(page.locator('#navExploreSummary')).toHaveCount(0);

      // Verify Verb page opens cleanly from Øv shortcut with 3 ungdomsskole tenses
      await openNavItem(page, '#navVerbs');
      await expect(page.locator('#verbPage')).toBeVisible();

      // 6. Open shared #kapittel= URL from /laerer/ and verify direct entry without intermediate welcome screen
      await page.evaluate(() => localStorage.clear());
      await page.goto(sharedUrl);
      await expect(page.locator('#welcomeScreen')).toBeHidden();
      await expect(page.locator('#mainApp')).toBeVisible();
      await expect(page.locator('#vocabStudy')).toBeVisible();
      await expect(page.locator('#cultureVocabularyContext')).toContainText('Kapittel 4: Fritid og venner');

      expect(errors).toEqual([]);
      expect(consoleErrors).toEqual([]);
    } finally {
      await server.close();
    }
  });
}
