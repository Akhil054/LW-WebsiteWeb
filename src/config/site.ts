import { ENV } from './env';
import { COMPANY } from '@/data/common/company';

export const SITE = {
  name: COMPANY.brandName,
  url: ENV.SITE_URL,
  locale: 'en_US',
  language: 'en',
  titleTemplate: `%s | ${COMPANY.brandName}`,
  defaultTitle: `${COMPANY.brandName} — Digital Products & Technology Solutions`,
  defaultDescription:
    'Lead Wisdom Solutions designs, develops and delivers scalable digital products and customized technology solutions that help businesses transform and grow.',
  logo: {
    src: '/brand/logo.svg',
    alt: COMPANY.brandName,
    width: 180,
    height: 36,
  },
  ogImageAlt: `${COMPANY.brandName} — Building Innovative Products. Delivering Intelligent Technology Solutions.`,
  themeColor: '#0B1120',
  copyright: (year: number) => `© ${year} ${COMPANY.brandName}. All Rights Reserved.`,
} as const;
