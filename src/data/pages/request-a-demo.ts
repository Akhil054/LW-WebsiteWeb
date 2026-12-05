import type { PageHeroConfig, SectionCopy } from '@/types/page';
import type { PageSeo } from '@/types/seo';
import { ROUTES } from '@/constants/routeConstants';

export const REQUEST_DEMO_PAGE = {
  seo: {
    title: 'Request a Product Demo',
    description:
      'Request a product demo from Lead Wisdom Solutions. See our platforms and services and learn how they can be customized for your business needs.',
    path: ROUTES.REQUEST_DEMO,
  } satisfies PageSeo,
  hero: {
    eyebrow: 'Request a Demo',
    title: 'See Our Products And Solutions In Action',
    subtitle:
      'Tell us what you are looking for and we will walk you through the product or service that fits your needs.',
  } satisfies PageHeroConfig,
  value: {
    title: 'What to expect',
    items: [
      'A short conversation about your business goals and challenges',
      'A walkthrough of the relevant product or service',
      'Ideas on how the solution could be customised for you',
      'A clear outline of next steps, with no obligation',
    ],
  },
  form: {
    title: 'Book your demo',
    intro: 'Fields marked with an asterisk (*) are required.',
  } satisfies SectionCopy,
} as const;
