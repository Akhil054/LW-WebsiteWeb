import { API_ENDPOINTS } from '@/constants/apiConstants';
import type { SubmissionResult } from '@/types/api';
import type { DemoRequestField, DemoRequestPayload } from '@/types/forms';
import { apiClient, parseApiError, parseSubmissionResponse } from '../api/apiClient';

export const DEMO_REQUEST_FIELDS: readonly DemoRequestField[] = [
  'fullName',
  'companyName',
  'workEmail',
  'productSlug',
  'countryCode',
  'phoneNumber',
  'preferredDate',
  'businessRequirements',
  'additionalComments',
  'consent',
  'website',
];

export const demoRequestService = {
  async create(payload: DemoRequestPayload): Promise<SubmissionResult> {
    try {
      const body = await apiClient.post(API_ENDPOINTS.DEMO_REQUESTS, payload);
      return parseSubmissionResponse(body);
    } catch (error) {
      throw parseApiError(error, DEMO_REQUEST_FIELDS);
    }
  },
};
