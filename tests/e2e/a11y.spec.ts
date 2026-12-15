import { expect, test } from '@playwright/test';
import { describeViolations, getSitemapPaths, isDesktop, runAxe } from './fixtures';

test.describe('accessibility (axe)', () => {
  test('no serious or critical violations on any page', async ({ page, request }) => {
    test.setTimeout(180_000);
    const paths = [...(await getSitemapPaths(request)), '/does-not-exist'];
    const report: string[] = [];
    for (const path of paths) {
      await page.goto(path);
      const { serious } = await runAxe(page);
      if (serious.length) report.push(`${path}\n${describeViolations(serious)}`);
    }
    expect(report, report.join('\n\n')).toEqual([]);
  });

  test('no violations with menus open', async ({ page }, testInfo) => {
    await page.goto('/');
    if (isDesktop(testInfo)) {
      await page.getByRole('button', { name: 'Product & Services' }).click();
    } else {
      await page.getByRole('button', { name: 'Open menu' }).click();
      await page.locator('summary', { hasText: 'Product & Services' }).click();
    }
    const { all } = await runAxe(page);
    expect(all, describeViolations(all)).toEqual([]);
  });

  test('no violations on forms in their error state', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const [path, button] of [
      ['/request-a-demo', 'Request my demo'],
      ['/contact-us', 'Send message'],
      ['/careers?role=qa-engineer', 'Submit application'],
    ] as const) {
      await page.goto(path);
      await page.getByRole('button', { name: button }).click();
      await expect(page.getByText('Enter your full name.')).toBeVisible();
      const { all } = await runAxe(page);
      expect(all, `${path}\n${describeViolations(all)}`).toEqual([]);
    }
  });

  test('anchored content is never hidden behind the sticky header', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/services/custom-product-development#what-we-offer');
    await page.waitForFunction(() => window.scrollY > 0);
    const headerBottom = await page
      .locator('header')
      .evaluate((header) => header.getBoundingClientRect().bottom);
    const top = await page
      .locator('#what-we-offer')
      .evaluate((section) => section.getBoundingClientRect().top);
    expect(top).toBeGreaterThanOrEqual(headerBottom - 1);
  });

  test('keyboard focus is always visible with an outline', async ({ page }) => {
    await page.goto('/');
    for (let step = 0; step < 6; step += 1) {
      await page.keyboard.press('Tab');
      const outline = await page.evaluate(() => {
        const style = getComputedStyle(document.activeElement as Element);
        return { width: parseFloat(style.outlineWidth), style: style.outlineStyle };
      });
      expect(outline.style).not.toBe('none');
      expect(outline.width).toBeGreaterThanOrEqual(2);
    }
  });
});
