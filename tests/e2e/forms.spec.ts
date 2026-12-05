import { expect, test, type Page } from '@playwright/test';
import { duplicateReply, fieldError, mockApi, SAMPLE_PDF, successReply } from './fixtures';

const fillDemo = async (page: Page) => {
  await page.getByLabel('Full name').fill('Anne Smith');
  await page.getByLabel('Business email').fill('anne@acme.io');
  await page.locator('#demo-phoneNumber').fill('98765 43210');
  await page.getByLabel('Company name').fill('Acme');
  await page.getByLabel('Product or service of interest').selectOption('smart-analytics-platform');
  await page.getByLabel(/I agree to the/).check();
};

const fillContact = async (page: Page) => {
  await page.getByLabel('Full name').fill('Ravi Kumar');
  await page.getByLabel('Email address').fill('ravi@example.com');
  await page.locator('#contact-phoneNumber').fill('9876543210');
  await page.getByLabel('Enquiry type').selectOption('TECHNOLOGY_SERVICES');
  await page.getByLabel('Subject').fill('Data project');
  await page.locator('#contact-message').fill('We need help with a data project.');
  await page.getByLabel(/I agree to the/).check();
};

test.describe('demo request form (mocked API)', () => {
  test('submits end-to-end and shows the reference number', async ({ page }) => {
    const captured = await mockApi(page, 'demo-requests', [successReply('LW-DR-0042')]);
    await page.goto('/request-a-demo');
    await fillDemo(page);
    await page.getByRole('button', { name: 'Request my demo' }).click();

    const heading = page.getByRole('heading', { name: /your demo request is in/i });
    await expect(heading).toBeFocused();
    await expect(page.getByText('LW-DR-0042')).toBeVisible();
    expect(captured).toHaveLength(1);
    expect(captured[0]!.body).toEqual({
      fullName: 'Anne Smith',
      companyName: 'Acme',
      workEmail: 'anne@acme.io',
      productSlug: 'smart-analytics-platform',
      countryCode: '+91',
      phoneNumber: '9876543210',
      consent: true,
      website: '',
      sourcePage: '/request-a-demo',
    });
  });

  test('accepts a request without a contact number and sends the PBI text fields', async ({
    page,
  }) => {
    const captured = await mockApi(page, 'demo-requests', [successReply('LW-DR-0043')]);
    await page.goto('/request-a-demo');
    await fillDemo(page);
    await page.locator('#demo-phoneNumber').fill('');
    await page.getByLabel('Business requirements').fill('Fleet tracking for three hubs.');
    await page.getByLabel('Additional comments').fill('Mornings work best.');
    await page.getByRole('button', { name: 'Request my demo' }).click();

    await expect(page.getByText('LW-DR-0043')).toBeVisible();
    expect(captured[0]!.body).toMatchObject({
      businessRequirements: 'Fleet tracking for three hubs.',
      additionalComments: 'Mornings work best.',
    });
    expect(captured[0]!.body).not.toHaveProperty('phoneNumber');
    expect(captured[0]!.body).not.toHaveProperty('countryCode');
  });

  test('tells the visitor when the request is a duplicate', async ({ page }) => {
    await mockApi(page, 'demo-requests', [duplicateReply('LW-DR-0042')]);
    await page.goto('/request-a-demo');
    await fillDemo(page);
    await page.getByRole('button', { name: 'Request my demo' }).click();

    await expect(page.getByRole('heading', { name: 'We already have your request' })).toBeVisible();
    await expect(page.getByText('LW-DR-0042')).toBeVisible();
  });

  test('blocks invalid input client-side and focuses the first invalid field', async ({ page }) => {
    const captured = await mockApi(page, 'demo-requests', [successReply('unused')]);
    await page.goto('/request-a-demo');
    await page.getByRole('button', { name: 'Request my demo' }).click();
    await expect(page.locator('#demo-fullName')).toBeFocused();
    await expect(page.locator('#demo-fullName-error')).toHaveText('Enter your full name.');
    await expect(page.getByText(/there are problems with/i)).toHaveCount(0);
    expect(captured).toHaveLength(0);
  });
});

