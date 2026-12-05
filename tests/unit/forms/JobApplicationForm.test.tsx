import { render, screen, waitFor } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { FORM_MESSAGES } from '@/constants/formConstants';
import { VALIDATION_MESSAGES as MSG } from '@/constants/validationConstants';
import { JobApplicationForm } from '@/app/careers/components/JobApplicationForm';
import { jobApplicationService } from '@/services/jobApplication/jobApplicationService';
import { apiError, field, fieldError, SUBMISSION, type } from './helpers';

vi.mock('@/services/jobApplication/jobApplicationService', () => ({
  jobApplicationService: { create: vi.fn() },
}));

const create = vi.mocked(jobApplicationService.create);

const pdf = (name = 'Ravi_CV.pdf', bytes = 1200) =>
  new File([new Uint8Array(bytes)], name, { type: 'application/pdf' });

const renderForm = () =>
  render(
    <JobApplicationForm
      title="Apply for QA Engineer"
      intro="Share your details and resume."
      roleSlug="qa-engineer"
      roleSlugs={['qa-engineer', 'general']}
      fallbackEmail="contact@leadwisdoms.com"
    />
  );

const submit = (user: UserEvent) =>
  user.click(screen.getByRole('button', { name: /submit application/i }));

const fillValid = async (user: UserEvent) => {
  await type(user, /^full name/i, 'Ravi Kumar');
  await type(user, /^email address/i, 'ravi@example.com');
  await type(user, /^contact number/i, '9876543210');
  await user.upload(field(/^resume/i), pdf());
  await user.click(field(/i agree to the/i));
};

beforeEach(() => {
  create.mockReset();
});

describe('JobApplicationForm', () => {
  it('shows the role in the heading and requires a resume', async () => {
    const user = userEvent.setup();
    renderForm();
    expect(screen.getByRole('heading', { name: 'Apply for QA Engineer' })).toBeInTheDocument();
    expect(field(/^resume/i)).toHaveAttribute('accept', expect.stringContaining('.pdf'));
    await submit(user);

    expect(fieldError('application-fullName')).toBe(MSG.NAME_REQUIRED);
    expect(fieldError('application-email')).toBe(MSG.EMAIL_REQUIRED);
    expect(fieldError('application-phoneNumber')).toBe(MSG.PHONE_REQUIRED);
    expect(fieldError('application-resume')).toBe(MSG.RESUME_REQUIRED);
    expect(fieldError('application-consent')).toBe(MSG.CONSENT_REQUIRED);
    expect(field(/^full name/i)).toHaveFocus();
    expect(create).not.toHaveBeenCalled();
  });

  it.each([
    ['a .txt file', new File(['text'], 'CV.txt', { type: 'text/plain' }), MSG.RESUME_TYPE],
    ['a file over 5 MB', pdf('Big.pdf', 5_242_881), MSG.RESUME_TOO_LARGE],
  ])('rejects %s before sending', async (_label, file, message) => {
    const user = userEvent.setup({ applyAccept: false });
    renderForm();
    await user.upload(field(/^resume/i), file);
    await user.tab();
    expect(fieldError('application-resume')).toBe(message);
  });

  it('shows the chosen file and lets the visitor remove it', async () => {
    const user = userEvent.setup();
    renderForm();
    await user.upload(field(/^resume/i), pdf());
    expect(screen.getByText(/Ravi_CV\.pdf \(1 KB\)/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remove Ravi_CV.pdf' }));
    expect(screen.queryByText(/Ravi_CV\.pdf/)).not.toBeInTheDocument();
    expect(field(/^resume/i)).toHaveFocus();
  });

  it('submits the role and the file, then shows the reference number', async () => {
    const user = userEvent.setup();
    create.mockResolvedValueOnce(SUBMISSION);
    renderForm();
    await fillValid(user);
    await submit(user);

    await waitFor(() => expect(create).toHaveBeenCalledTimes(1));
    const payload = create.mock.calls[0]![0];
    expect(payload).toMatchObject({
      fullName: 'Ravi Kumar',
      email: 'ravi@example.com',
      phoneNumber: '9876543210',
      jobSlug: 'qa-engineer',
      consent: true,
    });
    expect(payload.resume.name).toBe('Ravi_CV.pdf');
    expect(
      await screen.findByRole('heading', { name: FORM_MESSAGES.APPLICATION_SUCCESS_TITLE })
    ).toBeInTheDocument();
    expect(screen.getByText('LW-TEST-0001')).toBeInTheDocument();
  });

  it('shows the API’s "role no longer open" message above the form', async () => {
    const closed =
      'This role is no longer open. Choose another opening or send a general application.';
    create.mockRejectedValueOnce(
      apiError({ kind: 'validation', status: 400, fieldErrors: { jobSlug: closed } })
    );
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await submit(user);
    expect(await screen.findByRole('alert')).toHaveTextContent(closed);
  });
});
