import { expect, test } from '@playwright/test';
import { runAxe, describeViolations } from './fixtures';

test.describe('careers openings', () => {
  test('cards show key facts collapsed and the rest when opened', async ({ page }) => {
    await page.goto('/careers');
    const openings = page.locator('#openings');
    const qa = openings.locator('details', {
      has: page.getByRole('heading', { name: 'QA Engineer', exact: true }),
    });
    await expect(qa).not.toHaveAttribute('open');
    for (const fact of ['Full-time', 'Hybrid', '1–3 years']) {
      await expect(qa.getByText(fact, { exact: true })).toBeVisible();
    }
    await expect(qa.getByText('Working knowledge of SQL')).toBeHidden();

    await qa.getByRole('heading', { name: 'QA Engineer' }).click();
    await expect(qa).toHaveAttribute('open');
    await expect(qa.getByText('Working knowledge of SQL')).toBeVisible();
    await expect(qa.getByText('Report, track and verify bugs')).toBeVisible();

    const intern = openings.locator('details', {
      has: page.getByRole('heading', { name: 'Backend Intern', exact: true }),
    });
    for (const fact of ['Internship', 'Remote', 'Freshers', 'Apply by 31 Jan 2099']) {
      await expect(intern.getByText(fact, { exact: true })).toBeVisible();
    }

    const { serious } = await runAxe(page);
    expect(serious, describeViolations(serious)).toEqual([]);
  });

  test('cards open and close by keyboard', async ({ page }) => {
    await page.goto('/careers');
    const summary = page.locator('#qa-engineer summary');
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#qa-engineer details')).toHaveAttribute('open');
    await page.keyboard.press('Enter');
    await expect(page.locator('#qa-engineer details')).not.toHaveAttribute('open');
  });
});
