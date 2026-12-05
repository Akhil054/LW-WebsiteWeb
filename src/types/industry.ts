import type { IconName } from './icon';
import type { DemoFlag } from './page';

export interface Industry extends DemoFlag {
  urlId: string;
  name: string;
  icon: IconName;
  summary: string;
  relevantProducts: string[];
  relevantServices: string[];
}
