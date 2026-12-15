import type { NextConfig } from 'next';
import { ENV } from './src/config/env';
import { API_ENDPOINTS, CUSTOMER_LOGO_PATH } from './src/constants/apiConstants';
import { OLD_SERVICE_URLS_TO_REDIRECT } from './src/data/records/services';

const isDev = process.env.NODE_ENV !== 'production';
const apiOrigin = new URL(ENV.API_BASE_URL).origin;

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' ${apiOrigin}${isDev ? ' ws: wss:' : ''}`,
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "manifest-src 'self'",
].join('; ');

const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: CONTENT_SECURITY_POLICY },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    root: __dirname,
  },
  headers: async () => [{ source: '/:path*', headers: SECURITY_HEADERS }],
  rewrites: async () => [
    {
      source: `${CUSTOMER_LOGO_PATH}/:slug`,
      destination: `${ENV.API_BASE_URL}${API_ENDPOINTS.GET_CUSTOMER_LOGO}/:slug`,
    },
  ],
  redirects: async () =>
    OLD_SERVICE_URLS_TO_REDIRECT.map((slug) => ({
      source: `/services/${slug}`,
      destination: '/services',
      statusCode: 301 as const,
    })),
};

export default nextConfig;
