import type { ContactEnquiryFormValues, DemoRequestFormValues } from '@/types/forms';

export const PRODUCT_SLUGS = ['mobility-management-platform', 'society-management-system'];

export const NOW = new Date(2026, 11, 1, 10, 0, 0);

export const validDemoValues = (
  overrides: Partial<DemoRequestFormValues> = {}
): DemoRequestFormValues => ({
  fullName: "Anne-Marie O'Neil",
  companyName: 'Acme Corp',
  workEmail: 'anne@acme.io',
  productSlug: 'mobility-management-platform',
  countryCode: '+91',
  phoneNumber: '9876543210',
  preferredDate: '',
  businessRequirements: '',
  additionalComments: '',
  consent: true,
  website: '',
  ...overrides,
});

export const validContactValues = (
  overrides: Partial<ContactEnquiryFormValues> = {}
): ContactEnquiryFormValues => ({
  fullName: 'Ravi Kumar',
  email: 'ravi@example.com',
  countryCode: '+91',
  phoneNumber: '9876543210',
  companyName: '',
  enquiryType: 'PRODUCT_ENQUIRY',
  subject: 'Pricing for your services',
  message: 'We would like pricing for your services.',
  consent: true,
  website: '',
  ...overrides,
});
