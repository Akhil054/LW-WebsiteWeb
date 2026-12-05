import type { Service } from '@/types/service';
import { DELIVERY_PROCESS } from './deliveryProcess';

export const MAINTENANCE_TECHNICAL_SUPPORT: Service = {
  urlId: 'maintenance-technical-support',
  name: 'Maintenance & Technical Support',
  icon: 'headset',
  isDemo: false,
  tagline: 'Keeping your software healthy after launch.',
  summary:
    'Ongoing maintenance, production support, bug fixes, enhancements and performance optimisation.',
  intro:
    'We look after your applications after go-live, keeping them secure, stable and improving over time.',
  seoDescription:
    'Software maintenance and technical support: production support, bug fixes and enhancements and performance optimisation to keep applications secure and stable.',
  relatedServices: ['cloud-devops', 'software-testing-qa', 'custom-product-development'],
  sections: [
    {
      kind: 'featureGrid',
      id: 'what-we-offer',
      title: 'Maintenance & Technical Support Services',
      columns: 4,
      items: [
        {
          title: 'Maintenance',
          description: 'Regular updates, security patches and dependency upgrades.',
          icon: 'wrench',
        },
        {
          title: 'Production support',
          description: 'Monitoring and responsive support for live systems.',
          icon: 'headset',
        },
        {
          title: 'Bug fixes and enhancements',
          description: 'Fixing issues and adding improvements in planned releases.',
          icon: 'bug',
        },
        {
          title: 'Performance optimization',
          description: 'Finding and removing bottlenecks to keep systems fast.',
          icon: 'zap',
        },
      ],
    },
    DELIVERY_PROCESS,
  ],
};
