import type { IconName } from './icon';
import type { DemoFlag, Feature } from './page';

export interface ProductScreenSpec {
  title: string;
  caption?: string;
  metrics: { label: string; value: string; trend: string }[];
  rows: { label: string; status: string; value: string }[];
  chart: number[];
}

export type Audience = 'B2B' | 'B2C' | 'B2B + B2C';

export interface Product extends DemoFlag {
  urlId: string;
  name: string;
  icon: IconName;
  category: string;
  audience: Audience;
  tagline: string;
  summary: string;
  initials: string;
  hue: number;
  overview: string[];
  businessProblem: string[];
  keyFeatures: Feature[];
  benefits: Feature[];
  targetCustomers: string[];
  industries: string[];
  relatedServices: string[];
  screens: ProductScreenSpec[];
  seoDescription: string;
}
