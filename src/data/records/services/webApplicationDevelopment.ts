import type { Service } from '@/types/service';
import { DELIVERY_PROCESS } from './deliveryProcess';

export const WEB_APPLICATION_DEVELOPMENT: Service = {
  urlId: 'web-application-development',
  name: 'Web Application Development',
  icon: 'laptop',
  isDemo: false,
  tagline: 'Fast, secure web applications for every business need.',
  summary:
    'Corporate websites, enterprise web apps, e-commerce and admin portals built for performance, security and scale.',
  intro:
    'We build responsive, accessible web applications that are fast to load, easy to use and simple to maintain.',
  seoDescription:
    'Web application development for corporate websites, enterprise web apps, e-commerce stores and admin portals that are fast, secure and built to scale.',
  relatedServices: ['custom-product-development', 'ui-ux-design', 'software-testing-qa'],
  sections: [
    {
      kind: 'featureGrid',
      id: 'what-we-offer',
      title: 'Web Application Development Services',
      columns: 4,
      items: [
        {
          title: 'Corporate websites',
          description: 'Fast, search-friendly websites that present your business clearly.',
          icon: 'globe',
        },
        {
          title: 'Enterprise web apps',
          description: 'Secure, role-based applications for internal and customer use.',
          icon: 'building',
        },
        {
          title: 'E-commerce',
          description: 'Online stores with catalogues, carts, payments and order management.',
          icon: 'shoppingCart',
        },
        {
          title: 'Admin and operational portals',
          description: 'Dashboards and back-office tools for day-to-day operations.',
          icon: 'layoutDashboard',
        },
      ],
    },
    DELIVERY_PROCESS,
  ],
};
