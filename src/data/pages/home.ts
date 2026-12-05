import type { CtaLink, HomeStat, SectionCopy, WhyPoint } from '@/types/page';
import type { PageSeo } from '@/types/seo';
import { ROUTES } from '@/constants/routeConstants';

export const HOME_PAGE = {
  seo: {
    title: 'Lead Wisdom Solutions | Digital Products & IT Solutions',
    absoluteTitle: true,
    description:
      'Lead Wisdom Solutions is a product-based IT company building scalable digital products and customized technology solutions that help businesses grow.',
    path: ROUTES.HOME,
  } satisfies PageSeo,
  hero: {
    eyebrow: 'Product-Based IT Company',
    title: 'Building Innovative Products. Delivering Intelligent Technology Solutions.',
    subtitle:
      'We design, develop and deliver scalable digital products and customized technology solutions that help businesses transform, innovate and grow.',
    ctas: [
      { label: 'Explore Our Products', href: ROUTES.PRODUCTS, variant: 'secondary' },
      { label: 'Explore Our Services', href: ROUTES.SERVICES, variant: 'ghost' },
      {
        label: 'Request a Demo',
        href: ROUTES.REQUEST_DEMO,
        variant: 'primary',
        icon: 'arrowRight',
      },
      { label: 'Get in Touch', href: ROUTES.CONTACT, variant: 'ghost' },
    ] satisfies CtaLink[],
    illustrationLabel: 'Illustration of a developer working at a laptop',
    orbitLabel: 'Technologies we build with',
  },
  products: {
    title: 'Featured Products',
    intro:
      'Ready-to-adapt platforms, each with an operations side and, where it fits, a customer app.',
    viewAll: { label: 'All products', href: ROUTES.PRODUCTS },
  },
  services: {
    title: 'Key Technology Services',
    intro: 'One team for design, build, launch and support.',
    viewAll: { label: 'All services', href: ROUTES.SERVICES },
  },
  technology: {
    title: 'Technology & Collaboration',
    intro: 'Cloud platforms, developer tools and business services our solutions work with.',
    viewAll: { label: 'See the full ecosystem', href: ROUTES.TECHNOLOGY_ECOSYSTEM },
  },
  customers: {
    title: 'Customer Portfolio',
    intro: 'A few of the teams running on our products.',
    limit: 3,
    viewAll: { label: 'All customers', href: ROUTES.CUSTOMERS },
  },
  industries: {
    title: 'Industries Served',
    intro: 'Where our products and team have the most hands-on experience.',
    viewAll: { label: 'How we work with each industry', href: ROUTES.INDUSTRIES },
  },
  whyChooseUs: {
    title: 'Why Choose Us',
    items: [
      {
        title: 'Product-first approach',
        description: 'We think like product owners, not just developers.',
      },
      {
        title: 'Customized solutions',
        description: 'Every solution is shaped around your business processes.',
      },
      {
        title: 'Scalable and secure architecture',
        description: 'Foundations designed to grow safely with your business.',
      },
      {
        title: 'Agile methodology',
        description: 'Short iterations, regular demos and quick feedback loops.',
      },
      {
        title: 'End-to-end ownership',
        description: 'One team accountable from requirements to release.',
      },
      {
        title: 'Customer-focused delivery',
        description: 'Clear communication and priorities set with you.',
      },
      {
        title: 'Continuous innovation',
        description: 'We bring in new technology where it adds real value.',
      },
      { title: 'Long-term support', description: 'We stay with your product well after launch.' },
    ] satisfies WhyPoint[],
    stats: [
      { label: 'Projects delivered', value: null },
      { label: 'Years building products', value: null },
      { label: 'Engineers and designers', value: null },
    ] satisfies HomeStat[],
  },
  enquiry: {
    title: "Let's build your next product",
    intro:
      'Tell us about your idea or challenge and our team will get back to you to discuss the next step.',
    formTitle: 'Send us a message',
    formIntro: 'Fields marked with an asterisk (*) are required.',
  } satisfies SectionCopy & { formTitle: string; formIntro: string },
} as const;

export const ECOSYSTEM_HOME_IDS = [
  'github',
  'aws',
  'microsoft-azure',
  'google-cloud',
  'docker',
  'firebase',
  'amazon',
  'swiggy',
  'zomato',
  'razorpay',
  'google-maps',
  'stripe',
] as const;

export const HERO_ORBIT_IDS = {
  inner: ['react', 'nextjs', 'flutter', 'nodejs'],
  outer: ['aws', 'docker', 'firebase', 'postgresql', 'spring-boot', 'typescript'],
} as const;
