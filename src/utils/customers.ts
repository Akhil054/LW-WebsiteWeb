import { CUSTOMER_LOGO_PATH } from '@/constants/apiConstants';
import type { Customer } from '@/types/customer';
import { getProductByUrlId } from '@/data/records/products';

export const customerLogoSrc = ({ slug, logoVersion }: Pick<Customer, 'slug' | 'logoVersion'>) =>
  logoVersion
    ? `${CUSTOMER_LOGO_PATH}/${encodeURIComponent(slug)}?v=${encodeURIComponent(logoVersion)}`
    : null;

export const customerProductName = ({ productSlug }: Pick<Customer, 'productSlug'>) =>
  getProductByUrlId(productSlug)?.name ?? productSlug;
