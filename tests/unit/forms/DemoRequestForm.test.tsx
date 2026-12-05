import { render, screen, waitFor } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { FORM_MESSAGES } from '@/constants/formConstants';
import { VALIDATION_MESSAGES as MSG } from '@/constants/validationConstants';
import { DemoRequestForm } from '@/app/request-a-demo/components/DemoRequestForm';
import { demoRequestService } from '@/services/demoRequest/demoRequestService';
import { apiError, deferred, field, fieldError, SUBMISSION, type } from './helpers';

vi.mock('@/services/demoRequest/demoRequestService', () => ({
  demoRequestService: { create: vi.fn() },
}));

const create = vi.mocked(demoRequestService.create);

const renderForm = (initialProductSlug?: string) =>
  render(
    <DemoRequestForm
      title="Book your demo"
      productOptions={[
        { value: 'mobility-management-platform', label: 'Mobility Management Platform' },
        { value: 'society-management-system', label: 'Society Management System' },
      ]}
      initialProductSlug={initialProductSlug}
      fallbackEmail="contact@leadwisdoms.com"
    />
  );

const submit = (user: UserEvent) =>
  user.click(screen.getByRole('button', { name: /request my demo/i }));

const fillValid = async (user: UserEvent) => {
  await type(user, /^full name/i, 'Anne Smith');
  await type(user, /^business email/i, 'anne@acme.io');
  await type(user, /^contact number/i, '9876543210');
  await type(user, /^company name/i, 'Acme');
  await user.selectOptions(field(/^product or service of interest/i), 'society-management-system');
  await user.click(field(/i agree to the/i));
};

beforeEach(() => {
  create.mockReset();
});

