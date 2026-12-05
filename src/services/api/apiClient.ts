import axios, { isAxiosError } from 'axios';
import { z } from 'zod';
import { ENV } from '@/config/env';
import { API_CONFIG, HTTP_STATUS } from '@/constants/apiConstants';
import { FORM_MESSAGES } from '@/constants/formConstants';
import type { ApiErrorKind, ApiRequestError, SubmissionResult } from '@/types/api';

export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly body: unknown
  ) {
    super(`Request failed with status ${status}`);
    this.name = 'HttpError';
  }
}

export class NetworkError extends Error {
  constructor() {
    super('Network request failed');
    this.name = 'NetworkError';
  }
}

export class InvalidResponseError extends Error {
  constructor() {
    super('Unexpected response from server');
    this.name = 'InvalidResponseError';
  }
}

export const httpClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: API_CONFIG.TIMEOUT_MS,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
});

const toAppError = (error: unknown): Error => {
  if (isAxiosError(error)) {
    return error.response
      ? new HttpError(error.response.status, error.response.data)
      : new NetworkError();
  }
  return new NetworkError();
};

export interface RequestOptions {
  timeoutMs?: number;
}

export const apiClient = {
  async post(endpoint: string, body: unknown, options: RequestOptions = {}): Promise<unknown> {
    try {
      const response = await httpClient.post<unknown>(
        endpoint,
        body,
        options.timeoutMs ? { timeout: options.timeoutMs } : undefined
      );
      return response.data;
    } catch (error) {
      throw toAppError(error);
    }
  },
};

const submissionEnvelopeSchema = z.object({
  success: z.literal(true),
  message: z.string().optional(),
  data: z.object({
    id: z.union([z.string(), z.number()]).transform(String),
    referenceNo: z.string().min(1),
    createdAt: z.string(),
    duplicate: z.boolean().default(false),
  }),
});

export const parseSubmissionResponse = (body: unknown): SubmissionResult => {
  const parsed = submissionEnvelopeSchema.safeParse(body);
  if (!parsed.success) throw new InvalidResponseError();
  return parsed.data.data;
};

const errorEnvelopeSchema = z.object({
  message: z.string().optional(),
  errors: z.array(z.object({ field: z.string(), message: z.string() })).optional(),
});

const kindForStatus = (status: number, hasFieldErrors: boolean): ApiErrorKind => {
  if (status === HTTP_STATUS.TOO_MANY_REQUESTS) return 'rateLimited';
  if (status >= HTTP_STATUS.SERVER_ERROR) return 'server';
  if (hasFieldErrors) return 'validation';
  return 'unknown';
};

const MESSAGE_FOR_KIND: Record<ApiErrorKind, string> = {
  network: FORM_MESSAGES.NETWORK_ERROR,
  rateLimited: FORM_MESSAGES.RATE_LIMITED,
  server: FORM_MESSAGES.SERVER_ERROR,
  validation: FORM_MESSAGES.UNKNOWN_ERROR,
  unknown: FORM_MESSAGES.UNKNOWN_ERROR,
};

export const parseApiError = <TField extends string>(
  error: unknown,
  fields: readonly TField[]
): ApiRequestError<TField> => {
  if (error instanceof NetworkError) {
    return { kind: 'network', status: 0, message: MESSAGE_FOR_KIND.network, fieldErrors: {} };
  }
  if (!(error instanceof HttpError)) {
    return { kind: 'unknown', status: 0, message: MESSAGE_FOR_KIND.unknown, fieldErrors: {} };
  }
  const body = errorEnvelopeSchema.safeParse(error.body);
  const fieldErrors: Partial<Record<TField, string>> = {};
  for (const { field, message } of body.success ? (body.data.errors ?? []) : []) {
    if ((fields as readonly string[]).includes(field) && !(field in fieldErrors)) {
      fieldErrors[field as TField] = message;
    }
  }
  const hasFieldErrors = Object.keys(fieldErrors).length > 0;
  const kind = kindForStatus(error.status, hasFieldErrors);
  const serverMessage = body.success ? body.data.message : undefined;
  return {
    kind,
    status: error.status,
    message: kind === 'unknown' && serverMessage ? serverMessage : MESSAGE_FOR_KIND[kind],
    fieldErrors,
  };
};
