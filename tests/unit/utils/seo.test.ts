import { existsSync } from 'node:fs';
import path from 'node:path';
import { SITE } from '@/config/site';
import { breadcrumbJsonLd, organizationJsonLd, productJsonLd, serviceJsonLd } from '@/utils/jsonLd';
import { absoluteUrl, buildMetadata } from '@/utils/seo';
import { PAGE_SEO } from '@/data/pages';
import { ECOSYSTEM_HOME_IDS, HERO_ORBIT_IDS, HOME_PAGE } from '@/data/pages/home';
import { TECHNOLOGY_ECOSYSTEM_PAGE } from '@/data/pages/technology-ecosystem';
import { ECOSYSTEM_ITEMS, getEcosystemItemsByIds } from '@/data/records/ecosystem';
import { INDUSTRIES } from '@/data/records/industries';
import { PRODUCTS } from '@/data/records/products';
import { OLD_SERVICE_URLS_TO_REDIRECT, SERVICES } from '@/data/records/services';

describe('buildMetadata', () => {
  it('uses the title template, canonical, Open Graph and Twitter card', () => {
    const metadata = buildMetadata(PAGE_SEO.about);
    expect(metadata.title).toBe(PAGE_SEO.about.title);
    expect(metadata.alternates).toEqual({ canonical: '/about' });
    expect(metadata.openGraph).toMatchObject({
      title: `${PAGE_SEO.about.title} | Lead Wisdom Solutions`,
      url: '/about',
      images: [expect.objectContaining({ url: '/opengraph-image', width: 1200, height: 630 })],
    });
    expect(metadata.twitter).toMatchObject({ card: 'summary_large_image' });
  });

  it('supports an absolute title for the home page', () => {
    expect(buildMetadata(PAGE_SEO.home).title).toEqual({ absolute: PAGE_SEO.home.title });
  });

  it('gives every page a unique title and a description under 200 characters', () => {
    const pages = Object.values(PAGE_SEO);
    expect(new Set(pages.map((page) => page.title)).size).toBe(pages.length);
    pages.forEach((page) => expect(page.description.length).toBeLessThanOrEqual(200));
  });

  it('keeps rendered titles ≤60 and descriptions 140–160 characters', () => {
    Object.entries(PAGE_SEO)
      .filter(([key]) => key !== 'notFound')
      .forEach(([, page]) => {
        const rendered =
          'absoluteTitle' in page && page.absoluteTitle
            ? page.title
            : SITE.titleTemplate.replace('%s', page.title);
        expect(rendered.length).toBeLessThanOrEqual(60);
        expect(page.description.length).toBeGreaterThanOrEqual(140);
        expect(page.description.length).toBeLessThanOrEqual(160);
      });
  });
});

describe('JSON-LD builders', () => {
  it('builds an Organization with both offices', () => {
    const org = organizationJsonLd();
    expect(org).toMatchObject({ '@type': 'Organization', email: 'contact@leadwisdoms.com' });
    expect(org.address).toHaveLength(2);
  });

  it('builds absolute breadcrumb URLs with positions', () => {
    expect(
      breadcrumbJsonLd([
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
      ])
    ).toMatchObject({
      itemListElement: [
        { position: 1, item: absoluteUrl('/') },
        { position: 2, item: `${SITE.url}/services` },
      ],
    });
  });

  it('builds Service and Product entities', () => {
    expect(serviceJsonLd(SERVICES[0]!)).toMatchObject({ '@type': 'Service' });
    expect(productJsonLd(PRODUCTS[0]!)).toMatchObject({ '@type': 'Product' });
  });
});

describe('content integrity', () => {
  it('lists exactly the eight real services', () => {
    expect(SERVICES.map((service) => service.urlId)).toEqual([
      'custom-product-development',
      'web-application-development',
      'mobile-application-development',
      'cloud-devops',
      'ai-business-automation',
      'software-testing-qa',
      'ui-ux-design',
      'maintenance-technical-support',
    ]);
    expect(SERVICES.every((service) => !service.isDemo)).toBe(true);
  });

  it('does not reuse any retired marketing-service slug', () => {
    const slugs = new Set(SERVICES.map((service) => service.urlId));
    OLD_SERVICE_URLS_TO_REDIRECT.forEach((slug) => expect(slugs.has(slug)).toBe(false));
  });

  it('lists five products, each with an audience, a short tagline and 2–3 screens', () => {
    expect(PRODUCTS.map((product) => product.urlId)).toEqual([
      'mobility-management-platform',
      'society-management-system',
      'business-management-platform',
      'smart-analytics-platform',
      'ai-automation-platform',
    ]);
    PRODUCTS.forEach((product) => {
      expect(product.isDemo).toBe(true);
      expect(['B2B', 'B2C', 'B2B + B2C']).toContain(product.audience);
      expect(product.tagline.split(/\s+/).length).toBeLessThanOrEqual(15);
      expect(product.screens.length).toBeGreaterThanOrEqual(2);
      expect(product.screens.length).toBeLessThanOrEqual(3);
      expect(product.keyFeatures.length).toBeGreaterThanOrEqual(5);
      expect(product.keyFeatures.length).toBeLessThanOrEqual(6);
      expect(product.benefits.length).toBeGreaterThanOrEqual(3);
      expect(product.benefits.length).toBeLessThanOrEqual(4);
    });
  });

  it('marks every ecosystem item as demo', () => {
    expect(ECOSYSTEM_ITEMS).toHaveLength(19);
    expect(ECOSYSTEM_ITEMS.every((item) => item.isDemo)).toBe(true);
  });

  it('never describes the technologies as partners or certifications', () => {
    const text = JSON.stringify([ECOSYSTEM_ITEMS, TECHNOLOGY_ECOSYSTEM_PAGE, HOME_PAGE]);
    expect(text).not.toMatch(/partner|certified/i);
  });

  it('has a local file for every technology logo, and 12 logos on the home wall', () => {
    ECOSYSTEM_ITEMS.forEach((item) => {
      if (item.logo) expect(existsSync(path.join(process.cwd(), 'public', item.logo))).toBe(true);
    });
    expect(getEcosystemItemsByIds(ECOSYSTEM_HOME_IDS)).toHaveLength(12);
    const orbitIds = [...HERO_ORBIT_IDS.inner, ...HERO_ORBIT_IDS.outer];
    expect(getEcosystemItemsByIds(orbitIds).filter((item) => item.logo)).toHaveLength(10);
  });

  it('shows no sample / placeholder / concept labels in site copy', () => {
    const text = JSON.stringify([HOME_PAGE, PRODUCTS, TECHNOLOGY_ECOSYSTEM_PAGE]);
    expect(text).not.toMatch(/sample|placeholder|concept|illustrative/i);
  });

  it('lists exactly eight industries', () => {
    expect(INDUSTRIES).toHaveLength(8);
  });

  it('only references existing products and services', () => {
    const serviceSlugs = new Set(SERVICES.map((service) => service.urlId));
    const productSlugs = new Set(PRODUCTS.map((product) => product.urlId));
    [
      ...[...SERVICES, ...PRODUCTS].flatMap((item) => item.relatedServices),
      ...INDUSTRIES.flatMap((industry) => industry.relevantServices),
    ].forEach((slug) => expect(serviceSlugs.has(slug)).toBe(true));
    INDUSTRIES.flatMap((industry) => industry.relevantProducts).forEach((slug) =>
      expect(productSlugs.has(slug)).toBe(true)
    );
  });
});
