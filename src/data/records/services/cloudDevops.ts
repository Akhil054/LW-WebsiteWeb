import type { Service } from '@/types/service';
import { DELIVERY_PROCESS } from './deliveryProcess';

export const CLOUD_DEVOPS: Service = {
  urlId: 'cloud-devops',
  name: 'Cloud & DevOps',
  icon: 'cloud',
  isDemo: false,
  tagline: 'Reliable infrastructure and automated releases.',
  summary:
    'AWS solutions, infrastructure management, CI/CD pipelines, deployment and monitoring for dependable releases.',
  intro:
    'We help teams ship more often with less risk by automating builds, tests and deployments on well-managed cloud infrastructure.',
  seoDescription:
    'Cloud and DevOps services: AWS solutions, infrastructure management, CI/CD pipelines, deployment and monitoring for secure, reliable and scalable software.',
  relatedServices: [
    'custom-product-development',
    'maintenance-technical-support',
    'software-testing-qa',
  ],
  sections: [
    {
      kind: 'featureGrid',
      id: 'what-we-offer',
      title: 'Cloud & DevOps Services',
      columns: 4,
      items: [
        {
          title: 'AWS solutions',
          description: 'Cloud architecture and services on AWS, sized for your workload.',
          icon: 'cloud',
        },
        {
          title: 'Infrastructure management',
          description: 'Secure, cost-aware infrastructure defined as code.',
          icon: 'server',
        },
        {
          title: 'CI/CD',
          description: 'Automated build, test and release pipelines.',
          icon: 'gitBranch',
        },
        {
          title: 'Deployment and monitoring',
          description: 'Safe deployments with logging, metrics and alerts.',
          icon: 'gauge',
        },
      ],
    },
    DELIVERY_PROCESS,
  ],
};
