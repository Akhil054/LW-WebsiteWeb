import type { Metadata } from 'next';
import type { PageSeo } from '@/types/seo';
import { SITE } from '@/config/site';

export const absoluteUrl = (path: string): string => new URL(path, `${SITE.url}/`).toString();

const OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: SITE.ogImageAlt,
};

export const buildMetadata = ({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageSeo): Metadata => {
  const fullTitle = absoluteTitle ? title : SITE.titleTemplate.replace('%s', title);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: SITE.name,
      locale: SITE.locale,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
};
