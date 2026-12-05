import type { PageHeroConfig, SectionCopy } from '@/types/page';
import type { PageSeo } from '@/types/seo';
import { ROUTES } from '@/constants/routeConstants';

export const TECHNOLOGY_ECOSYSTEM_PAGE = {
  seo: {
    title: 'Technology & Collaboration Ecosystem',
    description:
      'The frameworks, cloud platforms and business integrations, such as payments and maps, that Lead Wisdom Solutions builds all its products with.',
    path: ROUTES.TECHNOLOGY_ECOSYSTEM,
  } satisfies PageSeo,
  hero: {
    eyebrow: 'Technology & Ecosystem',
    title: 'Technology & Collaboration Ecosystem',
    subtitle:
      'The frameworks, cloud platforms and third-party services our products are built on and integrate with.',
  } satisfies PageHeroConfig,
  list: {
    title: 'Technologies and integrations',
    intro: 'The platforms we build and run software on, and the services our solutions connect to.',
  } satisfies SectionCopy,
  trademarkNote: 'Product names and logos are trademarks of their respective owners.',
} as const;