describe('DemoRequestForm', () => {
  it('marks required fields visually and for screen readers', () => {
    renderForm();
    expect(screen.getByText('Full name', { exact: false }).closest('label')).toHaveTextContent(
      '(required)'
    );
    expect(screen.getByRole('group', { name: /contact number/i })).toHaveTextContent('(optional)');
    expect(field(/^contact number/i)).not.toBeRequired();
    expect(field(/^business requirements/i).closest('div')?.parentElement).toHaveTextContent(
      '(optional)'
    );
    expect(field(/^additional comments/i).closest('div')?.parentElement).toHaveTextContent(
      '(optional)'
    );
    expect(screen.queryByLabelText(/^job title/i)).not.toBeInTheDocument();
    expect(field(/^business email/i)).toHaveAttribute('autocomplete', 'email');
    expect(field(/^contact number/i)).toHaveAttribute('autocomplete', 'tel-national');
    expect(field(/^company name/i)).toHaveAttribute('autocomplete', 'organization');
  });

  it('shows required errors under each field, focuses the first one and does not submit', async () => {
    const user = userEvent.setup();
    renderForm();
    await submit(user);

    expect(screen.queryByText(/there are problems with/i)).not.toBeInTheDocument();
    expect(fieldError('demo-fullName')).toBe(MSG.NAME_REQUIRED);
    expect(fieldError('demo-workEmail')).toBe(MSG.BUSINESS_EMAIL_REQUIRED);
    expect(fieldError('demo-phoneNumber')).toBeUndefined();
    expect(fieldError('demo-companyName')).toBe(MSG.COMPANY_REQUIRED);
    expect(fieldError('demo-productSlug')).toBe(MSG.INTEREST_REQUIRED);
    expect(fieldError('demo-consent')).toBe(MSG.CONSENT_REQUIRED);
    expect(field(/^full name/i)).toHaveFocus();
    expect(field(/^full name/i)).toHaveAttribute('aria-invalid', 'true');
    expect(field(/^full name/i)).toHaveAttribute('aria-describedby', 'demo-fullName-error');
    expect(create).not.toHaveBeenCalled();
  });

  it('focuses the first remaining invalid field on the next submit', async () => {
    const user = userEvent.setup();
    renderForm();
    await type(user, /^full name/i, 'Ravi Kumar');
    await type(user, /^business email/i, 'ravi@example.com');
    await submit(user);
    expect(field(/^company name/i)).toHaveFocus();
  });

  it('validates email on blur, then live once touched', async () => {
    const user = userEvent.setup();
    renderForm();
    await user.type(field(/^business email/i), 'anne@');
    expect(fieldError('demo-workEmail')).toBeUndefined();
    await user.tab();
    expect(fieldError('demo-workEmail')).toBe(MSG.EMAIL_INVALID);
    await user.type(field(/^business email/i), 'acme.io');
    expect(fieldError('demo-workEmail')).toBeUndefined();
  });

  it('applies the +91 phone rule', async () => {
    const user = userEvent.setup();
    renderForm();
    await type(user, /^contact number/i, '5123456789');
    await user.tab();
    expect(fieldError('demo-phoneNumber')).toBe(MSG.PHONE_INDIA);
    await type(user, /^contact number/i, '98765 43210');
    expect(fieldError('demo-phoneNumber')).toBeUndefined();
  });

  it('applies the international phone rule for other country codes', async () => {
    const user = userEvent.setup();
    renderForm();
    await user.selectOptions(field(/^country code/i), '+44');
    await type(user, /^contact number/i, '12345');
    await user.tab();
    expect(fieldError('demo-phoneNumber')).toBe(MSG.PHONE_INTL);
    await type(user, /^contact number/i, '2079460958');
    expect(fieldError('demo-phoneNumber')).toBeUndefined();
  });

  it('requires consent and clears the error once checked', async () => {
    const user = userEvent.setup();
    renderForm('mobility-management-platform');
    await submit(user);
    expect(fieldError('demo-consent')).toBe(MSG.CONSENT_REQUIRED);
    await user.click(field(/i agree to the/i));
    expect(fieldError('demo-consent')).toBeUndefined();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy-policy'
    );
  });

  it('pre-selects the product passed in', () => {
    renderForm('society-management-system');
    expect(field(/^product or service of interest/i)).toHaveValue('society-management-system');
  });

  it('submits the payload and shows the success panel with the reference number', async () => {
    const user = userEvent.setup();
    create.mockResolvedValueOnce(SUBMISSION);
    renderForm();
    await fillValid(user);
    await submit(user);

    expect(create).toHaveBeenCalledWith({
      fullName: 'Anne Smith',
      workEmail: 'anne@acme.io',
      countryCode: '+91',
      phoneNumber: '9876543210',
      companyName: 'Acme',
      jobTitle: undefined,
      productSlug: 'society-management-system',
      preferredDate: undefined,
      message: undefined,
      consent: true,
      website: '',
      sourcePage: '/',
    });
    const heading = await screen.findByRole('heading', { name: FORM_MESSAGES.DEMO_SUCCESS_TITLE });
    expect(heading).toHaveFocus();
    expect(screen.getByText('LW-TEST-0001')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /request my demo/i })).not.toBeInTheDocument();
  });

  it('maps server field errors onto inputs and clears them on edit', async () => {
    const user = userEvent.setup();
    create.mockRejectedValueOnce(
      apiError({ kind: 'validation', status: 400, fieldErrors: { workEmail: 'Already used.' } })
    );
    renderForm();
    await fillValid(user);
    await submit(user);

    await waitFor(() => expect(fieldError('demo-workEmail')).toBe('Already used.'));
    expect(field(/^business email/i)).toHaveFocus();
    await user.type(field(/^business email/i), 'x');
    expect(fieldError('demo-workEmail')).toBeUndefined();
  });

  it('shows a friendly network error and keeps the user input', async () => {
    const user = userEvent.setup();
    create.mockRejectedValueOnce(
      apiError({ kind: 'network', message: FORM_MESSAGES.NETWORK_ERROR })
    );
    renderForm();
    await fillValid(user);
    await submit(user);

    expect(await screen.findByRole('alert')).toHaveTextContent(FORM_MESSAGES.NETWORK_ERROR);
    expect(screen.getByRole('link', { name: 'contact@leadwisdoms.com' })).toBeInTheDocument();
    expect(field(/^full name/i)).toHaveValue('Anne Smith');
    expect(screen.getByRole('button', { name: /request my demo/i })).toBeEnabled();
  });

  it('disables the button while sending and ignores a second click', async () => {
    const user = userEvent.setup();
    const pending = deferred<typeof SUBMISSION>();
    create.mockReturnValueOnce(pending.promise);
    renderForm();
    await fillValid(user);
    await submit(user);

    const button = screen.getByRole('button', { name: /sending/i });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    await user.click(button);
    expect(create).toHaveBeenCalledTimes(1);
    pending.resolve(SUBMISSION);
    expect(await screen.findByText('LW-TEST-0001')).toBeInTheDocument();
  });
});
