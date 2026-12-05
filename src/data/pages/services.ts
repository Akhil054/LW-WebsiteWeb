import type { PageHeroConfig, SectionCopy } from '@/types/page';
import type { PageSeo } from '@/types/seo';
import { ROUTES } from '@/constants/routeConstants';

export const SERVICES_PAGE = {
  seo: {
    title: 'IT & Software Development Services',
    description:
      'Software development services: custom products, web and mobile apps, cloud and DevOps, AI automation, testing and QA, UI/UX design and technical support.',
    path: ROUTES.SERVICES,
  } satisfies PageSeo,
  hero: {
    eyebrow: 'Services',
    title: 'Technology Services From Idea To Long-Term Support',
    subtitle:
      'Product development, web and mobile apps, cloud, AI automation, testing, design and support, delivered by one accountable team.',
  } satisfies PageHeroConfig,
  list: {
    title: 'Our Services',
    intro: 'Eight core services that cover the full product lifecycle.',
  } satisfies SectionCopy,
  relatedTitle: 'Related services',
  breadcrumbLabel: 'Services',
} as const;
