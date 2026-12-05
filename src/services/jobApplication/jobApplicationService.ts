import { API_CONFIG, API_ENDPOINTS } from '@/constants/apiConstants';
import type { SubmissionResult } from '@/types/api';
import type { JobApplicationField, JobApplicationPayload } from '@/types/forms';
import { fileToBase64 } from '@/utils/file';
import { apiClient, parseApiError, parseSubmissionResponse } from '../api/apiClient';

export const JOB_APPLICATION_FIELDS: readonly JobApplicationField[] = [
  'fullName',
  'email',
  'countryCode',
  'phoneNumber',
  'jobSlug',
  'resume',
  'consent',
  'website',
];

export const jobApplicationService = {
  async create(payload: JobApplicationPayload): Promise<SubmissionResult> {
    try {
      const { resume, ...fields } = payload;
      const body = {
        ...fields,
        resume: { fileName: resume.name, contentBase64: await fileToBase64(resume) },
      };
      const response = await apiClient.post(API_ENDPOINTS.JOB_APPLICATIONS, body, {
        timeoutMs: API_CONFIG.UPLOAD_TIMEOUT_MS,
      });
      return parseSubmissionResponse(response);
    } catch (error) {
      throw parseApiError(error, JOB_APPLICATION_FIELDS);
    }
  },
};
