import type { Service } from '@/types/service';
import { DELIVERY_PROCESS } from './deliveryProcess';

export const MOBILE_APPLICATION_DEVELOPMENT: Service = {
  urlId: 'mobile-application-development',
  name: 'Mobile Application Development',
  icon: 'smartphone',
  isDemo: false,
  tagline: 'Native and cross-platform apps for Android and iOS.',
  summary: 'Android, iOS and cross-platform mobile apps that are fast, reliable and easy to use.',
  intro:
    'We design and build mobile apps that customers and teams enjoy using, from consumer apps to field-operations tools.',
  seoDescription:
    'Mobile application development for Android, iOS and cross-platform apps with Flutter and React Native. Reliable, easy-to-use apps built for scale.',
  relatedServices: ['ui-ux-design', 'web-application-development', 'software-testing-qa'],
  sections: [
    {
      kind: 'featureGrid',
      id: 'what-we-offer',
      title: 'Mobile Application Development Services',
      columns: 3,
      items: [
        {
          title: 'Android',
          description: 'Native Android apps built for performance across devices.',
          icon: 'smartphone',
        },
        {
          title: 'iOS',
          description: 'Native iOS apps that follow Apple design guidelines.',
          icon: 'smartphone',
        },
        {
          title: 'Cross-platform',
          description: 'One codebase for Android and iOS with Flutter or React Native.',
          icon: 'monitorSmartphone',
        },
      ],
    },
    DELIVERY_PROCESS,
  ],
};
