'use client';

import { useSearchParams } from 'next/navigation';
import { getContactPrefill } from '@/utils/prefill';
import { ContactForm, type ContactFormProps } from './ContactForm';

export const ContactFormFromParams = (props: ContactFormProps) => {
  const params = useSearchParams();
  const { enquiryType } = getContactPrefill(params);
  return <ContactForm key={enquiryType ?? ''} {...props} initialEnquiryType={enquiryType} />;
};
