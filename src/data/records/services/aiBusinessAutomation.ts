import type { Service } from '@/types/service';
import { DELIVERY_PROCESS } from './deliveryProcess';

export const AI_BUSINESS_AUTOMATION: Service = {
  urlId: 'ai-business-automation',
  name: 'AI & Business Automation',
  icon: 'bot',
  isDemo: false,
  tagline: 'Practical AI that removes repetitive work.',
  summary:
    'AI-powered applications, workflow automation, AI agents and process optimisation that save time and reduce errors.',
  intro:
    'We apply AI and automation where it delivers clear business value, keeping people in control of important decisions.',
  seoDescription:
    'AI and business automation services: AI-powered applications, workflow automation, AI agent development and process optimisation for growing businesses.',
  relatedServices: ['custom-product-development', 'cloud-devops', 'web-application-development'],
  sections: [
    {
      kind: 'featureGrid',
      id: 'what-we-offer',
      title: 'AI & Business Automation Services',
      columns: 4,
      items: [
        {
          title: 'AI-powered apps',
          description:
            'Applications with built-in AI features such as search, extraction and assistants.',
          icon: 'sparkles',
        },
        {
          title: 'Workflow automation',
          description: 'Automated multi-step processes across your business systems.',
          icon: 'workflow',
        },
        {
          title: 'AI agent development',
          description: 'Task-focused AI agents that work alongside your teams.',
          icon: 'bot',
        },
        {
          title: 'Process optimization',
          description: 'Analysing and redesigning processes before automating them.',
          icon: 'target',
        },
      ],
    },
    DELIVERY_PROCESS,
  ],
};
