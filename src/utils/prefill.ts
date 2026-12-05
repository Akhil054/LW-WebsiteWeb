import {
  ENQUIRY_TYPE_VALUES,
  PRODUCT_NOT_SURE,
  type EnquiryType,
} from '@/constants/enquiryConstants';
import { QUERY_PARAMS } from '@/constants/routeConstants';

interface ParamReader {
  get: (name: string) => string | null;
}

export const getDemoPrefill = (params: ParamReader, productSlugs: string[]): string | undefined => {
  const requested = params.get(QUERY_PARAMS.PRODUCT)?.trim().toLowerCase() ?? '';
  return productSlugs.includes(requested) || requested === PRODUCT_NOT_SURE.value
    ? requested
    : undefined;
};

const isEnquiryType = (value: string): value is EnquiryType =>
  (ENQUIRY_TYPE_VALUES as readonly string[]).includes(value);

export const getContactPrefill = (params: ParamReader): { enquiryType?: EnquiryType } => {
  const requestedType = params.get(QUERY_PARAMS.ENQUIRY_TYPE)?.trim().toUpperCase() ?? '';
  return { enquiryType: isEnquiryType(requestedType) ? requestedType : undefined };
};

export const getApplicationRole = (
  params: ParamReader,
  roleTitles: Record<string, string>
): string | undefined => {
  const requested = params.get(QUERY_PARAMS.ROLE)?.trim().toLowerCase() ?? '';
  return requested in roleTitles ? requested : undefined;
};
