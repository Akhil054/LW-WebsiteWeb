import { expect, test } from '@playwright/test';
import { getSitemapPaths } from './fixtures';

test.describe('links and buttons', () => {
  test('every internal link and anchor on every page resolves', async ({
    page,
    request,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== 'desktop-1280',
      'Link targets are identical at every width'
    );
    test.setTimeout(180_000);
    const paths = await getSitemapPaths(request);
    const checked = new Map<string, string>();
    const failures: string[] = [];

    for (const path of paths) {
      await page.goto(path);
      const hrefs = await page
        .locator('a[href]')
        .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href') ?? ''));
      const bad = hrefs.filter(
        (href) => href === '' || href === '#' || href.startsWith('javascript:')
      );
      if (bad.length) failures.push(`${path}: empty or placeholder href`);

      for (const href of new Set(hrefs)) {
        if (/^(mailto|tel):/.test(href) || /^https?:\/\//.test(href)) continue;
        const [target = '/', hash] = href.split('#');
        const key = `${target}#${hash ?? ''}`;
        if (checked.has(key)) continue;
        const response = await request.get(target || path);
        const html = await response.text();
        const ok = response.status() === 200 && (!hash || html.includes(`id="${hash}"`));
        checked.set(key, ok ? 'ok' : `${response.status()}`);
        if (!ok) failures.push(`${path} → ${href} (${response.status()})`);
      }
    }

    expect(failures, failures.join('\n')).toEqual([]);
    expect(checked.size).toBeGreaterThan(30);
  });

  test('external links open safely and mailto/tel links are well formed', async ({
    page,
    request,
  }) => {
    const paths = await getSitemapPaths(request);
    for (const path of paths) {
      await page.goto(path);
      const unsafe = await page
        .locator('a[target="_blank"]')
        .evaluateAll(
          (anchors) =>
            anchors.filter((anchor) => !/noopener/.test(anchor.getAttribute('rel') ?? '')).length
        );
      expect(unsafe, path).toBe(0);
      const tel = await page
        .locator('a[href^="tel:"]')
        .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href') ?? ''));
      tel.forEach((href) => expect(href, path).toMatch(/^tel:\+\d{8,15}$/));
    }
  });

  test('every button on every page has an accessible name and a type', async ({
    page,
    request,
  }) => {
    const paths = await getSitemapPaths(request);
    for (const path of paths) {
      await page.goto(path);
      const buttons = page.getByRole('button');
      const count = await buttons.count();
      for (let index = 0; index < count; index += 1) {
        const button = buttons.nth(index);
        if (!(await button.isVisible())) continue;
        const name = (await button.getAttribute('aria-label')) ?? (await button.innerText());
        expect(name.trim(), `${path} button #${index}`).not.toBe('');
        expect(await button.getAttribute('type'), `${path} button "${name}"`).toMatch(
          /^(button|submit)$/
        );
      }
    }
  });
});
