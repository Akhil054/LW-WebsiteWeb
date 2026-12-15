import { expect, test, type Page } from '@playwright/test';
import { isDesktop } from './fixtures';

const tabUntilFocused = async (page: Page, name: string, maxSteps = 15) => {
  for (let step = 0; step < maxSteps; step += 1) {
    await page.keyboard.press('Tab');
    const label = await page.evaluate(
      () =>
        document.activeElement?.getAttribute('aria-label') ??
        document.activeElement?.textContent?.trim()
    );
    if (label === name) return;
  }
  throw new Error(`Could not reach "${name}" with Tab`);
};

test.describe('keyboard navigation', () => {
  test('skip link moves focus to the main content', async ({ page }) => {
    await page.goto('/about');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
  });

  test('mobile menu works with the keyboard alone', async ({ page }, testInfo) => {
    test.skip(isDesktop(testInfo), 'The drawer replaces the inline nav below 1280px');
    await page.goto('/');
    await tabUntilFocused(page, 'Open menu');
    await page.keyboard.press('Enter');

    const dialog = page.getByRole('dialog', { name: 'Site menu' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Close menu' })).toBeFocused();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');

    for (let step = 0; step < 25; step += 1) {
      await page.keyboard.press('Tab');
      expect(
        await page.evaluate(() => Boolean(document.activeElement?.closest('[role=dialog]')))
      ).toBe(true);
    }
    await page.keyboard.press('Shift+Tab');
    expect(
      await page.evaluate(() => Boolean(document.activeElement?.closest('[role=dialog]')))
    ).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();

    await page.keyboard.press('Enter');
    await tabUntilFocused(page, 'Product & Services');
    await page.keyboard.press('Enter');
    await tabUntilFocused(page, 'AI & Business Automation');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/services\/ai-business-automation$/);
    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
  });

  test('desktop mega-menu works with the keyboard', async ({ page }, testInfo) => {
    test.skip(!isDesktop(testInfo), 'The inline mega-menu only shows at 1280px and wider');
    await page.goto('/');
    await tabUntilFocused(page, 'Product & Services');
    const trigger = page.getByRole('button', { name: 'Product & Services' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(
      page.locator('header').getByRole('link', { name: /Mobility Management Platform/ })
    ).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();

    await page.keyboard.press('Enter');
    await tabUntilFocused(page, 'View all products');
    await page.keyboard.press('Tab');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
