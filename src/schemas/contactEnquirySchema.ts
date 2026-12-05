import { z } from 'zod';
import { ENQUIRY_TYPE_VALUES } from '@/constants/enquiryConstants';
import { FIELD_LIMITS, VALIDATION_MESSAGES } from '@/constants/validationConstants';
import type {
  ContactEnquiryField,
  ContactEnquiryFormValues,
  ContactEnquiryPayload,
  FieldErrors,
} from '@/types/forms';
import { normalizePhone } from '@/utils/phone';
import {
  consentSchema,
  countryCodeSchema,
  emailSchema,
  fullNameSchema,
  spamTrapSchema,
  optionalCompanySchema,
  subjectSchema,
  validateWith,
} from './sharedFieldSchemas';

const MESSAGES = VALIDATION_MESSAGES;

export const contactEnquirySchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema(MESSAGES.EMAIL_REQUIRED),
  countryCode: countryCodeSchema,
  phoneNumber: z.string(),
  companyName: optionalCompanySchema,
  enquiryType: z.enum(ENQUIRY_TYPE_VALUES, { error: MESSAGES.ENQUIRY_TYPE_REQUIRED }),
  subject: subjectSchema,
  message: z
    .string()
    .trim()
    .min(1, MESSAGES.MESSAGE_REQUIRED)
    .pipe(
      z
        .string()
        .min(FIELD_LIMITS.CONTACT_MESSAGE_MIN, MESSAGES.CONTACT_MESSAGE_LENGTH)
        .max(FIELD_LIMITS.CONTACT_MESSAGE_MAX, MESSAGES.CONTACT_MESSAGE_LENGTH)
    ),
  consent: consentSchema,
  website: spamTrapSchema,
});

export const validateContactEnquiry = (
  values: ContactEnquiryFormValues
): FieldErrors<ContactEnquiryField> =>
  validateWith<ContactEnquiryField>(contactEnquirySchema, values);

export const toContactEnquiryPayload = (
  values: ContactEnquiryFormValues,
  sourcePage: string
): ContactEnquiryPayload => ({
  fullName: values.fullName.trim(),
  email: values.email.trim(),
  countryCode: values.countryCode as ContactEnquiryPayload['countryCode'],
  phoneNumber: normalizePhone(values.phoneNumber.trim()),
  companyName: values.companyName.trim() || undefined,
  enquiryType: values.enquiryType as ContactEnquiryPayload['enquiryType'],
  subject: values.subject.trim(),
  message: values.message.trim(),
  consent: true,
  website: values.website,
  sourcePage,
});
