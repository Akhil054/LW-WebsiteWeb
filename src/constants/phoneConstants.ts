export const INDIA_COUNTRY_CODE = '+91';

export const PHONE_INDIA_DIGITS = 10;

export const COUNTRY_CODES = [
  { value: '+91', label: '+91 India' },
  { value: '+33', label: '+33 France' },
  { value: '+1', label: '+1 USA / Canada' },
  { value: '+44', label: '+44 United Kingdom' },
  { value: '+971', label: '+971 UAE' },
  { value: '+61', label: '+61 Australia' },
  { value: '+65', label: '+65 Singapore' },
  { value: '+49', label: '+49 Germany' },
] as const;

export type CountryCode = (typeof COUNTRY_CODES)[number]['value'];

export const COUNTRY_CODE_VALUES = COUNTRY_CODES.map((code) => code.value) as [
  CountryCode,
  ...CountryCode[],
];

export const DEFAULT_COUNTRY_CODE: CountryCode = '+91';