test.describe('contact form (mocked API)', () => {
  test('submits end-to-end and shows the reference number', async ({ page }) => {
    const captured = await mockApi(page, 'contact-enquiries', [successReply('LW-CE-0007')]);
    await page.goto('/contact-us');
    await fillContact(page);
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByText('LW-CE-0007')).toBeVisible();
    expect(captured[0]!.body).toMatchObject({
      enquiryType: 'TECHNOLOGY_SERVICES',
      subject: 'Data project',
      sourcePage: '/contact-us',
    });
    expect(captured[0]!.body).not.toHaveProperty('companyName');
  });

  test('maps server field errors onto the matching input', async ({ page }) => {
    await mockApi(page, 'contact-enquiries', [
      {
        status: 400,
        body: {
          success: false,
          message: 'Validation failed',
          errors: [{ field: 'email', message: 'This email address is blocked.' }],
        },
      },
    ]);
    await page.goto('/contact-us');
    await fillContact(page);
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(fieldError(page, 'contact-email')).toHaveText('This email address is blocked.');
    await expect(page.getByLabel('Email address')).toHaveAttribute('aria-invalid', 'true');
  });

  for (const [status, text] of [
    [429, /several requests/],
    [500, /on our side/],
  ] as const) {
    test(`shows a friendly message for HTTP ${status} and keeps input`, async ({ page }) => {
      await mockApi(page, 'contact-enquiries', [
        { status, body: { success: false, message: 'x' } },
      ]);
      await page.goto('/contact-us');
      await fillContact(page);
      await page.getByRole('button', { name: 'Send message' }).click();
      await expect(page.getByRole('alert').filter({ hasText: text })).toBeVisible();
      await expect(page.getByLabel('Full name')).toHaveValue('Ravi Kumar');
    });
  }

  test('shows a friendly message when the network fails', async ({ page }) => {
    await page.route('**/api/v1/contact-enquiries', (route) => route.abort('failed'));
    await page.goto('/contact-us');
    await fillContact(page);
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(
      page.getByRole('alert').filter({ hasText: /couldn’t reach our server/ })
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Send message' })).toBeEnabled();
  });
});

test.describe('job application form (mocked API)', () => {
  test('appears only after Apply and uploads the resume', async ({ page }) => {
    const captured = await mockApi(page, 'job-applications', [successReply('LW-JA-0003')]);
    await page.goto('/careers');
    await expect(page.locator('#job-application-form')).toHaveCount(0);

    await page.getByRole('heading', { name: 'QA Engineer', exact: true }).click();
    await page.getByRole('link', { name: 'Apply for QA Engineer' }).click();
    await expect(page).toHaveURL(/\/careers\?role=qa-engineer#apply$/);
    await expect(page.getByRole('heading', { name: 'Apply for QA Engineer' })).toBeVisible();
    await expect(page.locator('#job-application-form-title')).toBeFocused();

    await page.locator('#application-fullName').fill('Ravi Kumar');
    await page.locator('#application-email').fill('ravi@example.com');
    await page.locator('#application-phoneNumber').fill('9876543210');
    await page.getByLabel('Resume').setInputFiles(SAMPLE_PDF);
    await expect(page.getByText(/Ravi_Kumar_CV\.pdf/)).toBeVisible();
    await page.getByLabel(/I agree to the/).check();
    await page.getByRole('button', { name: 'Submit application' }).click();

    await expect(page.getByText('LW-JA-0003')).toBeVisible();
    const body = captured[0]!.body as {
      jobSlug: string;
      resume: { fileName: string; contentBase64: string };
    };
    expect(body.jobSlug).toBe('qa-engineer');
    expect(body.resume.fileName).toBe(SAMPLE_PDF.name);
    expect(Buffer.from(body.resume.contentBase64, 'base64').equals(SAMPLE_PDF.buffer)).toBe(true);
  });

  test('rejects a wrong file type before sending', async ({ page }) => {
    const captured = await mockApi(page, 'job-applications', [successReply('unused')]);
    await page.goto('/careers?role=general#apply');
    await expect(page.getByRole('heading', { name: 'General application' })).toBeVisible();
    await page.getByLabel('Resume').setInputFiles({
      name: 'notes.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('plain text'),
    });
    await page.getByRole('button', { name: 'Submit application' }).click();
    await expect(page.locator('#application-resume-error')).toHaveText(
      'Upload your resume as a PDF, DOC or DOCX file.'
    );
    expect(captured).toHaveLength(0);
  });
});
