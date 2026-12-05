import { expect, test } from '@playwright/test';
import { PRODUCTS } from '../../src/data/records/products';
import { OLD_SERVICE_URLS_TO_REDIRECT, SERVICES } from '../../src/data/records/services';
import { isDesktop } from './fixtures';

test.describe('product-company content', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(!isDesktop(testInfo), 'Content and routing are identical at every width');
  });

  for (const slug of OLD_SERVICE_URLS_TO_REDIRECT) {
    test(`/services/${slug} permanently redirects to /services`, async ({ request }) => {
      const response = await request.get(`/services/${slug}`, { maxRedirects: 0 });
      expect(response.status()).toBe(301);
      expect(new URL(response.headers()['location'] ?? '', 'http://x').pathname).toBe('/services');
    });
  }

  for (const item of [
    ...PRODUCTS.map((p) => `/products/${p.urlId}`),
    ...SERVICES.map((s) => `/services/${s.urlId}`),
  ]) {
    test(`${item} loads`, async ({ page }) => {
      const response = await page.goto(item);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
    });
  }

  test('home hero has the headline, four CTAs in order, no trust row, orbiting logos', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveText(
      'Building Innovative Products. Delivering Intelligent Technology Solutions.'
    );
    const hero = page.locator('main section').first();
    const labels = await hero.getByRole('link').allInnerTexts();
    expect(labels.map((label) => label.trim())).toEqual([
      'Explore Our Products',
      'Explore Our Services',
      'Request a Demo',
      'Get in Touch',
    ]);
    await expect(hero.getByText(/Trusted by/)).toHaveCount(0);
    await expect(
      hero.getByRole('group', { name: 'Technologies we build with' }).locator('li')
    ).toHaveCount(10);
  });

  test('home sections in showcase order: 1 + 4 products, 4 × 2 services, logo wall', async ({
    page,
  }) => {
    await page.goto('/');
    const order = await page
      .locator('main > section')
      .evaluateAll((sections) => sections.map((section) => section.id).filter(Boolean));
    expect(order).toEqual([
      'products',
      'services',
      'technology',
      'customers',
      'industries',
      'why-choose-us',
      'enquiry',
    ]);
    await expect(page.locator('#products article')).toHaveCount(5);
    await expect(page.locator('#products').getByText('B2B + B2C')).toHaveCount(2);
    await expect(page.locator('#services li')).toHaveCount(8);
    await expect(page.locator('#services').getByText('Learn more')).toHaveCount(0);
    await expect(page.locator('#technology li')).toHaveCount(12);
    await expect(page.locator('#customers article')).toHaveCount(3);
    await expect(page.locator('#industries li')).toHaveCount(8);
    await expect(page.locator('#why-choose-us ol > li')).toHaveCount(8);
    await expect(page.locator('main')).not.toContainText(/sample|placeholder|concept|partnership/i);
  });

  test('product detail shows the audience chip, sections and demo prefill link', async ({
    page,
  }) => {
    await page.goto('/products/smart-analytics-platform');
    await expect(page.locator('main').getByText('B2B', { exact: true }).first()).toBeVisible();
    await expect(page.locator('main')).not.toContainText(/sample|concept/i);
    for (const id of [
      'overview',
      'business-problem',
      'key-features',
      'benefits',
      'target-customers',
      'screenshots',
    ]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(page.locator('#screenshots figure')).toHaveCount(2);
    await expect(
      page.locator('main a[href="/request-a-demo?product=smart-analytics-platform"]').first()
    ).toBeVisible();
    await expect(
      page.locator('main').getByRole('link', { name: 'Contact Sales' }).first()
    ).toHaveAttribute('href', '/contact-us');
  });

  test('technologies page shows logo groups without partnership wording', async ({ page }) => {
    await page.goto('/technology-ecosystem');
    await expect(page.locator('h1')).toHaveText('Technology & Collaboration Ecosystem');
    await expect(page.locator('#ecosystem [role="group"]')).toHaveCount(3);
    await expect(page.locator('#ecosystem [role="group"] li')).toHaveCount(19);
    await expect(page.locator('main')).not.toContainText(/partner|placeholder/i);
  });

  test('customers show a logo or fallback, an outcome and their product', async ({ page }) => {
    await page.goto('/customers');
    await expect(page.locator('#customer-portfolio article')).toHaveCount(5);
    await expect(page.getByRole('img', { name: 'UrbanNest logo' })).toBeVisible();
    await expect(
      page
        .locator('#customer-portfolio')
        .getByRole('link', { name: /Mobility Management Platform/ })
    ).toHaveCount(2);
    await expect(page.getByRole('link', { name: /View case study for/ })).toHaveCount(5);
  });

  test('customer logos load from this site (forwarded to the API), with a version', async ({
    page,
  }) => {
    await page.goto('/customers');
    const logo = page.getByRole('img', { name: 'UrbanNest logo' });
    await expect(logo).toHaveAttribute('src', '/customer-logos/urbannest?v=1');
    await expect.poll(() => logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(1);
    await expect(page.getByRole('img', { name: 'SmartFleet logo' })).toHaveCount(0);
  });

  test('each case study page loads with challenge, delivery and results', async ({ page }) => {
    await page.goto('/customers');
    await page.getByRole('link', { name: 'View case study for SteedGo' }).click();
    await expect(page).toHaveURL(/\/customers\/steedgo$/);
    await expect(page.locator('h1')).toHaveText('SteedGo');
    for (const id of ['challenge', 'delivered', 'results']) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    for (const id of ['urbannest', 'retailconnect', 'smartfleet', 'bizflow']) {
      const response = await page.goto(`/customers/${id}`);
      expect(response?.status()).toBe(200);
    }
    expect((await page.goto('/customers/unknown'))?.status()).toBe(404);
  });

  test('request-a-demo offers products, services and "Not sure yet"', async ({ page }) => {
    await page.goto('/request-a-demo?product=cloud-devops');
    const select = page.getByLabel('Product or service of interest');
    await expect(select).toHaveValue('cloud-devops');
    await expect(select.locator('option[value]:not([value=""])')).toHaveCount(14);
    await expect(
      select.locator('option', { hasText: /^Mobility Management Platform$/ })
    ).toHaveCount(1);
    await expect(select.locator('option[value="not-sure"]')).toHaveCount(1);
  });

  test('terms page shows the draft note and is linked from the footer', async ({ page }) => {
    await page.goto('/');
    await page.locator('footer').getByRole('link', { name: 'Terms and Conditions' }).click();
    await expect(page).toHaveURL(/\/terms-and-conditions$/);
    await expect(page.locator('h1')).toHaveText('Terms and Conditions');
    await expect(page.getByRole('note')).toContainText('Draft — pending legal review');
  });

  test('contact page shows working hours and the Bengaluru map', async ({ page }) => {
    await page.goto('/contact-us');
    await expect(page.locator('main').getByText('Mon–Fri, 9:30 AM – 6:30 PM IST')).toBeVisible();
    const map = page.locator('[data-slot="map"]');
    await expect(map).toBeVisible();
    await expect(map.getByRole('img', { name: /Map of Bengaluru/ })).toBeVisible();
    await expect(map.getByRole('link', { name: /Open in Google Maps/ })).toHaveAttribute(
      'href',
      /google\.com\/maps/
    );
  });
});
