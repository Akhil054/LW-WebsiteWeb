'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { APPLICATION_SECTION_ID } from '@/constants/routeConstants';
import { Section } from '@/components/ui/Section';
import { getApplicationRole } from '@/utils/prefill';
import { APPLICATION_FORM_ID, JobApplicationForm } from './JobApplicationForm';

interface JobApplicationFromParamsProps {
  titles: Record<string, string>;
  intro: string;
  fallbackEmail: string;
}


export const JobApplicationFromParams = ({
  titles,
  intro,
  fallbackEmail,
}: JobApplicationFromParamsProps) => {
  const params = useSearchParams();
  const role = getApplicationRole(params, titles);

  useEffect(() => {
    if (!role) return;
    document.getElementById(APPLICATION_SECTION_ID)?.scrollIntoView({ block: 'start' });
    document.getElementById(`${APPLICATION_FORM_ID}-title`)?.focus({ preventScroll: true });
  }, [role]);

  if (!role) return null;
  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <JobApplicationForm
          key={role}
          title={titles[role] ?? ''}
          intro={intro}
          roleSlug={role}
          roleSlugs={Object.keys(titles)}
          fallbackEmail={fallbackEmail}
        />
      </div>
    </Section>
  );
};
