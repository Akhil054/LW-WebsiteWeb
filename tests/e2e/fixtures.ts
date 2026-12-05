import AxeBuilder from '@axe-core/playwright';
import { expect, type APIRequestContext, type Page, type TestInfo } from '@playwright/test';

export const isDesktop = (testInfo: TestInfo) => testInfo.project.name === 'desktop-1280';

export const getSitemapPaths = async (request: APIRequestContext): Promise<string[]> => {
  const response = await request.get('/sitemap.xml');
  expect(response.status()).toBe(200);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]!).pathname);
};

export const SERIOUS_IMPACTS = new Set(['serious', 'critical']);

export const runAxe = async (page: Page) => {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  return {
    all: results.violations,
    serious: results.violations.filter((violation) => SERIOUS_IMPACTS.has(violation.impact ?? '')),
  };
};

export const describeViolations = (violations: Awaited<ReturnType<typeof runAxe>>['all']) =>
  violations
    .map((violation) => `${violation.impact} ${violation.id}: ${violation.nodes[0]?.target}`)
    .join('\n');

export interface MockReply {
  status: number;
  body: unknown;
}

export interface CapturedRequest {
  url: string;
  body: Record<string, unknown>;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

export const successReply = (referenceNo: string): MockReply => ({
  status: 201,
  body: {
    success: true,
    message: 'Created',
    data: { id: '1', referenceNo, createdAt: new Date().toISOString() },
  },
});

export const duplicateReply = (referenceNo: string): MockReply => ({
  status: 200,
  body: {
    success: true,
    message: 'We already have your request — our team will contact you shortly.',
    data: { id: '1', referenceNo, createdAt: new Date().toISOString(), duplicate: true },
  },
});

export const SAMPLE_PDF = {
  name: 'Ravi_Kumar_CV.pdf',
  mimeType: 'application/pdf',
  buffer: Buffer.from('%PDF-1.4\n1 0 obj << /Type /Catalog >> endobj\n%%EOF\n', 'ascii'),
};

export const mockApi = async (page: Page, endpoint: string, replies: MockReply[]) => {
  const captured: CapturedRequest[] = [];
  let index = 0;
  await page.route(`**/api/v1/${endpoint}`, async (route) => {
    if (route.request().method() === 'OPTIONS') {
      await route.fulfill({ status: 204, headers: CORS_HEADERS });
      return;
    }
    captured.push({ url: route.request().url(), body: route.request().postDataJSON() });
    const reply = replies[Math.min(index, replies.length - 1)]!;
    index += 1;
    await route.fulfill({
      status: reply.status,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      body: JSON.stringify(reply.body),
    });
  });
  return captured;
};

export const fieldError = (page: Page, id: string) => page.locator(`#${id}-error`);
