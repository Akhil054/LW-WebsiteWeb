import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { JobList } from '@/app/careers/components/JobList';
import { CAREERS_PAGE, EMPLOYMENT_TYPE_LABELS, WORK_MODE_LABELS } from '@/data/pages/careers';
import type { Job } from '@/types/job';

export const QA_JOB: Job = {
  slug: 'qa-engineer',
  title: 'QA Engineer',
  headline: 'Plan and run testing across our web and mobile apps.',
  requirements: ['1+ year of testing', 'Basic SQL'],
  responsibilities: ['Write test plans', 'Report and verify bugs'],
  experienceMinYears: 1,
  experienceMaxYears: 3,
  employmentType: 'full_time',
  workMode: 'hybrid',
  location: 'Bengaluru, India',
  applicationDeadline: '2027-01-31',
};

const INTERN: Job = {
  ...QA_JOB,
  slug: 'backend-intern',
  title: 'Backend Intern',
  experienceMinYears: 0,
  experienceMaxYears: 0,
  employmentType: 'internship',
  workMode: 'remote',
  applicationDeadline: null,
};

const renderList = (jobs: Job[]) =>
  render(
    <JobList
      id="openings"
      title="Current Openings"
      jobs={jobs}
      text={CAREERS_PAGE.job}
      employmentTypeLabels={EMPLOYMENT_TYPE_LABELS}
      workModeLabels={WORK_MODE_LABELS}
      noOpenings={CAREERS_PAGE.noOpenings}
      applyLabel="Apply"
      applyAriaLabel={CAREERS_PAGE.applyAriaLabel}
    />
  );

const card = (title: string) => screen.getByRole('heading', { name: title }).closest('details')!;

describe('JobList', () => {
  it('shows each job collapsed with its key facts', () => {
    renderList([QA_JOB, INTERN]);
    const qa = card('QA Engineer');
    expect(qa).not.toHaveAttribute('open');
    for (const fact of [
      'Full-time',
      'Hybrid',
      'Bengaluru, India',
      '1–3 years',
      'Apply by 31 Jan 2027',
    ]) {
      expect(within(qa).getByText(fact)).toBeVisible();
    }
    const intern = card('Backend Intern');
    expect(within(intern).getByText('Internship')).toBeInTheDocument();
    expect(within(intern).getByText('Remote')).toBeInTheDocument();
    expect(within(intern).getByText('Freshers')).toBeInTheDocument();
    expect(within(intern).queryByText(/Apply by/)).not.toBeInTheDocument();
    expect(qa.closest('li')).toHaveAttribute('id', 'qa-engineer');
  });

  it('expands to the headline, requirements, responsibilities and Apply', async () => {
    const user = userEvent.setup();
    renderList([QA_JOB]);
    const qa = card('QA Engineer');
    await user.click(within(qa).getByRole('heading', { name: 'QA Engineer' }));
    expect(qa).toHaveAttribute('open');
    expect(within(qa).getByText(QA_JOB.headline)).toBeVisible();
    expect(within(qa).getByRole('heading', { name: 'Requirements' })).toBeVisible();
    expect(within(qa).getByText('Basic SQL')).toBeVisible();
    expect(within(qa).getByText('Report and verify bugs')).toBeVisible();
    expect(within(qa).getByRole('link', { name: 'Apply for QA Engineer' })).toHaveAttribute(
      'href',
      '/careers?role=qa-engineer#apply'
    );
  });

  it('says so when there are no openings', () => {
    renderList([]);
    expect(screen.getByText(CAREERS_PAGE.noOpenings)).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
