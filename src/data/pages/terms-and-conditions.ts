import type { PageHeroConfig } from '@/types/page';
import type { PageSeo } from '@/types/seo';
import { CONTENT_FLAGS } from '@/config/contentFlags';
import { ROUTES } from '@/constants/routeConstants';

export const TERMS_AND_CONDITIONS_PAGE = {
  seo: {
    title: 'Terms and Conditions',
    description:
      'Read the terms and conditions for using the Lead Wisdom Solutions website, covering acceptable use, intellectual property, disclaimers and governing law.',
    path: ROUTES.TERMS_AND_CONDITIONS,
  } satisfies PageSeo,
  contentFile: 'terms-and-conditions.md',
  hero: {
    eyebrow: 'Legal',
    title: 'Terms and Conditions',
    subtitle: 'The terms that apply when you use the Lead Wisdom Solutions website.',
  } satisfies PageHeroConfig,
  legalReviewNote: {
    show: CONTENT_FLAGS.termsLegalReviewNote,
    title: 'Draft — pending legal review',
    body: 'These terms are a draft and may change. For any questions, contact us at',
  },
} as const;
