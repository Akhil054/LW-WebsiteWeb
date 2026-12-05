import { expect, test } from '@playwright/test';
import { PRODUCTS } from '../../src/data/records/products';

test.describe('query-string prefill', () => {
  for (const product of PRODUCTS) {
    test(`?product=${product.urlId} pre-selects ${product.name}`, async ({ page }) => {
      await page.goto(`/request-a-demo?product=${product.urlId}`);
      await expect(page.getByLabel('Product or service of interest')).toHaveValue(product.urlId);
    });
  }

  test('an unknown ?product= value is ignored', async ({ page }) => {
    await page.goto('/request-a-demo?product=not-a-product');
    await expect(page.getByLabel('Product or service of interest')).toHaveValue('');
  });

  test('the product page CTA carries the product into the demo form', async ({ page }) => {
    await page.goto('/products/business-management-platform');
    await page.locator('main').getByRole('link', { name: 'Request a Demo' }).first().click();
    await expect(page).toHaveURL(/\/request-a-demo\?product=business-management-platform$/);
    await expect(page.getByLabel('Product or service of interest')).toHaveValue(
      'business-management-platform'
    );
  });

  test('the general application link opens the application form', async ({ page }) => {
    await page.goto('/careers');
    await page.getByRole('link', { name: 'Send a general application' }).click();
    await expect(page).toHaveURL(/\/careers\?role=general#apply$/);
    await expect(page.getByRole('heading', { name: 'General application' })).toBeVisible();
  });

  test('an unknown role shows no application form', async ({ page }) => {
    await page.goto('/careers?role=astronaut#apply');
    await expect(page.locator('#job-application-form')).toHaveCount(0);
  });
});
