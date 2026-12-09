const SHORTCUT_BY_NAV = {
  '#navVocab': 'vocab',
  '#navVerbs': 'verbs',
  '#navGrammar': 'grammar',
  '#navDictation': 'listening',
  '#navGames': 'prepo',
};

export async function openNavItem(page, selector) {
  if (selector === '#navHomework') {
    await page.locator('#navBrainmap').click();
    return;
  }
  const shortcut = SHORTCUT_BY_NAV[selector];
  if (shortcut) {
    const shortcutCard = page.locator(`.home-shortcut-card[data-shortcut="${shortcut}"]`);
    if (!(await shortcutCard.isVisible())) {
      await page.locator('#navHome').click();
    }
    await shortcutCard.click();
    return;
  }
  const target = page.locator(selector);
  if (!(await target.isVisible())) {
    const more = page.locator('.nav-more');
    if (await more.count() && !(await more.evaluate(el => el.open))) {
      await more.locator('> summary').click();
    }
  }
  await target.click();
}
