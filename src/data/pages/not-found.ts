import type { PageSeo } from '@/types/seo';
import { ROUTES } from '@/constants/routeConstants';

export const NOT_FOUND_PAGE = {
  seo: {
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found.',
    path: '/404',
  } satisfies PageSeo,
  eyebrow: 'Error 404',
  title: 'We couldn’t find that page',
  subtitle:
    'The page may have moved or no longer exists. Try one of these instead, or head back home.',
  linksTitle: 'Popular pages',
  homeCta: { label: 'Back to home', href: ROUTES.HOME, variant: 'primary', icon: 'house' },
  contactCta: { label: 'Contact Us', href: ROUTES.CONTACT, variant: 'ghost' },
} as const;
