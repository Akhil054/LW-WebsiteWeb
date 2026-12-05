import type { PageHeroConfig, SectionCopy } from '@/types/page';
import type { PageSeo } from '@/types/seo';
import { ROUTES } from '@/constants/routeConstants';

export const INDUSTRIES_PAGE = {
  seo: {
    title: 'Industry Technology Solutions',
    description:
      'Technology solutions for automotive, logistics, retail, hospitality, real estate, healthcare, education, enterprises and start-ups from Lead Wisdom Solutions.',
    path: ROUTES.INDUSTRIES,
  } satisfies PageSeo,
  hero: {
    eyebrow: 'Industries',
    title: 'Technology Solutions For Every Industry',
    subtitle:
      'We adapt our products and services to the workflows, users and rules of each industry we serve.',
  } satisfies PageHeroConfig,
  list: {
    title: 'Industries Served',
    intro: 'Each industry lists the products and services most relevant to it.',
  } satisfies SectionCopy,
  productsLabel: 'Relevant products',
  servicesLabel: 'Relevant services',
} as const;
