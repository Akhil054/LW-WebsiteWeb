import { API_ENDPOINTS } from '@/constants/apiConstants';
import type { SubmissionResult } from '@/types/api';
import type { ContactEnquiryField, ContactEnquiryPayload } from '@/types/forms';
import { apiClient, parseApiError, parseSubmissionResponse } from '../api/apiClient';

export const CONTACT_ENQUIRY_FIELDS: readonly ContactEnquiryField[] = [
  'fullName',
  'email',
  'countryCode',
  'phoneNumber',
  'companyName',
  'enquiryType',
  'subject',
  'message',
  'consent',
  'website',
];

export const contactEnquiryService = {
  async create(payload: ContactEnquiryPayload): Promise<SubmissionResult> {
    try {
      const body = await apiClient.post(API_ENDPOINTS.CONTACT_ENQUIRIES, payload);
      return parseSubmissionResponse(body);
    } catch (error) {
      throw parseApiError(error, CONTACT_ENQUIRY_FIELDS);
    }
  },
};
