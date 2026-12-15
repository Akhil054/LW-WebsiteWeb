import type { IconName } from './icon';

export type MegaMenuId = 'products-services';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  megaMenu?: MegaMenuId;
  isCta?: boolean;
}

export interface MegaMenuLink {
  label: string;
  description: string;
  href: string;
  icon: IconName;
}

export interface MegaMenuGroup {
  title: string;
  links: MegaMenuLink[];
}

export interface MegaMenuConfig {
  id: MegaMenuId;
  label: string;
  groups: MegaMenuGroup[];
  footer: { label: string; href: string };
  secondaryFooter?: { label: string; href: string };
}

export interface FooterColumn {
  id: string;
  title: string;
  links: { label: string; href: string }[];
}
