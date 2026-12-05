export interface PostalAddress {
  streetAddress: string;
  addressLocality: string;
  addressRegion?: string;
  postalCode: string;
  addressCountry: string;
}

export interface Office {
  id: string;
  postal: PostalAddress;
  city: string;
  country: string;
  addressLines: string[];
  phoneDisplay: string;
  phoneHref: string;
}

export type SocialNetwork = 'linkedin' | 'github' | 'x';

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  url: string;
}

export interface CompanyConfig {
  brandName: string;
  shortName: string;
  legalName: string;
  email: string;
  tagline: string;
  workingHours: { text: string; isDemo: boolean };
  offices: Office[];
  social: SocialLink[];
  responseTimeNote: string;
}
