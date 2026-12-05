import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 3100);
const BASE_URL = `http://localhost:${PORT}`;
const runBackend = process.env.E2E_BACKEND === '1';
const MOCK_API_PORT = 5098;
const MOCK_API_URL = `http://localhost:${MOCK_API_PORT}`;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  timeout: 60_000,
  grep: runBackend ? /@backend/ : undefined,
  grepInvert: runBackend ? undefined : /@backend/,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/e2e-results.json' }],
  ],
  use: {
    baseURL: BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'mobile-360',
      use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 780 }, hasTouch: true },
    },
    {
      name: 'tablet-768',
      use: { ...devices['Desktop Chrome'], viewport: { width: 768, height: 1024 } },
    },
    {
      name: 'desktop-1280',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } },
    },
  ],
  webServer: [
    ...(runBackend
      ? []
      : [
          {
            command: `node tests/e2e/mockPublicApi.mjs ${MOCK_API_PORT}`,
            url: `${MOCK_API_URL}/api/v1/health`,
            reuseExistingServer: !process.env.CI,
            timeout: 30_000,
          },
        ]),
    {
      command: `npm run build && npm run start -- -p ${PORT}`,
      url: BASE_URL,
      env: runBackend ? {} : { NEXT_PUBLIC_API_BASE_URL: MOCK_API_URL },
      reuseExistingServer: !process.env.CI,
      timeout: 240_000,
    },
  ],
});
