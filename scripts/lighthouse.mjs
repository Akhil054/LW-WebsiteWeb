import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { chromium } from 'playwright';

const BASE_URL = process.env.LH_BASE_URL ?? 'http://localhost:3100';
const RUNS = Number(process.env.LH_RUNS ?? 3);
const OUTPUT_DIR = path.resolve('docs/lighthouse');
const PAGES = [
  { name: 'home', path: '/' },
  { name: 'product-detail', path: '/products/mobility-management-platform' },
  { name: 'contact', path: '/contact-us' },
];
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];
const TARGETS = { performance: 90, accessibility: 100, 'best-practices': 95, seo: 100 };

const scoresOf = (lhr) =>
  Object.fromEntries(
    CATEGORIES.map((id) => [id, Math.round((lhr.categories[id]?.score ?? 0) * 100)])
  );

const median = (runs) => {
  const sorted = [...runs].sort((a, b) => a.scores.performance - b.scores.performance);
  return sorted[Math.floor(sorted.length / 2)];
};

const failedAudits = (lhr) =>
  Object.values(lhr.audits)
    .filter(
      (audit) =>
        audit.score !== null && audit.score < 0.9 && audit.scoreDisplayMode !== 'informative'
    )
    .map((audit) => `${audit.id} (${audit.displayValue ?? audit.score})`);

const main = async () => {
  await mkdir(OUTPUT_DIR, { recursive: true });
  const chrome = await chromeLauncher.launch({
    chromePath: process.env.CHROME_PATH ?? chromium.executablePath(),
    chromeFlags: ['--headless=new', '--no-first-run', '--disable-gpu'],
  });
  const summary = [];
  try {
    for (const page of PAGES) {
      const runs = [];
      for (let run = 0; run < RUNS; run += 1) {
        const result = await lighthouse(
          `${BASE_URL}${page.path}`,
          {
            port: chrome.port,
            output: ['html', 'json'],
            logLevel: 'error',
            onlyCategories: CATEGORIES,
          },
          undefined
        );
        runs.push({ scores: scoresOf(result.lhr), lhr: result.lhr, report: result.report });
      }
      const chosen = median(runs);
      const [html, json] = chosen.report;
      await writeFile(path.join(OUTPUT_DIR, `${page.name}.report.html`), html);
      await writeFile(path.join(OUTPUT_DIR, `${page.name}.report.json`), json);
      summary.push({
        page: page.name,
        url: page.path,
        scores: chosen.scores,
        allRuns: runs.map((run) => run.scores),
        metrics: {
          lcp: chosen.lhr.audits['largest-contentful-paint']?.displayValue,
          tbt: chosen.lhr.audits['total-blocking-time']?.displayValue,
          cls: chosen.lhr.audits['cumulative-layout-shift']?.displayValue,
          fcp: chosen.lhr.audits['first-contentful-paint']?.displayValue,
        },
        belowNinety: failedAudits(chosen.lhr),
        lighthouseVersion: chosen.lhr.lighthouseVersion,
      });
    }
  } finally {
    await chrome.kill();
  }

  await writeFile(path.join(OUTPUT_DIR, 'summary.json'), `${JSON.stringify(summary, null, 2)}\n`);
  const failures = summary.flatMap((entry) =>
    Object.entries(TARGETS)
      .filter(([id, target]) => entry.scores[id] < target)
      .map(([id, target]) => `${entry.page}: ${id} ${entry.scores[id]} < ${target}`)
  );
  process.stdout.write(
    `${JSON.stringify(
      summary.map(({ page, scores, metrics }) => ({ page, scores, metrics })),
      null,
      2
    )}\n`
  );
  if (failures.length) {
    process.stdout.write(`\nBelow target:\n${failures.join('\n')}\n`);
    process.exitCode = 1;
  }
};

await main();
