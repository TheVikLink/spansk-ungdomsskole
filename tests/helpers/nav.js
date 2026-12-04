export async function openNavItem(page, selector) {
  const target = page.locator(selector);
  if (!(await target.isVisible())) {
    const more = page.locator('.nav-more');
    if (await more.count() && !(await more.evaluate(el => el.open))) {
      await more.locator('> summary').click();
    }
  }
  await target.click();
}
