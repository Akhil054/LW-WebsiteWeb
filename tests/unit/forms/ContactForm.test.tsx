import { render, screen, waitFor } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { FORM_MESSAGES } from '@/constants/formConstants';
import { VALIDATION_MESSAGES as MSG } from '@/constants/validationConstants';
import { ContactForm } from '@/app/contact-us/components/ContactForm';
import { contactEnquiryService } from '@/services/contactEnquiry/contactEnquiryService';
import { apiError, field, fieldError, SUBMISSION, type } from './helpers';

vi.mock('@/services/contactEnquiry/contactEnquiryService', () => ({
  contactEnquiryService: { create: vi.fn() },
}));

const create = vi.mocked(contactEnquiryService.create);

const renderForm = (props: { initialEnquiryType?: string; initialMessage?: string } = {}) =>
  render(
    <ContactForm title="Send us a message" fallbackEmail="contact@leadwisdoms.com" {...props} />
  );

const submit = (user: UserEvent) =>
  user.click(screen.getByRole('button', { name: /send message/i }));

const fillValid = async (user: UserEvent) => {
  await type(user, /^full name/i, 'Ravi Kumar');
  await type(user, /^email address/i, 'ravi@example.com');
  await type(user, /^contact number/i, '9876543210');
  await user.selectOptions(field(/^enquiry type/i), 'PRODUCT_ENQUIRY');
  await type(user, /^subject/i, 'Pricing details');
  await type(user, /^message/i, 'We would like pricing details.');
  await user.click(field(/i agree to the/i));
};

beforeEach(() => {
  create.mockReset();
});

describe('ContactForm', () => {
  it('shows all required errors under their fields and focuses the first one', async () => {
    const user = userEvent.setup();
    renderForm();
    await submit(user);

    expect(field(/^full name/i)).toHaveFocus();
    expect(screen.queryByText(/there are problems with/i)).not.toBeInTheDocument();
    expect(fieldError('contact-fullName')).toBe(MSG.NAME_REQUIRED);
    expect(fieldError('contact-email')).toBe(MSG.EMAIL_REQUIRED);
    expect(fieldError('contact-phoneNumber')).toBe(MSG.PHONE_REQUIRED);
    expect(fieldError('contact-enquiryType')).toBe(MSG.ENQUIRY_TYPE_REQUIRED);
    expect(fieldError('contact-message')).toBe(MSG.MESSAGE_REQUIRED);
    expect(fieldError('contact-consent')).toBe(MSG.CONSENT_REQUIRED);
    expect(fieldError('contact-companyName')).toBeUndefined();
    expect(create).not.toHaveBeenCalled();
  });

  it('accepts only digits in the phone box, up to 10 for India', async () => {
    const user = userEvent.setup();
    renderForm();
    const phone = field(/^contact number/i);
    await user.type(phone, '99ab218-21456323232');
    expect(phone).toHaveValue('9921821456');
  });

  it('allows up to 14 digits for other countries', async () => {
    const user = userEvent.setup();
    renderForm();
    await user.selectOptions(field(/^country code/i), '+44');
    const phone = field(/^contact number/i);
    await user.type(phone, '1234567890123456');
    expect(phone).toHaveValue('12345678901234');
  });

  it('keeps just the national number when a full number is pasted', async () => {
    const user = userEvent.setup();
    renderForm();
    const phone = field(/^contact number/i);
    await user.click(phone);
    await user.paste('+91 98765 43210');
    expect(phone).toHaveValue('9876543210');
  });

  it('rejects an invalid email', async () => {
    const user = userEvent.setup();
    renderForm();
    await user.type(field(/^email address/i), 'ravi.example.com');
    await user.tab();
    expect(fieldError('contact-email')).toBe(MSG.EMAIL_INVALID);
  });

  it('applies +91 and international phone rules', async () => {
    const user = userEvent.setup();
    renderForm();
    await type(user, /^contact number/i, '12345');
    await user.tab();
    expect(fieldError('contact-phoneNumber')).toBe(MSG.PHONE_INDIA);
    await user.selectOptions(field(/^country code/i), '+33');
    expect(fieldError('contact-phoneNumber')).toBe(MSG.PHONE_INTL);
    await type(user, /^contact number/i, '612345678');
    expect(fieldError('contact-phoneNumber')).toBeUndefined();
  });

  it('enforces the 10-character minimum and shows a character counter', async () => {
    const user = userEvent.setup();
    renderForm();
    await user.type(field(/^message/i), 'Too short');
    await user.tab();
    expect(fieldError('contact-message')).toBe(MSG.CONTACT_MESSAGE_LENGTH);
    expect(screen.getByText('9 of 2000 characters')).toBeInTheDocument();
    expect(field(/^message/i).getAttribute('aria-describedby')).toContain(
      'contact-message-counter'
    );
  });

  it('accepts careers prefill values', () => {
    renderForm({
      initialEnquiryType: 'CAREER_OPPORTUNITIES',
      initialMessage: "I'd like to apply.",
    });
    expect(field(/^enquiry type/i)).toHaveValue('CAREER_OPPORTUNITIES');
    expect(field(/^message/i)).toHaveValue("I'd like to apply.");
  });

  it('submits and shows the reference number', async () => {
    const user = userEvent.setup();
    create.mockResolvedValueOnce(SUBMISSION);
    renderForm();
    await fillValid(user);
    await submit(user);

    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'ravi@example.com',
        enquiryType: 'PRODUCT_ENQUIRY',
        subject: 'Pricing details',
        companyName: undefined,
        consent: true,
        website: '',
      })
    );
    expect(
      await screen.findByRole('heading', { name: FORM_MESSAGES.CONTACT_SUCCESS_TITLE })
    ).toHaveFocus();
    expect(screen.getByText('LW-TEST-0001')).toBeInTheDocument();
  });

  it('maps a server error for the message field', async () => {
    const user = userEvent.setup();
    create.mockRejectedValueOnce(
      apiError({ kind: 'validation', status: 422, fieldErrors: { message: 'Contains a link.' } })
    );
    renderForm();
    await fillValid(user);
    await submit(user);
    await waitFor(() => expect(fieldError('contact-message')).toBe('Contains a link.'));
    expect(field(/^message/i)).toHaveAttribute('aria-invalid', 'true');
  });

  it.each([
    ['rateLimited', FORM_MESSAGES.RATE_LIMITED],
    ['server', FORM_MESSAGES.SERVER_ERROR],
    ['network', FORM_MESSAGES.NETWORK_ERROR],
  ] as const)('shows a friendly %s message and keeps the input', async (kind, message) => {
    const user = userEvent.setup();
    create.mockRejectedValueOnce(apiError({ kind, message }));
    renderForm();
    await fillValid(user);
    await submit(user);
    expect(await screen.findByRole('alert')).toHaveTextContent(message);
    expect(field(/^message/i)).toHaveValue('We would like pricing details.');
  });

  it('keeps the spam trap out of the accessibility tree and tab order', () => {
    renderForm();
    const spamTrap = document.getElementById('contact-website')!;
    expect(spamTrap).toHaveAttribute('tabindex', '-1');
    expect(spamTrap.closest('[aria-hidden="true"]')).not.toBeNull();
    expect(screen.queryByRole('textbox', { name: /leave this field empty/i })).toBeNull();
  });
});
