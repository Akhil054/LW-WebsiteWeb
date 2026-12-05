import type { DemoFlag } from './page';

export type EcosystemCategory = 'technology' | 'business-integration' | 'build';

export interface EcosystemItem extends DemoFlag {
  id: string;
  name: string;
  category: EcosystemCategory;
  logo?: string;
}
