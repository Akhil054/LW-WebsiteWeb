import { addDays, getPreferredDateRange, isRealIsoDate, toIsoDate } from '@/utils/date';
import { getPhoneError, normalizePhone, sanitizePhoneInput } from '@/utils/phone';
import { getApplicationRole, getContactPrefill, getDemoPrefill } from '@/utils/prefill';
import { VALIDATION_MESSAGES as MSG } from '@/constants/validationConstants';

const params = (query: string) => new URLSearchParams(query);

describe('phone utils', () => {
  it('strips spaces, dashes, dots and brackets', () => {
    expect(normalizePhone('(020) 7946-09.58')).toBe('02079460958');
  });

  it.each([
    ['+91', '', MSG.PHONE_REQUIRED],
    ['+91', '9876543210', undefined],
    ['+91', '1234567890', MSG.PHONE_INDIA],
    ['+33', '612345678', undefined],
    ['+33', '+33612345678', MSG.PHONE_INTL],
  ])('%s %s → %s', (code, phone, expected) => {
    expect(getPhoneError(code, phone)).toBe(expected);
  });
});

describe('sanitizePhoneInput', () => {
  it.each([
    ['9921821456323232', '+91', '9921821456'],
    ['99-21 82(14)56', '+91', '9921821456'],
    ['abc', '+91', ''],
    ['+91 98765 43210', '+91', '9876543210'],
    ['098765 43210', '+91', '9876543210'],
    ['0987654321', '+91', '0987654321'],
    ['+44 20 7946 0958', '+44', '2079460958'],
    ['1234567890123456', '+33', '12345678901234'],
  ])('%s with %s → %s', (raw, countryCode, expected) => {
    expect(sanitizePhoneInput(raw, countryCode)).toBe(expected);
  });
});

describe('date utils', () => {
  it('formats local dates as YYYY-MM-DD', () => {
    expect(toIsoDate(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('adds days across month boundaries', () => {
    expect(toIsoDate(addDays(new Date(2026, 0, 31), 1))).toBe('2026-02-01');
  });

  it('gives a one-year preferred-date window', () => {
    expect(getPreferredDateRange(new Date(2026, 11, 1))).toEqual({
      min: '2026-12-01',
      max: '2027-12-01',
    });
  });

  it.each([
    ['2028-02-29', true],
    ['2027-02-29', false],
    ['2026-13-01', false],
    ['2026-1-1', false],
  ])('isRealIsoDate(%s) → %s', (value, expected) => {
    expect(isRealIsoDate(value)).toBe(expected);
  });
});

describe('prefill utils', () => {
  const slugs = ['mobility-management-platform', 'society-management-system'];
  const roles = { 'full-stack-developer': 'Full Stack Developer' };

  it.each([
    ['?product=mobility-management-platform', 'mobility-management-platform'],
    ['?product=Mobility-Management-Platform', 'mobility-management-platform'],
    ['?product=not-sure', 'not-sure'],
    ['?product=bogus', undefined],
    ['', undefined],
  ])('demo prefill %s → %s', (query, expected) => {
    expect(getDemoPrefill(params(query), slugs)).toBe(expected);
  });

  it.each([
    ['?type=product_enquiry', 'PRODUCT_ENQUIRY'],
    ['?type=CAREER_OPPORTUNITIES', 'CAREER_OPPORTUNITIES'],
    ['?type=careers', undefined],
    ['?type=hacking', undefined],
  ])('contact prefill %s → %s', (query, expected) => {
    expect(getContactPrefill(params(query))).toEqual({ enquiryType: expected });
  });

  it.each([
    ['?role=full-stack-developer', 'full-stack-developer'],
    ['?role=GENERAL', 'general'],
    ['?role=astronaut', undefined],
    ['', undefined],
  ])('application role %s → %s', (query, expected) => {
    expect(getApplicationRole(params(query), { ...roles, general: 'General application' })).toBe(
      expected
    );
  });
});
