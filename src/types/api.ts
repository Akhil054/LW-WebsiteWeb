export interface ApiFieldError {
  field: string;
  message: string;
}

export interface ApiSuccessEnvelope<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiErrorEnvelope {
  success: false;
  message: string;
  errors?: ApiFieldError[];
}

export type ApiErrorKind = 'network' | 'rateLimited' | 'server' | 'validation' | 'unknown';

export interface ApiRequestError<TField extends string = string> {
  kind: ApiErrorKind;
  status: number;
  message: string;
  fieldErrors: Partial<Record<TField, string>>;
}

export interface SubmissionResult {
  id: string;
  referenceNo: string;
  createdAt: string;
  duplicate: boolean;
}
