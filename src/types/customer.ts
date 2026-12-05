import type { Feature } from './page';

export interface Customer {
  slug: string;
  name: string;
  industry: string;
  productSlug: string;
  outcome: string;
  summary: string;
  challenge: string[];
  delivered: string[];
  results: Feature[];
  logoVersion: string | null;
}
