import type { Service } from '@/types/service';
import { DELIVERY_PROCESS } from './deliveryProcess';

export const CUSTOM_PRODUCT_DEVELOPMENT: Service = {
  urlId: 'custom-product-development',
  name: 'Custom Product Development',
  icon: 'rocket',
  isDemo: false,
  tagline: 'From idea to a scalable, well-built product.',
  summary:
    'End-to-end product development, from requirement analysis and architecture to MVP, full build and modernisation.',
  intro:
    'We turn business ideas into reliable digital products, taking ownership from the first requirement workshop to launch and beyond.',
  seoDescription:
    'Custom product development from requirement analysis and architecture to MVP and full build. Lead Wisdom Solutions builds scalable digital products.',
  relatedServices: ['web-application-development', 'ui-ux-design', 'cloud-devops'],
  sections: [
    {
      kind: 'featureGrid',
      id: 'what-we-offer',
      title: 'Custom Product Development Services',
      columns: 3,
      items: [
        {
          title: 'Requirement analysis',
          description: 'Workshops that turn business goals into clear, prioritised requirements.',
          icon: 'search',
        },
        {
          title: 'Architecture and design',
          description:
            'Scalable, secure system architecture planned before the first line of code.',
          icon: 'layers',
        },
        {
          title: 'MVP development',
          description: 'A focused first version that lets you validate the idea quickly.',
          icon: 'rocket',
        },
        {
          title: 'End-to-end development',
          description: 'Full product build across web, mobile, backend and cloud.',
          icon: 'code',
        },
        {
          title: 'Modernization and enhancement',
          description: 'Upgrading legacy products with modern technology and new features.',
          icon: 'refresh',
        },
      ],
    },
    DELIVERY_PROCESS,
  ],
};
