import { z } from 'zod';

const DEV_DEFAULTS = {
  API_BASE_URL: 'http://localhost:5000',
  SITE_URL: 'http://localhost:3000',
} as const;

const isProduction = process.env.NODE_ENV === 'production';

const urlSchema = z
  .url({ protocol: /^https?$/ })
  .transform((value) => value.trim().replace(/\/+$/, ''));

const resolveUrl = (name: string, raw: string | undefined, devDefault: string): string => {
  const value = raw?.trim();
  if (!value) {
    if (isProduction) {
      throw new Error(`[LeadWisdom ENV] ${name} is required in production builds.`);
    }
    return devDefault;
  }
  const parsed = urlSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error(`[LeadWisdom ENV] ${name} must be an absolute http(s) URL.`);
  }
  return parsed.data;
};

export const ENV = {
  API_BASE_URL: resolveUrl(
    'NEXT_PUBLIC_API_BASE_URL',
    process.env.NEXT_PUBLIC_API_BASE_URL,
    DEV_DEFAULTS.API_BASE_URL
  ),
  SITE_URL: resolveUrl(
    'NEXT_PUBLIC_SITE_URL',
    process.env.NEXT_PUBLIC_SITE_URL,
    DEV_DEFAULTS.SITE_URL
  ),
  IS_PROD: isProduction,
} as const;
