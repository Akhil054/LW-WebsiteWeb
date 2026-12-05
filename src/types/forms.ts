import type { CountryCode } from '@/constants/phoneConstants';
import type { EnquiryType } from '@/constants/enquiryConstants';

export interface SelectOption {
  value: string;
  label: string;
}

export type FieldErrors<TField extends string> = Partial<Record<TField, string>>;

export interface DemoRequestFormValues {
  fullName: string;
  companyName: string;
  workEmail: string;
  productSlug: string;
  countryCode: string;
  phoneNumber: string;
  preferredDate: string;
  businessRequirements: string;
  additionalComments: string;
  consent: boolean;
  website: string;
}

export type DemoRequestField = keyof DemoRequestFormValues;

export interface DemoRequestPayload {
  fullName: string;
  companyName: string;
  workEmail: string;
  productSlug: string;
  countryCode?: CountryCode;
  phoneNumber?: string;
  preferredDate?: string;
  businessRequirements?: string;
  additionalComments?: string;
  consent: true;
  website: string;
  sourcePage: string;
}

export interface ContactEnquiryFormValues {
  fullName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  companyName: string;
  enquiryType: string;
  subject: string;
  message: string;
  consent: boolean;
  website: string;
}

export type ContactEnquiryField = keyof ContactEnquiryFormValues;

export interface ContactEnquiryPayload {
  fullName: string;
  email: string;
  countryCode: CountryCode;
  phoneNumber: string;
  companyName?: string;
  enquiryType: EnquiryType;
  subject: string;
  message: string;
  consent: true;
  website: string;
  sourcePage: string;
}

export interface JobApplicationFormValues {
  fullName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  jobSlug: string;
  resume: File | null;
  consent: boolean;
  website: string;
}

export type JobApplicationField = keyof JobApplicationFormValues;

export interface JobApplicationPayload {
  fullName: string;
  email: string;
  countryCode: CountryCode;
  phoneNumber: string;
  jobSlug: string;
  resume: File;
  consent: true;
  website: string;
  sourcePage: string;
}
