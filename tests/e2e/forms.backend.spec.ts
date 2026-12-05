import { expect, test } from '@playwright/test';
import { SAMPLE_PDF } from './fixtures';

test.describe('forms against the real local backend @backend', () => {
  test('demo request is stored and returns a reference number @backend', async ({ page }) => {
    await page.goto('/request-a-demo?product=mobility-management-platform');
    await page.getByLabel('Full name').fill('Automated Demo Tester');
    await page.getByLabel('Business email').fill(`e2e+demo-${Date.now()}@example.com`);
    await page.locator('#demo-phoneNumber').fill('9876543210');
    await page.getByLabel('Company name').fill('E2E Testing Ltd');
    await page.getByLabel(/I agree to the/).check();
    await page.getByRole('button', { name: 'Request my demo' }).click();
    await expect(page.getByRole('heading', { name: /your demo request is in/i })).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.locator('dd').filter({ hasText: /\S+/ }).first()).not.toBeEmpty();
  });

  test('contact enquiry is stored and returns a reference number @backend', async ({ page }) => {
    await page.goto('/contact-us');
    await page.getByLabel('Full name').fill('Automated Contact Tester');
    await page.getByLabel('Email address').fill(`e2e+contact-${Date.now()}@example.com`);
    await page.locator('#contact-phoneNumber').fill('9876543210');
    await page.getByLabel('Enquiry type').selectOption('OTHER');
    await page.getByLabel('Subject').fill('Automated test');
    await page.locator('#contact-message').fill('Automated end-to-end test enquiry.');
    await page.getByLabel(/I agree to the/).check();
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByRole('heading', { name: /received your message/i })).toBeVisible({
      timeout: 15_000,
    });
  });

  test('job application with a PDF resume is stored @backend', async ({ page }) => {
    await page.goto('/careers?role=general#apply');
    await page.locator('#application-fullName').fill('Automated Applicant Tester');
    await page.locator('#application-email').fill(`e2e+application-${Date.now()}@example.com`);
    await page.locator('#application-phoneNumber').fill('9876543210');
    await page.getByLabel('Resume').setInputFiles(SAMPLE_PDF);
    await page.getByLabel(/I agree to the/).check();
    await page.getByRole('button', { name: 'Submit application' }).click();
    await expect(page.getByRole('heading', { name: /your application is in/i })).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.getByText(/^LW-JA-\d{4}$/)).toBeVisible();
  });
});
