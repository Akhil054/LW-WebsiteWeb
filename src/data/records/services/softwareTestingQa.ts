import type { Service } from '@/types/service';
import { DELIVERY_PROCESS } from './deliveryProcess';

export const SOFTWARE_TESTING_QA: Service = {
  urlId: 'software-testing-qa',
  name: 'Software Testing & QA',
  icon: 'bug',
  isDemo: false,
  tagline: 'Quality built in, not bolted on.',
  summary:
    'Functional, automation, API, performance and end-to-end testing that helps you release with confidence.',
  intro: 'Our QA engineers test early and often, so issues are found before your users find them.',
  seoDescription:
    'Software testing and QA services: functional, automation, API, performance and end-to-end testing that helps teams release reliable software with confidence.',
  relatedServices: [
    'custom-product-development',
    'web-application-development',
    'mobile-application-development',
  ],
  sections: [
    {
      kind: 'featureGrid',
      id: 'what-we-offer',
      title: 'Software Testing & QA Services',
      columns: 3,
      items: [
        {
          title: 'Functional testing',
          description: 'Checking every feature against its requirements.',
          icon: 'clipboardCheck',
        },
        {
          title: 'Automation testing',
          description: 'Automated regression suites that run on every change.',
          icon: 'refresh',
        },
        {
          title: 'API testing',
          description: 'Validating APIs for correctness, security and contracts.',
          icon: 'network',
        },
        {
          title: 'Performance testing',
          description: 'Load and stress tests that show how the system behaves at scale.',
          icon: 'gauge',
        },
        {
          title: 'End-to-end validation',
          description: 'Complete user journeys tested across systems and devices.',
          icon: 'circleCheck',
        },
      ],
    },
    DELIVERY_PROCESS,
  ],
};
