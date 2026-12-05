import type { CtaBandConfig, CtaLink } from '@/types/page';
import { ROUTES } from '@/constants/routeConstants';

export const PRIMARY_CTAS = {
  requestDemo: {
    label: 'Request a Demo',
    href: ROUTES.REQUEST_DEMO,
    variant: 'primary',
    icon: 'arrowRight',
  },
  contact: {
    label: 'Contact Us',
    href: ROUTES.CONTACT,
    variant: 'secondary',
  },
  getInTouch: {
    label: 'Get in Touch',
    href: ROUTES.CONTACT,
    variant: 'ghost',
  },
  contactSales: {
    label: 'Contact Sales',
    href: ROUTES.CONTACT,
    variant: 'ghost',
  },
} as const satisfies Record<string, CtaLink>;

export const SITE_CTA_BAND: CtaBandConfig = {
  title: "Let's build your next product",
  subtitle:
    'Tell us what you want to build or improve, and our product and engineering team will help you plan the right next step.',
  ctas: [PRIMARY_CTAS.requestDemo, PRIMARY_CTAS.getInTouch],
};
