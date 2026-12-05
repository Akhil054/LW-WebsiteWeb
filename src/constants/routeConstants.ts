export const APPLICATION_SECTION_ID = 'apply';

export const GENERAL_APPLICATION = 'general';

export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  PRODUCTS: '/products',
  SERVICES: '/services',
  INDUSTRIES: '/industries',
  TECHNOLOGY_ECOSYSTEM: '/technology-ecosystem',
  CUSTOMERS: '/customers',
  CAREERS: '/careers',
  CONTACT: '/contact-us',
  REQUEST_DEMO: '/request-a-demo',
  PRIVACY_POLICY: '/privacy-policy',
  TERMS_AND_CONDITIONS: '/terms-and-conditions',
} as const;

export type StaticRoute = (typeof ROUTES)[keyof typeof ROUTES];

export const ROUTE_BUILDERS = {
  product: (slug: string) => `${ROUTES.PRODUCTS}/${slug}`,
  service: (slug: string) => `${ROUTES.SERVICES}/${slug}`,
  caseStudy: (customerSlug: string) => `${ROUTES.CUSTOMERS}/${customerSlug}`,
  productDemo: (slug: string) => `${ROUTES.REQUEST_DEMO}?product=${encodeURIComponent(slug)}`,
  careersApplication: (roleSlug: string) =>
    `${ROUTES.CAREERS}?role=${encodeURIComponent(roleSlug)}#${APPLICATION_SECTION_ID}`,
  anchor: (route: StaticRoute, id: string) => `${route}#${id}`,
} as const;

export const QUERY_PARAMS = {
  PRODUCT: 'product',
  ENQUIRY_TYPE: 'type',
  ROLE: 'role',
} as const;
