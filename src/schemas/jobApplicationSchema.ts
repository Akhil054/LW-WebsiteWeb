import { z } from 'zod';
import { FIELD_LIMITS, VALIDATION_MESSAGES } from '@/constants/validationConstants';
import { RESUME_EXTENSIONS } from '@/constants/careerConstants';
import type {
  FieldErrors,
  JobApplicationField,
  JobApplicationFormValues,
  JobApplicationPayload,
} from '@/types/forms';
import { fileExtension } from '@/utils/file';
import { normalizePhone } from '@/utils/phone';
import {
  consentSchema,
  countryCodeSchema,
  emailSchema,
  fullNameSchema,
  spamTrapSchema,
  validateWith,
} from './sharedFieldSchemas';

const MESSAGES = VALIDATION_MESSAGES;

export const getResumeError = (file: File | null): string | undefined => {
  if (!file || file.size === 0) return MESSAGES.RESUME_REQUIRED;
  if (!(RESUME_EXTENSIONS as readonly string[]).includes(fileExtension(file.name))) {
    return MESSAGES.RESUME_TYPE;
  }
  if (file.size > FIELD_LIMITS.RESUME_MAX_BYTES) return MESSAGES.RESUME_TOO_LARGE;
  return undefined;
};

export const createJobApplicationSchema = (roleSlugs: readonly string[]) =>
  z.object({
    fullName: fullNameSchema,
    email: emailSchema(MESSAGES.EMAIL_REQUIRED),
    countryCode: countryCodeSchema,
    phoneNumber: z.string(),
    jobSlug: z.string().refine((slug) => roleSlugs.includes(slug), MESSAGES.JOB_ROLE_REQUIRED),
    resume: z.custom<File | null>().superRefine((file, ctx) => {
      const message = getResumeError(file);
      if (message) ctx.addIssue({ code: 'custom', message });
    }),
    consent: consentSchema,
    website: spamTrapSchema,
  });

export const validateJobApplication = (
  values: JobApplicationFormValues,
  roleSlugs: readonly string[]
): FieldErrors<JobApplicationField> =>
  validateWith<JobApplicationField>(createJobApplicationSchema(roleSlugs), values);

export const toJobApplicationPayload = (
  values: JobApplicationFormValues,
  sourcePage: string
): JobApplicationPayload => {
  if (!values.resume) throw new Error('A validated application always has a resume');
  return {
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    countryCode: values.countryCode as JobApplicationPayload['countryCode'],
    phoneNumber: normalizePhone(values.phoneNumber.trim()),
    jobSlug: values.jobSlug,
    resume: values.resume,
    consent: true,
    website: values.website,
    sourcePage,
  };
};
