import { ENQUIRY_TYPE_VALUES } from '@/constants/enquiryConstants';
import { VALIDATION_MESSAGES as MSG } from '@/constants/validationConstants';
import { toContactEnquiryPayload, validateContactEnquiry } from '@/schemas/contactEnquirySchema';
import type { ContactEnquiryFormValues } from '@/types/forms';
import { validContactValues } from '../fixtures/formValues';

const validate = (overrides: Partial<ContactEnquiryFormValues> = {}) =>
  validateContactEnquiry(validContactValues(overrides));

describe('contactEnquirySchema', () => {
  it('accepts a complete, valid enquiry', () => {
    expect(validate()).toEqual({});
  });

  it('reports every required field on an empty form', () => {
    expect(
      validate({
        fullName: '',
        email: '',
        phoneNumber: '',
        enquiryType: '',
        message: '',
        consent: false,
      })
    ).toEqual({
      fullName: MSG.NAME_REQUIRED,
      email: MSG.EMAIL_REQUIRED,
      phoneNumber: MSG.PHONE_REQUIRED,
      enquiryType: MSG.ENQUIRY_TYPE_REQUIRED,
      message: MSG.MESSAGE_REQUIRED,
      consent: MSG.CONSENT_REQUIRED,
    });
  });

  it.each(ENQUIRY_TYPE_VALUES)('accepts enquiry type %s', (enquiryType) => {
    expect(validate({ enquiryType }).enquiryType).toBeUndefined();
  });

  it('rejects an unknown enquiry type', () => {
    expect(validate({ enquiryType: 'GENERAL' }).enquiryType).toBe(MSG.ENQUIRY_TYPE_REQUIRED);
  });

  it('accepts all seven PBI enquiry types', () => {
    for (const enquiryType of ENQUIRY_TYPE_VALUES) {
      expect(validate({ enquiryType }).enquiryType).toBeUndefined();
    }
  });

  it.each([
    ['empty', '', MSG.SUBJECT_REQUIRED],
    ['too short', 'Hi', MSG.SUBJECT_LENGTH],
    ['too long', 'a'.repeat(151), MSG.SUBJECT_LENGTH],
    ['valid', 'Pricing question', undefined],
  ])('subject %s', (_label, subject, expected) => {
    expect(validate({ subject }).subject).toBe(expected);
  });

  it('rejects an invalid email', () => {
    expect(validate({ email: 'ravi@' }).email).toBe(MSG.EMAIL_INVALID);
  });

  it.each([
    ['too short', 'a'.repeat(9), MSG.CONTACT_MESSAGE_LENGTH],
    ['minimum', 'a'.repeat(10), undefined],
    ['maximum', 'a'.repeat(2000), undefined],
    ['too long', 'a'.repeat(2001), MSG.CONTACT_MESSAGE_LENGTH],
  ])('message %s', (_label, message, expected) => {
    expect(validate({ message }).message).toBe(expected);
  });

  it('company is optional but must be 2–150 characters when given', () => {
    expect(validate({ companyName: '' }).companyName).toBeUndefined();
    expect(validate({ companyName: 'A' }).companyName).toBe(MSG.COMPANY_LENGTH);
    expect(validate({ companyName: 'Acme' }).companyName).toBeUndefined();
  });

  it('validates the phone even when enquiry type is missing', () => {
    expect(validate({ enquiryType: '', phoneNumber: '12' }).phoneNumber).toBe(MSG.PHONE_INDIA);
  });

  it('applies international phone rules for non-Indian codes', () => {
    expect(validate({ countryCode: '+971', phoneNumber: '501234567' }).phoneNumber).toBeUndefined();
    expect(validate({ countryCode: '+971', phoneNumber: '50123' }).phoneNumber).toBe(
      MSG.PHONE_INTL
    );
  });

  it('builds the payload, omitting an empty company', () => {
    expect(toContactEnquiryPayload(validContactValues(), '/contact-us')).toEqual({
      fullName: 'Ravi Kumar',
      email: 'ravi@example.com',
      countryCode: '+91',
      phoneNumber: '9876543210',
      companyName: undefined,
      enquiryType: 'PRODUCT_ENQUIRY',
      subject: 'Pricing for your services',
      message: 'We would like pricing for your services.',
      consent: true,
      website: '',
      sourcePage: '/contact-us',
    });
  });
});
