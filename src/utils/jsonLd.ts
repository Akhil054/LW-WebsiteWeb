import type { BreadcrumbItem } from '@/components/ui/Breadcrumbs';
import type { Product } from '@/types/product';
import type { Service } from '@/types/service';
import { SITE } from '@/config/site';
import { ROUTE_BUILDERS } from '@/constants/routeConstants';
import { absoluteUrl } from './seo';
import { COMPANY } from '@/data/common/company';

export type JsonLdData = Record<string, unknown>;

const ORGANIZATION_ID = `${SITE.url}/#organization`;

export const organizationJsonLd = (): JsonLdData => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: COMPANY.brandName,
  legalName: COMPANY.legalName,
  alternateName: COMPANY.shortName,
  url: SITE.url,
  logo: absoluteUrl(SITE.logo.src),
  email: COMPANY.email,
  description: COMPANY.tagline,
  address: COMPANY.offices.map((office) => ({ '@type': 'PostalAddress', ...office.postal })),
  contactPoint: COMPANY.offices.map((office) => ({
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: office.phoneHref.replace('tel:', ''),
    email: COMPANY.email,
    areaServed: 'Worldwide',
    availableLanguage: ['English'],
  })),
  sameAs: COMPANY.social.filter((link) => link.url).map((link) => link.url),
});

export const breadcrumbJsonLd = (items: BreadcrumbItem[]): JsonLdData => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.label,
    item: absoluteUrl(item.href),
  })),
});

export const serviceJsonLd = (service: Service): JsonLdData => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.name,
  description: service.seoDescription,
  serviceType: service.name,
  url: absoluteUrl(ROUTE_BUILDERS.service(service.urlId)),
  provider: { '@id': ORGANIZATION_ID },
  areaServed: 'Worldwide',
});

export const productJsonLd = (product: Product): JsonLdData => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  description: product.seoDescription,
  category: product.category,
  url: absoluteUrl(ROUTE_BUILDERS.product(product.urlId)),
  brand: { '@type': 'Brand', name: COMPANY.brandName },
  manufacturer: { '@id': ORGANIZATION_ID },
});
