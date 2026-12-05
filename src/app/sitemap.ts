import type { MetadataRoute } from 'next';
import { ROUTE_BUILDERS, ROUTES } from '@/constants/routeConstants';
import { absoluteUrl } from '@/utils/seo';
import { MAIN_NAV } from '@/data/common/navigation';
import { PRODUCTS } from '@/data/records/products';
import { SERVICES } from '@/data/records/services';
import { fetchPublishedCustomers } from '@/services/customer/customerService';

export const revalidate = 60;

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;

const entry = (
  path: string,
  priority: number,
  changeFrequency: ChangeFrequency,
  lastModified: Date
) => ({
  url: absoluteUrl(path),
  lastModified,
  changeFrequency,
  priority,
});

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const lastModified = new Date();
  const paths = new Map<string, MetadataRoute.Sitemap[number]>();
  const add = (path: string, priority: number, changeFrequency: ChangeFrequency) => {
    if (!paths.has(path)) paths.set(path, entry(path, priority, changeFrequency, lastModified));
  };

  MAIN_NAV.forEach((item) => add(item.href, item.href === ROUTES.HOME ? 1 : 0.8, 'monthly'));
  SERVICES.forEach((service) => add(ROUTE_BUILDERS.service(service.urlId), 0.7, 'monthly'));
  PRODUCTS.forEach((product) => add(ROUTE_BUILDERS.product(product.urlId), 0.6, 'monthly'));
  (await fetchPublishedCustomers()).forEach((customer) =>
    add(ROUTE_BUILDERS.caseStudy(customer.slug), 0.5, 'monthly')
  );
  add(ROUTES.PRIVACY_POLICY, 0.3, 'yearly');
  add(ROUTES.TERMS_AND_CONDITIONS, 0.3, 'yearly');

  return [...paths.values()];
};

export default sitemap;
