import type { Industry } from '@/types/industry';

export const INDUSTRIES: Industry[] = [
  {
    urlId: 'automotive-mobility',
    name: 'Automotive & Mobility',
    icon: 'car',
    isDemo: false,
    summary:
      'Booking, fleet and service platforms for rental companies, fleet operators and mobility start-ups.',
    relevantProducts: ['mobility-management-platform'],
    relevantServices: ['custom-product-development', 'mobile-application-development'],
  },
  {
    urlId: 'logistics-transportation',
    name: 'Logistics & Transportation',
    icon: 'truck',
    isDemo: false,
    summary:
      'Tracking, dispatch and workflow automation that keep goods and vehicles moving on schedule.',
    relevantProducts: ['mobility-management-platform', 'ai-automation-platform'],
    relevantServices: ['ai-business-automation', 'cloud-devops'],
  },
  {
    urlId: 'ecommerce-retail',
    name: 'E-commerce & Retail',
    icon: 'shoppingCart',
    isDemo: false,
    summary:
      'Online stores, inventory and order management, and analytics for retailers of every size.',
    relevantProducts: ['business-management-platform', 'smart-analytics-platform'],
    relevantServices: ['web-application-development', 'ui-ux-design'],
  },
  {
    urlId: 'food-hospitality',
    name: 'Food & Hospitality',
    icon: 'utensils',
    isDemo: false,
    summary:
      'Ordering, payments and operations tools for restaurants, cloud kitchens and hospitality businesses.',
    relevantProducts: ['business-management-platform'],
    relevantServices: ['mobile-application-development', 'web-application-development'],
  },
  {
    urlId: 'real-estate-housing',
    name: 'Real Estate & Housing',
    icon: 'house',
    isDemo: false,
    summary:
      'Society management, resident apps and property operations platforms for residential communities.',
    relevantProducts: ['society-management-system'],
    relevantServices: ['mobile-application-development', 'maintenance-technical-support'],
  },
  {
    urlId: 'healthcare',
    name: 'Healthcare',
    icon: 'heartPulse',
    isDemo: false,
    summary:
      'Secure, reliable applications for patient engagement, scheduling and operational reporting.',
    relevantProducts: ['smart-analytics-platform', 'ai-automation-platform'],
    relevantServices: ['custom-product-development', 'software-testing-qa'],
  },
  {
    urlId: 'education',
    name: 'Education',
    icon: 'graduationCap',
    isDemo: false,
    summary:
      'Learning portals, administration systems and mobile apps for schools, colleges and ed-tech teams.',
    relevantProducts: ['business-management-platform'],
    relevantServices: ['web-application-development', 'ui-ux-design'],
  },
  {
    urlId: 'enterprise-startups',
    name: 'Enterprise & Startups',
    icon: 'rocket',
    isDemo: false,
    summary:
      'MVPs for start-ups and scalable, modernised platforms and automation for established enterprises.',
    relevantProducts: ['ai-automation-platform', 'smart-analytics-platform'],
    relevantServices: ['custom-product-development', 'ai-business-automation', 'cloud-devops'],
  },
];

export const getIndustryByUrlId = (urlId: string): Industry | undefined =>
  INDUSTRIES.find((industry) => industry.urlId === urlId);

export const getIndustriesByUrlIds = (urlIds: string[]): Industry[] =>
  urlIds.map(getIndustryByUrlId).filter((industry): industry is Industry => Boolean(industry));
