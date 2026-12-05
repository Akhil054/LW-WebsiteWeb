import { screen } from '@testing-library/react';
import type { UserEvent } from '@testing-library/user-event';
import type { ApiRequestError, SubmissionResult } from '@/types/api';

export const SUBMISSION: SubmissionResult = {
  id: '1',
  referenceNo: 'LW-TEST-0001',
  createdAt: '2026-12-01T10:00:00.000Z',
  duplicate: false,
};

export const apiError = <T extends string>(
  overrides: Partial<ApiRequestError<T>>
): ApiRequestError<T> => ({
  kind: 'unknown',
  status: 0,
  message: 'Error',
  fieldErrors: {},
  ...overrides,
});

export const field = (name: RegExp) => screen.getByLabelText(name);

export const type = async (user: UserEvent, name: RegExp, value: string) => {
  const input = field(name);
  await user.clear(input);
  if (value) await user.type(input, value);
};

export const fieldError = (id: string) => document.getElementById(`${id}-error`)?.textContent;

export const deferred = <T>() => {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((res) => {
    resolve = res;
  });
  return { promise, resolve };
};
