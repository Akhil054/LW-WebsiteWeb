import { FIELD_LIMITS, PATTERNS, VALIDATION_MESSAGES } from '@/constants/validationConstants';
import { INDIA_COUNTRY_CODE, PHONE_INDIA_DIGITS } from '@/constants/phoneConstants';

export const normalizePhone = (raw: string): string => raw.replace(PATTERNS.PHONE_STRIP, '');

export const getPhoneError = (countryCode: string, raw: string): string | undefined => {
  const digits = normalizePhone(raw.trim());
  if (!digits) return VALIDATION_MESSAGES.PHONE_REQUIRED;
  if (countryCode === INDIA_COUNTRY_CODE) {
    return PATTERNS.PHONE_INDIA.test(digits) ? undefined : VALIDATION_MESSAGES.PHONE_INDIA;
  }
  return PATTERNS.PHONE_INTL.test(digits) ? undefined : VALIDATION_MESSAGES.PHONE_INTL;
};

export const getPhoneMaxDigits = (countryCode: string): number =>
  countryCode === INDIA_COUNTRY_CODE ? PHONE_INDIA_DIGITS : FIELD_LIMITS.PHONE_INTL_MAX;

export const sanitizePhoneInput = (raw: string, countryCode: string): string => {
  let value = raw.trim();
  if (value.startsWith(countryCode)) value = value.slice(countryCode.length);
  let digits = value.replace(/\D/g, '');
  const maxDigits = getPhoneMaxDigits(countryCode);
  if (countryCode === INDIA_COUNTRY_CODE && digits.length > maxDigits) {
    digits = digits.replace(/^0+/, '');
  }
  return digits.slice(0, maxDigits);
};
