import type { PageHeroConfig } from '@/types/page';
import type { PageSeo } from '@/types/seo';
import { CONTENT_FLAGS } from '@/config/contentFlags';
import { ROUTES } from '@/constants/routeConstants';

export const PRIVACY_POLICY_PAGE = {
  seo: {
    title: 'Privacy Policy',
    description:
      'Read the Lead Wisdom Solutions privacy policy to learn how we collect, use, store and protect personal data shared through our website and enquiry forms.',
    path: ROUTES.PRIVACY_POLICY,
  } satisfies PageSeo,
  contentFile: 'privacy-policy.md',
  hero: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    subtitle: 'How Lead Wisdom Pvt Ltd. collects, uses and protects your personal data.',
  } satisfies PageHeroConfig,
  legalReviewNote: {
    show: CONTENT_FLAGS.privacyLegalReviewNote,
    title: 'Under legal review',
    body: 'This policy is being reviewed and may be updated. For any privacy questions, contact us at',
  },
} as const;
