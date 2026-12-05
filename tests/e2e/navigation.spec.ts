import { expect, test } from '@playwright/test';
import { MAIN_NAV } from '../../src/data/common/navigation';

test.describe('navigation', () => {
  for (const item of MAIN_NAV) {
    test(`"${item.label}" loads with 200 and exactly one h1`, async ({ page }) => {
      const response = await page.goto(item.href);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page).toHaveTitle(/Lead Wisdom Solutions/);
    });
  }

  for (const path of ['/does-not-exist', '/products/unknown', '/services/unknown']) {
    test(`${path} returns a real 404 page`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.getByRole('link', { name: 'Back to home' })).toBeVisible();
    });
  }

  test('every nav item is reachable from the header or the mobile menu', async ({
    page,
  }, testInfo) => {
    await page.goto('/');
    const isDesktop = testInfo.project.name === 'desktop-1280';
    if (!isDesktop) await page.getByRole('button', { name: 'Open menu' }).click();
    const scope = isDesktop
      ? page.locator('header')
      : page.getByRole('dialog', { name: 'Site menu' });

    for (const item of MAIN_NAV) {
      const control = item.megaMenu
        ? isDesktop
          ? scope.getByRole('button', { name: item.label })
          : scope.locator('summary', { hasText: item.label })
        : scope.locator(`a[href="${item.href}"]`).first();
      await expect(control, item.label).toBeVisible();
    }
  });
});
