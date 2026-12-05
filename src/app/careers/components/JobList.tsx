import type { ReactNode } from 'react';
import type { EmploymentType, Job, WorkMode } from '@/types/job';
import type { SectionCopy } from '@/types/page';
import { ROUTE_BUILDERS } from '@/constants/routeConstants';
import { Badge } from '@/components/ui/Badge';
import { CheckList } from '@/components/ui/CheckList';
import { Icon } from '@/components/ui/Icon';
import { LinkButton } from '@/components/ui/LinkButton';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { SectionTone } from '@/components/ui/Section';
import { FadeIn } from '@/components/sections/FadeIn';
import { formatDeadline, formatExperience } from '@/utils/jobs';

export interface JobCardText {
  showDetails: string;
  hideDetails: string;
  requirements: string;
  responsibilities: string;
  applyBy: (date: string) => string;
}

interface JobListProps extends SectionCopy {
  id: string;
  jobs: Job[];
  text: JobCardText;
  employmentTypeLabels: Record<EmploymentType, string>;
  workModeLabels: Record<WorkMode, string>;
  noOpenings: string;
  applyLabel: string;
  applyAriaLabel: (title: string) => string;
  footer?: ReactNode;
  tone?: SectionTone;
}

const Notice = ({ children }: { children: ReactNode }) => (
  <p className="flex gap-3 rounded-card border border-border bg-white p-6 text-text-secondary">
    <Icon name="info" className="mt-0.5 text-primary" />
    {children}
  </p>
);


export const JobList = ({
  id,
  title,
  intro,
  jobs,
  text,
  employmentTypeLabels,
  workModeLabels,
  noOpenings,
  applyLabel,
  applyAriaLabel,
  footer,
  tone = 'default',
}: JobListProps) => {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} labelledBy={headingId} tone={tone}>
      <SectionHeading id={headingId} title={title} intro={intro} />
      <FadeIn>
        {jobs.length === 0 ? (
          <Notice>{noOpenings}</Notice>
        ) : (
          <ul className="grid gap-4">
            {jobs.map((job) => (
              <li key={job.slug} id={job.slug} className="scroll-mt-24">
                <details className="group rounded-card border border-border bg-white shadow-sm open:shadow-md">
                  <summary className="flex cursor-pointer list-none items-start gap-4 rounded-card p-6 [&::-webkit-details-marker]:hidden">
                    <span className="flex-1">
                      <h3 className="text-lg font-bold">{job.title}</h3>
                      <span className="mt-3 flex flex-wrap gap-2">
                        <Badge tone="tint">{employmentTypeLabels[job.employmentType]}</Badge>
                        <Badge tone="neutral">{workModeLabels[job.workMode]}</Badge>
                        <Badge tone="neutral">
                          <Icon name="mapPin" size={16} />
                          {job.location}
                        </Badge>
                        <Badge tone="neutral">
                          <Icon name="briefcase" size={16} />
                          {formatExperience(job.experienceMinYears, job.experienceMaxYears)}
                        </Badge>
                        {job.applicationDeadline && (
                          <Badge tone="neutral">
                            <Icon name="calendarCheck" size={16} />
                            {text.applyBy(formatDeadline(job.applicationDeadline))}
                          </Badge>
                        )}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary"
                    >
                      <span className="hidden sm:inline sm:group-open:hidden">
                        {text.showDetails}
                      </span>
                      <span className="hidden sm:group-open:inline">{text.hideDetails}</span>
                      <Icon
                        name="chevronDown"
                        className="transition-transform duration-200 group-open:rotate-180"
                      />
                    </span>
                  </summary>
                  <div className="border-t border-border px-6 pt-5 pb-6">
                    <p className="text-text-secondary">{job.headline}</p>
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <div>
                        <h4 className="mb-3 font-semibold">{text.requirements}</h4>
                        <CheckList items={job.requirements} className="gap-3" />
                      </div>
                      <div>
                        <h4 className="mb-3 font-semibold">{text.responsibilities}</h4>
                        <CheckList items={job.responsibilities} className="gap-3" />
                      </div>
                    </div>
                    <LinkButton
                      href={ROUTE_BUILDERS.careersApplication(job.slug)}
                      variant="primary"
                      icon="arrowRight"
                      ariaLabel={applyAriaLabel(job.title)}
                      className="mt-6"
                    >
                      {applyLabel}
                    </LinkButton>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        )}
      </FadeIn>
      {footer && <div className="mt-8">{footer}</div>}
    </Section>
  );
};
