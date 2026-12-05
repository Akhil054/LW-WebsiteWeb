import type { Service } from '@/types/service';
import { DELIVERY_PROCESS } from './deliveryProcess';

export const UI_UX_DESIGN: Service = {
  urlId: 'ui-ux-design',
  name: 'UI/UX Design',
  icon: 'palette',
  isDemo: false,
  tagline: 'Products that are clear, usable and accessible.',
  summary:
    'Product design, wireframes, prototypes, responsive UI and UX optimisation grounded in real user needs.',
  intro:
    'We design digital products around how people actually work, from early wireframes to polished, accessible interfaces.',
  seoDescription:
    'UI/UX design services: product design, wireframes and prototypes, responsive UI and UX optimisation for clear, accessible and easy-to-use digital products.',
  relatedServices: [
    'custom-product-development',
    'web-application-development',
    'mobile-application-development',
  ],
  sections: [
    {
      kind: 'featureGrid',
      id: 'what-we-offer',
      title: 'UI/UX Design Services',
      columns: 4,
      items: [
        {
          title: 'Product design',
          description: 'End-to-end design of product flows, screens and design systems.',
          icon: 'palette',
        },
        {
          title: 'Wireframes and prototypes',
          description: 'Clickable prototypes to test ideas before development.',
          icon: 'pencilRuler',
        },
        {
          title: 'Responsive UI',
          description: 'Interfaces that work well on desktop, tablet and mobile.',
          icon: 'monitorSmartphone',
        },
        {
          title: 'UX optimization',
          description: 'Improving existing products based on usability findings.',
          icon: 'trendingUp',
        },
      ],
    },
    DELIVERY_PROCESS,
  ],
};
