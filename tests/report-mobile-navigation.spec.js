import { test, expect } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const appUrl = pathToFileURL(path.resolve('index.html')).toString();

for (const width of [360, 390, 640, 768, 1024, 1440]) {
  test(`F02: every menu button is reachable at ${width}px with a long label and large text`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(appUrl);
    await page.locator('#studentNameInput').fill('Elevkode-med-et-veldig-langt-kallenavn-9A');
    await page.locator('.login-btn-primary').click();
    await page.addStyleTag({ content: '.nav-link, .user-name { font-size: 24px !important; }' });
    const links = page.locator('.nav-links button');
    const ids = await links.evaluateAll(buttons => buttons.map(button => button.id));
    expect(ids).toEqual(['navHome', 'navBrainmap']);
    for (const id of [...ids, ...ids.slice().reverse()]) {
      const button = page.locator(`#${id}`);
      await button.click({ timeout: 2500 });
      await expect(button).toHaveAttribute('aria-current', 'page');
    }
    await page.locator('#navHome').click();
    await expect(page.locator('#homePracticeShortcuts .home-shortcut-card')).toHaveCount(5);
    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    expect(hasOverflow).toBe(false);
    if ([390, 1440].includes(width)) await page.screenshot({ path: testInfo.outputPath(`nav-${width}.png`), fullPage: true });
  });
}
