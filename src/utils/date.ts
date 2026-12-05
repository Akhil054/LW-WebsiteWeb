import { FIELD_LIMITS, PATTERNS } from '@/constants/validationConstants';

const pad = (value: number): string => String(value).padStart(2, '0');

export const toIsoDate = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const addDays = (date: Date, days: number): Date => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};

export const getPreferredDateRange = (now: Date = new Date()) => ({
  min: toIsoDate(now),
  max: toIsoDate(addDays(now, FIELD_LIMITS.PREFERRED_DATE_MAX_DAYS)),
});

export const isRealIsoDate = (value: string): boolean => {
  if (!PATTERNS.ISO_DATE.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number) as [number, number, number];
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};
