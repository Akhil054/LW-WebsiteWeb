import type { Feature, PageHeroConfig, ProcessStep, SectionCopy } from '@/types/page';
import type { PageSeo } from '@/types/seo';
import { ROUTES } from '@/constants/routeConstants';

export interface LeadershipRole {
  name: string;
  role: string;
  initials: string;
  isDemo: boolean;
}

export const ABOUT_PAGE = {
  seo: {
    title: 'About Our Product IT Company',
    description:
      'Learn about Lead Wisdom Solutions, a product-based IT company in Bengaluru and Paris: our vision, values, product expertise and leadership team.',
    path: ROUTES.ABOUT,
  } satisfies PageSeo,
  hero: {
    eyebrow: 'About Us',
    title: 'A Product-Based Technology Company',
    subtitle:
      'We design, develop and deliver scalable digital products and customized technology solutions that help businesses transform, innovate and grow.',
  } satisfies PageHeroConfig,
  intro: {
    title: 'Products And Solutions Built Around Real Business Needs',
    paragraphs: [
      'Lead Wisdom Solutions is a product-based IT company with offices in Bengaluru and Paris. We build our own digital products and create customized technology solutions for businesses of every size.',
      'Our teams combine product thinking, engineering and design to take ideas from first requirement to a scalable product, and to support it long after launch.',
    ],
  },
  visionMissionCopy: {
    title: 'What Guides Us',
    isDemo: true,
  },
  visionMission: [
    {
      title: 'Our Vision',
      description:
        'To be a trusted technology company whose products and solutions help businesses work smarter and grow with confidence.',
      icon: 'lightbulb',
    },
    {
      title: 'Our Mission',
      description:
        'To design and deliver reliable, scalable and user-friendly digital products, with full ownership from idea to long-term support.',
      icon: 'target',
    },
  ] satisfies Feature[],
  values: {
    title: 'Our Core Values',
    items: [
      {
        title: 'Innovation',
        description: 'We look for better ways to solve problems with technology.',
        icon: 'lightbulb',
      },
      {
        title: 'Ownership',
        description: 'We take responsibility for outcomes, not just tasks.',
        icon: 'badgeCheck',
      },
      {
        title: 'Quality',
        description: 'We build software that is tested, secure and maintainable.',
        icon: 'shieldCheck',
      },
      {
        title: 'Transparency',
        description: 'We communicate openly about progress, risks and decisions.',
        icon: 'eye',
      },
      {
        title: 'Customer Success',
        description: 'We measure our work by the value it creates for customers.',
        icon: 'handshake',
      },
      {
        title: 'Continuous Learning',
        description: 'We keep improving our skills, tools and processes.',
        icon: 'graduationCap',
      },
    ] satisfies Feature[],
  },
  expertise: {
    title: 'Product Development Expertise',
    intro: 'A proven path from first idea to a product that scales.',
    steps: [
      {
        title: 'Requirement analysis',
        description: 'We clarify goals, users and priorities before anything is built.',
      },
      {
        title: 'Architecture',
        description: 'We plan a secure, scalable foundation for the product.',
      },
      {
        title: 'MVP',
        description: 'We release a focused first version to validate the idea quickly.',
      },
      {
        title: 'Scale',
        description: 'We extend, optimise and support the product as usage grows.',
      },
    ] satisfies ProcessStep[],
  },
  capabilities: {
    title: 'Modern Technology, Applied Pragmatically',
    paragraphs: [
      'We work across web, mobile, cloud, data and AI, choosing proven technologies that fit each product and team.',
      'Our engineering stack spans React, Next.js, Flutter, Node.js, Spring Boot, PostgreSQL, Docker, AWS, Azure, Google Cloud and modern payment and mapping APIs.',
    ],
    cta: { label: 'Technology & Collaboration Ecosystem', icon: 'arrowRight' },
  },
  industries: {
    title: 'Industries We Serve',
    intro: 'Where our digital products and engineering teams have the most hands-on experience.',
    viewAll: { label: 'Explore industry solutions', href: ROUTES.INDUSTRIES },
  },
  leadership: {
    title: 'Leadership Team',
    intro: 'Leadership profiles will be published soon.',
    isDemo: true,
  },
  leadershipRoles: [
    { name: 'Name to be confirmed', role: 'CEO & Founder', initials: 'CEO', isDemo: true },
    { name: 'Name to be confirmed', role: 'CTO', initials: 'CTO', isDemo: true },
    { name: 'Name to be confirmed', role: 'Head of Product', initials: 'HP', isDemo: true },
    { name: 'Name to be confirmed', role: 'Head of Delivery', initials: 'HD', isDemo: true },
  ] satisfies LeadershipRole[],
  objectives: {
    title: 'What We Are Working Towards',
    intro: 'Draft objectives (demo content), to be confirmed.',
    isDemo: true,
    items: [
      'Grow a portfolio of scalable digital products for high-demand industries',
      'Deliver customized solutions that solve clearly defined business problems',
      'Build long-term relationships with every customer we serve',
      'Apply AI and automation where they create measurable business value',
    ],
  },
  commitment: {
    title: 'Committed To Innovation And Customer Satisfaction',
    paragraphs: [
      'We invest continuously in new technologies, better engineering practices and our people, so our products and solutions keep improving.',
      'Every engagement is built on clear communication, reliable delivery and support that continues after launch.',
    ],
  },
  offices: {
    title: 'Where To Find Us',
  } satisfies SectionCopy,
} as const;
