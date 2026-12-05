import type { IconName } from './icon';

export interface Flagged {
  showOnSite: boolean;
}

export interface DemoFlag {
  isDemo: boolean;
}

export type CtaVariant = 'primary' | 'secondary' | 'ghost' | 'link';

export interface CtaLink {
  label: string;
  href: string;
  variant: CtaVariant;
  icon?: IconName;
}

export interface SectionCopy {
  title: string;
  intro?: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: IconName;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface LinkCard {
  title: string;
  description: string;
  href: string;
  icon: IconName;
  isDemo?: boolean;
}

export interface CtaBandConfig {
  title: string;
  subtitle?: string;
  ctas: CtaLink[];
}

export interface PageHeroConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctas?: CtaLink[];
}

export interface WhyPoint {
  title: string;
  description: string;
}

export interface HomeStat {
  label: string;
  value: string | null;
}
