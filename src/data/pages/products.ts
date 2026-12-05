import type { PageHeroConfig } from '@/types/page';
import type { PageSeo } from '@/types/seo';
import { ROUTES } from '@/constants/routeConstants';

export const PRODUCTS_PAGE = {
  seo: {
    title: 'Digital Products & Platforms',
    description:
      'Digital products from Lead Wisdom Solutions: mobility, society management, business management, analytics and AI automation platforms for teams.',
    path: ROUTES.PRODUCTS,
  } satisfies PageSeo,
  hero: {
    eyebrow: 'Products',
    title: 'Digital Products Built To Scale',
    subtitle:
      'Ready-to-adapt platforms for mobility, residential communities, business operations, analytics and automation. Each one can be customised to the way your business works.',
  } satisfies PageHeroConfig,
  breadcrumbLabel: 'Products',
  listTitle: 'Our Products',
  listIntro: 'Platforms for operations teams, and the customer apps that sit on top of them.',
  sections: {
    overview: 'Overview',
    businessProblem: 'Business problem addressed',
    keyFeatures: 'Key features',
    benefits: 'Business benefits',
    targetCustomers: 'Target customers',
    screens: 'Screenshots',
    screensIntro: 'A look at the main screens.',
    industries: 'Industries served',
    relatedServices: 'Related services',
  },
  demoCta: 'Request a Demo',
  viewProduct: 'View product',
  screenLabel: (name: string, title: string) => `${name} screen: ${title}`,
} as const;
