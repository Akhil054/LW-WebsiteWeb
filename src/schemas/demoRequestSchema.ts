import { z } from 'zod';
import { PRODUCT_NOT_SURE } from '@/constants/enquiryConstants';
import { type CountryCode } from '@/constants/phoneConstants';
import { FIELD_LIMITS, VALIDATION_MESSAGES } from '@/constants/validationConstants';
import type {
  DemoRequestField,
  DemoRequestFormValues,
  DemoRequestPayload,
  FieldErrors,
} from '@/types/forms';
import { getPreferredDateRange, isRealIsoDate } from '@/utils/date';
import { normalizePhone } from '@/utils/phone';
import {
  consentSchema,
  countryCodeSchema,
  emailSchema,
  fullNameSchema,
  spamTrapSchema,
  isPhoneGiven,
  requiredCompanySchema,
  validateWith,
} from './sharedFieldSchemas';

const MESSAGES = VALIDATION_MESSAGES;

const preferredDateSchema = (now: Date) =>
  z
    .string()
    .trim()
    .superRefine((value, ctx) => {
      if (value === '') return;
      if (!isRealIsoDate(value)) {
        ctx.addIssue({ code: 'custom', message: MESSAGES.DATE_INVALID });
        return;
      }
      const { min, max } = getPreferredDateRange(now);
      if (value < min) ctx.addIssue({ code: 'custom', message: MESSAGES.DATE_PAST });
      else if (value > max) ctx.addIssue({ code: 'custom', message: MESSAGES.DATE_TOO_FAR });
    });

export const createDemoRequestSchema = (productSlugs: string[], now: Date = new Date()) => {
  const allowedProducts = new Set([...productSlugs, PRODUCT_NOT_SURE.value]);
  return z.object({
    fullName: fullNameSchema,
    companyName: requiredCompanySchema,
    workEmail: emailSchema(MESSAGES.BUSINESS_EMAIL_REQUIRED),
    productSlug: z
      .string()
      .refine((value) => allowedProducts.has(value), MESSAGES.INTEREST_REQUIRED),
    countryCode: countryCodeSchema,
    phoneNumber: z.string(),
    preferredDate: preferredDateSchema(now),
    businessRequirements: z
      .string()
      .trim()
      .max(FIELD_LIMITS.BUSINESS_REQUIREMENTS_MAX, MESSAGES.BUSINESS_REQUIREMENTS_TOO_LONG),
    additionalComments: z
      .string()
      .trim()
      .max(FIELD_LIMITS.ADDITIONAL_COMMENTS_MAX, MESSAGES.ADDITIONAL_COMMENTS_TOO_LONG),
    consent: consentSchema,
    website: spamTrapSchema,
  });
};

export const validateDemoRequest = (
  values: DemoRequestFormValues,
  productSlugs: string[],
  now?: Date
): FieldErrors<DemoRequestField> =>
  validateWith<DemoRequestField>(createDemoRequestSchema(productSlugs, now), values, 'optional');

const optional = (value: string): string | undefined => value.trim() || undefined;

export const toDemoRequestPayload = (
  values: DemoRequestFormValues,
  sourcePage: string
): DemoRequestPayload => ({
  fullName: values.fullName.trim(),
  companyName: values.companyName.trim(),
  workEmail: values.workEmail.trim(),
  productSlug: values.productSlug,
  ...(isPhoneGiven(values.phoneNumber)
    ? {
        countryCode: values.countryCode as CountryCode,
        phoneNumber: normalizePhone(values.phoneNumber.trim()),
      }
    : {}),
  preferredDate: optional(values.preferredDate),
  businessRequirements: optional(values.businessRequirements),
  additionalComments: optional(values.additionalComments),
  consent: true,
  website: values.website,
  sourcePage,
});
