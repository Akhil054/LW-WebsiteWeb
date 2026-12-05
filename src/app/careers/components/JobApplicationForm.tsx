'use client';

import { useCallback } from 'react';
import { DEFAULT_COUNTRY_CODE } from '@/constants/phoneConstants';
import { FORM_ACTIONS, FORM_HINTS, FORM_LABELS, FORM_MESSAGES } from '@/constants/formConstants';
import { RESUME_ACCEPT } from '@/constants/careerConstants';
import { useEnquiryForm } from '@/hooks/useEnquiryForm';
import { toJobApplicationPayload, validateJobApplication } from '@/schemas/jobApplicationSchema';
import { jobApplicationService } from '@/services/jobApplication/jobApplicationService';
import type {
  JobApplicationField,
  JobApplicationFormValues,
  JobApplicationPayload,
} from '@/types/forms';
import { FormFooterFields } from '@/components/forms/FormFooterFields';
import { ContactFields } from '@/components/forms/ContactFields';
import { FileInput } from './FileInput';
import { FormShell } from '@/components/forms/FormShell';
import { SuccessPanel } from '@/components/forms/SuccessPanel';

export const APPLICATION_FORM_ID = 'job-application-form';

const FIELD_ORDER: readonly JobApplicationField[] = [
  'fullName',
  'email',
  'countryCode',
  'phoneNumber',
  'resume',
  'consent',
];

export interface JobApplicationFormProps {
  title: string;
  intro: string;
  roleSlug: string;
  roleSlugs: readonly string[];
  fallbackEmail: string;
}

export const JobApplicationForm = ({
  title,
  intro,
  roleSlug,
  roleSlugs,
  fallbackEmail,
}: JobApplicationFormProps) => {
  const validate = useCallback(
    (values: JobApplicationFormValues) => validateJobApplication(values, roleSlugs),
    [roleSlugs]
  );

  const form = useEnquiryForm<JobApplicationFormValues, JobApplicationField, JobApplicationPayload>(
    {
      formId: 'application',
      initialValues: {
        fullName: '',
        email: '',
        countryCode: DEFAULT_COUNTRY_CODE,
        phoneNumber: '',
        jobSlug: roleSlug,
        resume: null,
        consent: false,
        website: '',
      },
      fieldOrder: FIELD_ORDER,
      validate,
      toPayload: toJobApplicationPayload,
      send: jobApplicationService.create,
    }
  );

  if (form.result) {
    return (
      <SuccessPanel
        title={FORM_MESSAGES.APPLICATION_SUCCESS_TITLE}
        body={FORM_MESSAGES.APPLICATION_SUCCESS_BODY}
        referenceNo={form.result.referenceNo}
      />
    );
  }

  return (
    <FormShell
      id={APPLICATION_FORM_ID}
      title={title}
      intro={intro}
      submitLabel={FORM_ACTIONS.APPLICATION_SUBMIT}
      isSubmitting={form.isSubmitting}
      firstInvalidFieldId={form.firstInvalidFieldId}
      errorFocusKey={form.errorFocusKey}
      requestError={form.requestError?.message ?? form.errors.jobSlug ?? null}
      fallbackEmail={fallbackEmail}
      onSubmit={form.handleSubmit}
    >
      <ContactFields
        fullName={form.bindText('fullName')}
        email={form.bindText('email')}
        emailLabel={FORM_LABELS.EMAIL}
        phone={form.bindPhone()}
      />
      <div className="sm:col-span-2">
        <FileInput
          id={form.fieldId('resume')}
          name="resume"
          label={FORM_LABELS.RESUME}
          hint={FORM_HINTS.RESUME}
          accept={RESUME_ACCEPT}
          file={form.values.resume}
          error={form.errors.resume}
          required
          onFileChange={(file) => form.setValue('resume', file)}
          onBlur={() => form.markTouched('resume')}
        />
      </div>
      <FormFooterFields consent={form.bindConsent()} spamTrap={form.bindSpamTrap()} />
    </FormShell>
  );
};
