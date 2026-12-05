'use client';

import { useCallback, useRef, useState } from 'react';
import type { ApiRequestError, SubmissionResult } from '@/types/api';

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export type SubmitOutcome<TField extends string> =
  { ok: true; result: SubmissionResult } | { ok: false; error: ApiRequestError<TField> };

const isApiRequestError = <TField extends string>(
  value: unknown
): value is ApiRequestError<TField> =>
  typeof value === 'object' && value !== null && 'kind' in value && 'fieldErrors' in value;

const UNKNOWN_ERROR = <TField extends string>(message: string): ApiRequestError<TField> => ({
  kind: 'unknown',
  status: 0,
  message,
  fieldErrors: {},
});

export const useFormSubmit = <TPayload, TField extends string>(
  send: (payload: TPayload) => Promise<SubmissionResult>,
  unknownErrorMessage: string
) => {
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [error, setError] = useState<ApiRequestError<TField> | null>(null);
  const inFlight = useRef(false);

  const submit = useCallback(
    async (payload: TPayload): Promise<SubmitOutcome<TField> | null> => {
      if (inFlight.current) return null;
      inFlight.current = true;
      setStatus('submitting');
      setError(null);
      try {
        const submission = await send(payload);
        setResult(submission);
        setStatus('success');
        return { ok: true, result: submission };
      } catch (caught) {
        const requestError = isApiRequestError<TField>(caught)
          ? caught
          : UNKNOWN_ERROR<TField>(unknownErrorMessage);
        setError(requestError);
        setStatus('error');
        return { ok: false, error: requestError };
      } finally {
        inFlight.current = false;
      }
    },
    [send, unknownErrorMessage]
  );

  return { status, result, error, submit };
};
