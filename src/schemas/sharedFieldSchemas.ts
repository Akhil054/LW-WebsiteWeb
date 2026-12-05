import { z } from 'zod';
import { COUNTRY_CODE_VALUES } from '@/constants/phoneConstants';
import { FIELD_LIMITS, PATTERNS, VALIDATION_MESSAGES } from '@/constants/validationConstants';
import type { FieldErrors } from '@/types/forms';
import { getPhoneError, normalizePhone } from '@/utils/phone';

z.config({ jitless: true });

const MESSAGES = VALIDATION_MESSAGES;

export const fullNameSchema = z
  .string()
  .trim()
  .min(1, MESSAGES.NAME_REQUIRED)
  .pipe(
    z
      .string()
      .min(FIELD_LIMITS.NAME_MIN, MESSAGES.NAME_LENGTH)
      .max(FIELD_LIMITS.NAME_MAX, MESSAGES.NAME_LENGTH)
      .regex(PATTERNS.NAME, MESSAGES.NAME_PATTERN)
  );

export const emailSchema = (requiredMessage: string) =>
  z
    .string()
    .trim()
    .min(1, requiredMessage)
    .pipe(z.email(MESSAGES.EMAIL_INVALID).max(FIELD_LIMITS.EMAIL_MAX, MESSAGES.EMAIL_TOO_LONG));

export const countryCodeSchema = z.enum(COUNTRY_CODE_VALUES, {
  error: MESSAGES.COUNTRY_CODE_REQUIRED,
});

const companyLength = z
  .string()
  .min(FIELD_LIMITS.COMPANY_MIN, MESSAGES.COMPANY_LENGTH)
  .max(FIELD_LIMITS.COMPANY_MAX, MESSAGES.COMPANY_LENGTH);

export const requiredCompanySchema = z
  .string()
  .trim()
  .min(1, MESSAGES.COMPANY_REQUIRED)
  .pipe(companyLength);

export const optionalCompanySchema = z
  .string()
  .trim()
  .refine(
    (value) => value === '' || companyLength.safeParse(value).success,
    MESSAGES.COMPANY_LENGTH
  );

export const consentSchema = z.literal(true, { error: MESSAGES.CONSENT_REQUIRED });

export const spamTrapSchema = z.string();

export const toFieldErrors = <TField extends string>(error: z.ZodError): FieldErrors<TField> => {
  const errors: FieldErrors<TField> = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === 'string' && !(field in errors)) {
      errors[field as TField] = issue.message;
    }
  }
  return errors;
};

interface PhoneValues {
  countryCode: string;
  phoneNumber: string;
}

export const subjectSchema = z
  .string()
  .trim()
  .min(1, MESSAGES.SUBJECT_REQUIRED)
  .pipe(
    z
      .string()
      .min(FIELD_LIMITS.SUBJECT_MIN, MESSAGES.SUBJECT_LENGTH)
      .max(FIELD_LIMITS.SUBJECT_MAX, MESSAGES.SUBJECT_LENGTH)
  );

export type PhoneRequirement = 'required' | 'optional';

export const isPhoneGiven = (phoneNumber: string): boolean => normalizePhone(phoneNumber) !== '';

export const validateWith = <TField extends string>(
  schema: z.ZodType,
  values: PhoneValues,
  phone: PhoneRequirement = 'required'
): FieldErrors<TField> => {
  const result = schema.safeParse(values);
  const errors: FieldErrors<TField> = result.success ? {} : toFieldErrors<TField>(result.error);
  if (phone === 'required' || isPhoneGiven(values.phoneNumber)) {
    const phoneError = getPhoneError(values.countryCode, values.phoneNumber);
    if (phoneError) errors['phoneNumber' as TField] = phoneError;
  }
  return errors;
};
