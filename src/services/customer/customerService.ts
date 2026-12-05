import { z } from 'zod';
import { ENV } from '@/config/env';
import { API_CONFIG, API_ENDPOINTS } from '@/constants/apiConstants';
import {
  CUSTOMER_RESULT_ICONS,
  CUSTOMERS_REVALIDATE_SECONDS,
  DEFAULT_CUSTOMER_RESULT_ICON,
} from '@/constants/customerConstants';
import type { Customer } from '@/types/customer';

const customerSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  industry: z.string(),
  productSlug: z.string(),
  outcome: z.string(),
  summary: z.string(),
  challenge: z.array(z.string()),
  delivered: z.array(z.string()),
  results: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      icon: z.enum(CUSTOMER_RESULT_ICONS).catch(DEFAULT_CUSTOMER_RESULT_ICON),
    })
  ),
  logoVersion: z.string().nullable(),
}) satisfies z.ZodType<Customer>;

const customersEnvelopeSchema = z.object({
  success: z.literal(true),
  data: z.object({ items: z.array(customerSchema) }),
});

export const fetchPublishedCustomers = async (): Promise<Customer[]> => {
  try {
    const response = await fetch(`${ENV.API_BASE_URL}${API_ENDPOINTS.LIST_PUBLISHED_CUSTOMERS}`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: CUSTOMERS_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(API_CONFIG.CUSTOMERS_TIMEOUT_MS),
    });
    if (!response.ok) return [];
    const parsed = customersEnvelopeSchema.safeParse(await response.json());
    return parsed.success ? parsed.data.data.items : [];
  } catch {
    return [];
  }
};

export const fetchPublishedCustomer = async (slug: string): Promise<Customer | undefined> =>
  (await fetchPublishedCustomers()).find((customer) => customer.slug === slug);
