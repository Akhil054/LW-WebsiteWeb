import { HOME_PAGE } from './home';
import { ABOUT_PAGE } from './about';
import { PRODUCTS_PAGE } from './products';
import { SERVICES_PAGE } from './services';
import { INDUSTRIES_PAGE } from './industries';
import { TECHNOLOGY_ECOSYSTEM_PAGE } from './technology-ecosystem';
import { CUSTOMERS_PAGE } from './customers';
import { CAREERS_PAGE } from './careers';
import { CONTACT_US_PAGE } from './contact-us';
import { REQUEST_DEMO_PAGE } from './request-a-demo';
import { PRIVACY_POLICY_PAGE } from './privacy-policy';
import { TERMS_AND_CONDITIONS_PAGE } from './terms-and-conditions';
import { NOT_FOUND_PAGE } from './not-found';

export const PAGE_SEO = {
  home: HOME_PAGE.seo,
  about: ABOUT_PAGE.seo,
  products: PRODUCTS_PAGE.seo,
  services: SERVICES_PAGE.seo,
  industries: INDUSTRIES_PAGE.seo,
  technologyEcosystem: TECHNOLOGY_ECOSYSTEM_PAGE.seo,
  customers: CUSTOMERS_PAGE.seo,
  careers: CAREERS_PAGE.seo,
  contact: CONTACT_US_PAGE.seo,
  requestDemo: REQUEST_DEMO_PAGE.seo,
  privacyPolicy: PRIVACY_POLICY_PAGE.seo,
  termsAndConditions: TERMS_AND_CONDITIONS_PAGE.seo,
  notFound: NOT_FOUND_PAGE.seo,
} as const;
