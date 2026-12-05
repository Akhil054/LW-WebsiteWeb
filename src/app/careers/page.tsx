import { Suspense } from 'react';
import { APPLICATION_SECTION_ID, GENERAL_APPLICATION } from '@/constants/routeConstants';
import { LinkButton } from '@/components/ui/LinkButton';
import { ChecklistBlock } from '@/components/sections/ChecklistBlock';
import { CtaBand } from '@/components/sections/CtaBand';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { PageHero } from '@/components/sections/PageHero';
import { ProseBlock } from '@/components/sections/ProseBlock';
import { buildMetadata } from '@/utils/seo';
import { JobApplicationFromParams } from './components/JobApplicationFromParams';
import { JobList } from './components/JobList';
import { COMPANY } from '@/data/common/company';
import { SITE_CTA_BAND } from '@/data/common/cta';
import { PAGE_SEO } from '@/data/pages';
import {
  CAREERS_PAGE,
  CAREER_BENEFITS,
  EMPLOYMENT_TYPE_LABELS,
  WORK_MODE_LABELS,
} from '@/data/pages/careers';
import { fetchOpenJobs } from '@/services/job/jobService';

export const metadata = buildMetadata(PAGE_SEO.careers);

export const revalidate = 60;

const { application } = CAREERS_PAGE;

const CareersPage = async () => {
  const { benefits, generalCta } = CAREERS_PAGE;
  const jobs = await fetchOpenJobs();
  const applicationTitles: Record<string, string> = {
    ...Object.fromEntries(jobs.map((job) => [job.slug, application.title(job.title)])),
    [GENERAL_APPLICATION]: application.generalRoleTitle,
  };
  return (
    <>
      <PageHero {...CAREERS_PAGE.hero} />
      <ProseBlock id="culture" {...CAREERS_PAGE.culture} />
      <ChecklistBlock id="opportunities" {...CAREERS_PAGE.opportunities} tone="subtle" />
      <FeatureGrid id="benefits" title={benefits.title} items={CAREER_BENEFITS} />
      <JobList
        id="openings"
        {...CAREERS_PAGE.openings}
        tone="subtle"
        jobs={jobs}
        text={CAREERS_PAGE.job}
        employmentTypeLabels={EMPLOYMENT_TYPE_LABELS}
        workModeLabels={WORK_MODE_LABELS}
        noOpenings={CAREERS_PAGE.noOpenings}
        applyLabel={CAREERS_PAGE.applyLabel}
        applyAriaLabel={CAREERS_PAGE.applyAriaLabel}
        footer={
          <LinkButton href={generalCta.href} variant={generalCta.variant} icon={generalCta.icon}>
            {generalCta.label}
          </LinkButton>
        }
      />
      <div id={APPLICATION_SECTION_ID}>
        <Suspense fallback={null}>
          <JobApplicationFromParams
            titles={applicationTitles}
            intro={application.intro}
            fallbackEmail={COMPANY.email}
          />
        </Suspense>
      </div>
      <CtaBand {...SITE_CTA_BAND} />
    </>
  );
};

export default CareersPage;
