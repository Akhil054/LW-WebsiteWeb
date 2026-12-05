import type { CtaLink, DemoFlag, Feature, PageHeroConfig, SectionCopy } from '@/types/page';
import type { EmploymentType, WorkMode } from '@/types/job';
import type { PageSeo } from '@/types/seo';
import { GENERAL_APPLICATION, ROUTES, ROUTE_BUILDERS } from '@/constants/routeConstants';

export const CAREER_BENEFITS: Feature[] = [
  {
    title: 'Learning budget',
    description: 'Courses, certifications and books for your craft.',
    icon: 'graduationCap',
  },
  {
    title: 'Health cover',
    description: 'Medical insurance for you and your family.',
    icon: 'heartPulse',
  },
  {
    title: 'Flexible working',
    description: 'Hybrid options for roles that allow it.',
    icon: 'house',
  },
  {
    title: 'Modern tools',
    description: 'Good hardware and the tools you need to do your best work.',
    icon: 'laptop',
  },
  {
    title: 'Clear growth paths',
    description: 'Defined roles and regular career conversations.',
    icon: 'trendingUp',
  },
  {
    title: 'Team recognition',
    description: 'Wins are shared and celebrated together.',
    icon: 'award',
  },
];

export const CAREERS_PAGE = {
  seo: {
    title: 'Software Developer Careers',
    description:
      'Explore software developer careers at Lead Wisdom Solutions in Bengaluru. Join our product teams as a full stack, mobile, QA or UI/UX professional today.',
    path: ROUTES.CAREERS,
  } satisfies PageSeo,
  hero: {
    eyebrow: 'Careers',
    title: 'Build Products That Make A Difference',
    subtitle:
      'Join engineers, designers and product thinkers who build scalable digital products and technology solutions.',
  } satisfies PageHeroConfig,
  culture: {
    title: 'A Culture Of Ownership And Learning',
    paragraphs: [
      'We work in small, collaborative teams where everyone owns their work from idea to production. Code reviews, demos and knowledge sharing are part of every week.',
      'We value curiosity and continuous learning, and we give people room to try new technologies and grow into new responsibilities.',
    ],
  },
  opportunities: {
    title: 'Grow With Us',
    items: [
      'Work on our own products as well as customer solutions',
      'Hands-on experience across web, mobile, cloud and AI',
      'Mentoring from experienced engineers and designers',
      'Clear paths into senior, lead and specialist roles',
    ],
  },
  benefits: {
    title: 'Employee Benefits',
    isDemo: true,
  } satisfies SectionCopy & DemoFlag,
  openings: {
    title: 'Current Openings',
    intro: 'Don’t see your role? Send a general application with your resume.',
  } satisfies SectionCopy,
  noOpenings: 'There are no current openings. You can still send us your resume.',
  job: {
    showDetails: 'Show details',
    hideDetails: 'Hide details',
    requirements: 'Requirements',
    responsibilities: 'Responsibilities',
    applyBy: (date: string) => `Apply by ${date}`,
  },
  applyLabel: 'Apply',
  applyAriaLabel: (title: string) => `Apply for ${title}`,
  generalCta: {
    label: 'Send a general application',
    href: ROUTE_BUILDERS.careersApplication(GENERAL_APPLICATION),
    variant: 'secondary',
    icon: 'arrowRight',
  } satisfies CtaLink,
  application: {
    title: (role: string) => `Apply for ${role}`,
    generalRoleTitle: 'General application',
    intro: 'Share your details and resume. Fields marked with an asterisk (*) are required.',
  },
} as const;

export const EMPLOYMENT_TYPE_LABELS: Record<EmploymentType, string> = {
  full_time: 'Full-time',
  internship: 'Internship',
};

export const WORK_MODE_LABELS: Record<WorkMode, string> = {
  onsite: 'On-site',
  hybrid: 'Hybrid',
  remote: 'Remote',
};
