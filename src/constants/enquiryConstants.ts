export const ENQUIRY_TYPES = [
  { value: 'PRODUCT_ENQUIRY', label: 'Product Enquiry' },
  { value: 'CUSTOM_PRODUCT_DEVELOPMENT', label: 'Custom Product Development' },
  { value: 'TECHNOLOGY_SERVICES', label: 'Technology Services' },
  { value: 'BUSINESS_COLLABORATION', label: 'Business Collaboration' },
  { value: 'TECHNICAL_SUPPORT', label: 'Technical Support' },
  { value: 'CAREER_OPPORTUNITIES', label: 'Career Opportunities' },
  { value: 'OTHER', label: 'Other' },
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number]['value'];

export const ENQUIRY_TYPE_VALUES = ENQUIRY_TYPES.map((type) => type.value) as [
  EnquiryType,
  ...EnquiryType[],
];

export const PRODUCT_NOT_SURE = { value: 'not-sure', label: 'Not sure yet' } as const;
