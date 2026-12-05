import type { IconName } from './icon';
import type { DemoFlag, Feature, ProcessStep } from './page';

export type ServiceSection =
  | {
      kind: 'featureGrid';
      id: string;
      title: string;
      intro?: string;
      items: Feature[];
      columns?: 2 | 3 | 4;
    }
  | {
      kind: 'checklist';
      id: string;
      title: string;
      intro?: string;
      items: string[];
      closing?: string;
    }
  | { kind: 'process'; id: string; title: string; intro?: string; steps: ProcessStep[] }
  | { kind: 'prose'; id: string; title: string; paragraphs: string[] };

export interface Service extends DemoFlag {
  urlId: string;
  name: string;
  icon: IconName;
  tagline: string;
  summary: string;
  intro: string;
  sections: ServiceSection[];
  relatedServices: string[];
  seoDescription: string;
}
