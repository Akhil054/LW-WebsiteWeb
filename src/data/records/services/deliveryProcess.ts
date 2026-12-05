import type { ServiceSection } from '@/types/service';

export const DELIVERY_PROCESS: ServiceSection = {
  kind: 'process',
  id: 'how-we-deliver',
  title: 'How We Deliver',
  intro: 'A clear, collaborative process from first conversation to long-term support.',
  steps: [
    {
      title: 'Understand',
      description: 'We agree on goals, users, scope and priorities with your team.',
    },
    {
      title: 'Design & build',
      description: 'Short, demo-driven iterations with a shared backlog and regular reviews.',
    },
    {
      title: 'Launch & support',
      description: 'Release with monitoring in place, then improve based on real usage.',
    },
  ],
};
