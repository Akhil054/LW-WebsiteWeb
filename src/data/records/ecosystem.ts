import type { EcosystemCategory, EcosystemItem } from '@/types/ecosystem';

export const ECOSYSTEM_ITEMS: EcosystemItem[] = [
  { id: 'react', name: 'React', category: 'build', logo: '/logos/react.svg', isDemo: true },
  { id: 'nextjs', name: 'Next.js', category: 'build', logo: '/logos/nextjs.svg', isDemo: true },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'build',
    logo: '/logos/typescript.svg',
    isDemo: true,
  },
  { id: 'nodejs', name: 'Node.js', category: 'build', logo: '/logos/nodejs.svg', isDemo: true },
  { id: 'flutter', name: 'Flutter', category: 'build', logo: '/logos/flutter.svg', isDemo: true },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    category: 'build',
    logo: '/logos/spring-boot.svg',
    isDemo: true,
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'build',
    logo: '/logos/postgresql.svg',
    isDemo: true,
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'technology',
    logo: '/logos/firebase.svg',
    isDemo: true,
  },
  { id: 'docker', name: 'Docker', category: 'technology', logo: '/logos/docker.svg', isDemo: true },
  { id: 'aws', name: 'AWS', category: 'technology', logo: '/logos/aws.svg', isDemo: true },
  {
    id: 'microsoft-azure',
    name: 'Microsoft Azure',
    category: 'technology',
    logo: '/logos/azure.svg',
    isDemo: true,
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    category: 'technology',
    logo: '/logos/google-cloud.svg',
    isDemo: true,
  },
  { id: 'github', name: 'GitHub', category: 'technology', logo: '/logos/github.svg', isDemo: true },
  { id: 'amazon', name: 'Amazon', category: 'business-integration', isDemo: true },
  {
    id: 'swiggy',
    name: 'Swiggy',
    category: 'business-integration',
    logo: '/logos/swiggy.svg',
    isDemo: true,
  },
  {
    id: 'zomato',
    name: 'Zomato',
    category: 'business-integration',
    logo: '/logos/zomato.svg',
    isDemo: true,
  },
  {
    id: 'razorpay',
    name: 'Razorpay',
    category: 'business-integration',
    logo: '/logos/razorpay.svg',
    isDemo: true,
  },
  {
    id: 'google-maps',
    name: 'Google Maps',
    category: 'business-integration',
    logo: '/logos/google-maps.svg',
    isDemo: true,
  },
  {
    id: 'stripe',
    name: 'Stripe',
    category: 'business-integration',
    logo: '/logos/stripe.svg',
    isDemo: true,
  },
];

export const ECOSYSTEM_CATEGORIES: { id: EcosystemCategory; title: string }[] = [
  { id: 'technology', title: 'Technology' },
  { id: 'business-integration', title: 'Business & Integration' },
  { id: 'build', title: 'Frameworks, languages & databases' },
];

export const getEcosystemItemsByCategory = (category: EcosystemCategory): EcosystemItem[] =>
  ECOSYSTEM_ITEMS.filter((item) => item.category === category);

export const getEcosystemItemsByIds = (ids: readonly string[]): EcosystemItem[] =>
  ids
    .map((id) => ECOSYSTEM_ITEMS.find((item) => item.id === id))
    .filter((item): item is EcosystemItem => Boolean(item));
