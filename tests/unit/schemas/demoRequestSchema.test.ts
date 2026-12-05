import { VALIDATION_MESSAGES as MSG } from '@/constants/validationConstants';
import { toDemoRequestPayload, validateDemoRequest } from '@/schemas/demoRequestSchema';
import type { DemoRequestFormValues } from '@/types/forms';
import { NOW, PRODUCT_SLUGS, validDemoValues } from '../fixtures/formValues';

const validate = (overrides: Partial<DemoRequestFormValues> = {}) =>
  validateDemoRequest(validDemoValues(overrides), PRODUCT_SLUGS, NOW);

describe('demoRequestSchema', () => {
  it('accepts a complete, valid request', () => {
    expect(validate()).toEqual({});
  });

  it('reports every required field on an empty form', () => {
    const errors = validate({
      fullName: '',
      workEmail: '',
      phoneNumber: '',
      companyName: '',
      productSlug: '',
      consent: false,
    });
    expect(errors).toEqual({
      fullName: MSG.NAME_REQUIRED,
      workEmail: MSG.BUSINESS_EMAIL_REQUIRED,
      companyName: MSG.COMPANY_REQUIRED,
      productSlug: MSG.INTEREST_REQUIRED,
      consent: MSG.CONSENT_REQUIRED,
    });
  });

  it('treats whitespace-only text as empty', () => {
    expect(validate({ fullName: '   ', companyName: '  ' })).toMatchObject({
      fullName: MSG.NAME_REQUIRED,
      companyName: MSG.COMPANY_REQUIRED,
    });
  });

  describe('fullName', () => {
    it.each(['A', 'a'.repeat(101)])('rejects "%s" by length', (fullName) => {
      expect(validate({ fullName }).fullName).toBe(MSG.NAME_LENGTH);
    });

    it.each(['Zoë Martín', "D'Souza", 'J. R. Smith', 'Jean-Luc'])('accepts "%s"', (fullName) => {
      expect(validate({ fullName }).fullName).toBeUndefined();
    });

    it.each(['R2D2', 'Ravi@Kumar', '-Ravi'])('rejects "%s" by pattern', (fullName) => {
      expect(validate({ fullName }).fullName).toBe(MSG.NAME_PATTERN);
    });
  });

  describe('workEmail', () => {
    it.each(['plainaddress', 'a@b', 'a b@c.com'])('rejects "%s"', (workEmail) => {
      expect(validate({ workEmail }).workEmail).toBe(MSG.EMAIL_INVALID);
    });

    it('rejects addresses longer than 254 characters', () => {
      const workEmail = `${'a'.repeat(64)}@${'b'.repeat(186)}.com`;
      expect(validate({ workEmail }).workEmail).toBe(MSG.EMAIL_TOO_LONG);
    });
  });

  describe('phoneNumber', () => {
    it.each(['9876543210', '6000000000', '98765 43210', '98765-43210'])(
      'accepts Indian mobile "%s" for +91',
      (phoneNumber) => {
        expect(validate({ phoneNumber }).phoneNumber).toBeUndefined();
      }
    );

    it.each(['5876543210', '987654321', '98765432101', 'abcdefghij'])(
      'rejects "%s" for +91',
      (phoneNumber) => {
        expect(validate({ phoneNumber }).phoneNumber).toBe(MSG.PHONE_INDIA);
      }
    );

    it.each(['123456', '12345678901234', '20 7946 0958'])(
      'accepts international "%s"',
      (phoneNumber) => {
        expect(validate({ countryCode: '+44', phoneNumber }).phoneNumber).toBeUndefined();
      }
    );

    it.each(['12345', '123456789012345'])('rejects international "%s"', (phoneNumber) => {
      expect(validate({ countryCode: '+1', phoneNumber }).phoneNumber).toBe(MSG.PHONE_INTL);
    });

    it('still validates the phone when consent is missing', () => {
      expect(validate({ consent: false, phoneNumber: '123' }).phoneNumber).toBe(MSG.PHONE_INDIA);
    });

    it('rejects an unsupported country code', () => {
      expect(validate({ countryCode: '+999' }).countryCode).toBe(MSG.COUNTRY_CODE_REQUIRED);
    });
  });

  describe('contact number (optional)', () => {
    it('accepts an empty contact number', () => {
      expect(validate({ phoneNumber: '' }).phoneNumber).toBeUndefined();
    });

    it('still checks a number that is entered', () => {
      expect(validate({ phoneNumber: '12345' }).phoneNumber).toBe(MSG.PHONE_INDIA);
    });
  });

  describe('companyName', () => {
    it('rejects a one-letter company', () => {
      expect(validate({ companyName: 'A' }).companyName).toBe(MSG.COMPANY_LENGTH);
    });

    it('rejects a company longer than 150 characters', () => {
      expect(validate({ companyName: 'a'.repeat(151) }).companyName).toBe(MSG.COMPANY_LENGTH);
    });
  });

  describe('productSlug', () => {
    it('accepts "not-sure"', () => {
      expect(validate({ productSlug: 'not-sure' }).productSlug).toBeUndefined();
    });

    it('rejects an unknown product', () => {
      expect(validate({ productSlug: 'unknown' }).productSlug).toBe(MSG.INTEREST_REQUIRED);
    });
  });

  describe('preferredDate', () => {
    it.each([
      ['2026-12-01', undefined],
      ['2027-12-01', undefined],
      ['2026-11-30', MSG.DATE_PAST],
      ['2027-12-02', MSG.DATE_TOO_FAR],
      ['2026-02-30', MSG.DATE_INVALID],
      ['01/12/2026', MSG.DATE_INVALID],
    ])('"%s" → %s', (preferredDate, expected) => {
      expect(validate({ preferredDate }).preferredDate).toBe(expected);
    });
  });

  describe('business requirements, additional comments and consent', () => {
    it('allows business requirements up to 2000 characters', () => {
      expect(
        validate({ businessRequirements: 'a'.repeat(2000) }).businessRequirements
      ).toBeUndefined();
      expect(validate({ businessRequirements: 'a'.repeat(2001) }).businessRequirements).toBe(
        MSG.BUSINESS_REQUIREMENTS_TOO_LONG
      );
    });

    it('allows additional comments up to 1000 characters', () => {
      expect(validate({ additionalComments: 'a'.repeat(1000) }).additionalComments).toBeUndefined();
      expect(validate({ additionalComments: 'a'.repeat(1001) }).additionalComments).toBe(
        MSG.ADDITIONAL_COMMENTS_TOO_LONG
      );
    });

    it('requires consent', () => {
      expect(validate({ consent: false }).consent).toBe(MSG.CONSENT_REQUIRED);
    });
  });

  describe('toDemoRequestPayload', () => {
    it('trims text, normalises the phone and omits empty optional fields', () => {
      const payload = toDemoRequestPayload(
        validDemoValues({ fullName: '  Ravi  ', phoneNumber: ' 98765 43210 ' }),
        '/request-a-demo'
      );
      expect(payload).toEqual({
        fullName: 'Ravi',
        companyName: 'Acme Corp',
        workEmail: 'anne@acme.io',
        productSlug: 'mobility-management-platform',
        countryCode: '+91',
        phoneNumber: '9876543210',
        preferredDate: undefined,
        businessRequirements: undefined,
        additionalComments: undefined,
        consent: true,
        website: '',
        sourcePage: '/request-a-demo',
      });
    });

    it('leaves out the country code and number when no number is given', () => {
      const payload = toDemoRequestPayload(validDemoValues({ phoneNumber: '  ' }), '/');
      expect(payload).not.toHaveProperty('countryCode');
      expect(payload).not.toHaveProperty('phoneNumber');
    });

    it('keeps optional fields when provided', () => {
      const payload = toDemoRequestPayload(
        validDemoValues({
          preferredDate: '2026-12-10',
          businessRequirements: ' Fleet tracking ',
          additionalComments: ' Mornings ',
        }),
        '/request-a-demo'
      );
      expect(payload).toMatchObject({
        preferredDate: '2026-12-10',
        businessRequirements: 'Fleet tracking',
        additionalComments: 'Mornings',
      });
    });
  });
});
