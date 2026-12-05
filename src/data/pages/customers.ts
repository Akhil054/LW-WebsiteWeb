import type { PageHeroConfig, SectionCopy } from '@/types/page';
import type { PageSeo } from '@/types/seo';
import { ROUTES } from '@/constants/routeConstants';

export const CUSTOMERS_PAGE = {
  seo: {
    title: 'Customer Portfolio',
    description:
      'How Lead Wisdom Solutions products support mobility operators, housing societies, retailers and enterprise automation teams in their daily work.',
    path: ROUTES.CUSTOMERS,
  } satisfies PageSeo,
  hero: {
    eyebrow: 'Our Customers',
    title: 'Customer Portfolio',
    subtitle:
      'Mobility operators, housing societies, retailers and enterprises running day-to-day work on our products.',
  } satisfies PageHeroConfig,
  list: {
    title: 'Customer portfolio',
    intro: 'The teams running on our products, and what changed for them.',
  } satisfies SectionCopy,
  emptyMessage: 'Customer stories are on their way. Contact us to hear how teams use our products.',
  labels: {
    caseStudy: 'View case study',
    caseStudyAria: (name: string) => `View case study for ${name}`,
  },
  caseStudyPage: {
    eyebrow: 'Case study',
    breadcrumbLabel: 'Our Customers',
    factsTitle: 'At a glance',
    industryLabel: 'Industry',
    productLabel: 'Product used',
    outcomeLabel: 'Outcome',
    challengeTitle: 'The challenge',
    deliveredTitle: 'What we delivered',
    resultsTitle: 'The results',
    seoDescription: (name: string, product: string) =>
      `How ${name} uses the ${product} from Lead Wisdom Solutions: the challenge, what we delivered and the results.`,
  },
} as const;
