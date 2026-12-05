'use client';

import { useCallback, useMemo, useState, type FormEvent } from 'react';
import { FORM_MESSAGES } from '@/constants/formConstants';
import type { SubmissionResult } from '@/types/api';
import type { FieldErrors } from '@/types/forms';
import { useFormFields } from './useFormFields';
import { useFormSubmit } from './useFormSubmit';

export interface SharedEnquiryValues {
  fullName: string;
  countryCode: string;
  phoneNumber: string;
  consent: boolean;
  website: string;
}

interface UseEnquiryFormOptions<TValues, TField extends string, TPayload> {
  formId: string;
  initialValues: TValues;
  fieldOrder: readonly TField[];
  validate: (values: TValues) => FieldErrors<TField>;
  toPayload: (values: TValues, sourcePage: string) => TPayload;
  send: (payload: TPayload) => Promise<SubmissionResult>;
}

type StringField<TValues, TField extends keyof TValues> = {
  [K in TField]: TValues[K] extends string ? K : never;
}[TField];

export const useEnquiryForm = <
  TValues extends SharedEnquiryValues,
  TField extends keyof TValues & string,
  TPayload,
>({
  formId,
  initialValues,
  fieldOrder,
  validate,
  toPayload,
  send,
}: UseEnquiryFormOptions<TValues, TField, TPayload>) => {
  const fields = useFormFields<TValues, TField>(initialValues, validate);
  const submission = useFormSubmit<TPayload, TField>(send, FORM_MESSAGES.UNKNOWN_ERROR);
  const [errorFocusKey, setErrorFocusKey] = useState(0);
  const { values, errors, setValue, markTouched, touchAll, applyServerErrors } = fields;

  const fieldId = useCallback((field: TField) => `${formId}-${field}`, [formId]);

  const bindText = <K extends StringField<TValues, TField>>(field: K) => ({
    id: fieldId(field),
    name: field,
    value: values[field] as string,
    error: errors[field],
    onValueChange: (value: string) => setValue(field, value as TValues[K]),
    onBlur: () => markTouched(field),
  });

  const field = (name: keyof SharedEnquiryValues) => name as TField;

  const bindPhone = () => ({
    id: fieldId(field('phoneNumber')),
    countryCodeId: fieldId(field('countryCode')),
    countryCode: values.countryCode,
    phoneNumber: values.phoneNumber,
    onCountryCodeChange: (value: string) =>
      setValue(field('countryCode'), value as TValues[TField]),
    onPhoneNumberChange: (value: string) =>
      setValue(field('phoneNumber'), value as TValues[TField]),
    onCountryCodeBlur: () => markTouched(field('countryCode')),
    onPhoneNumberBlur: () => markTouched(field('phoneNumber')),
    error: errors[field('phoneNumber')],
    countryCodeError: errors[field('countryCode')],
  });

  const bindConsent = () => ({
    id: fieldId(field('consent')),
    checked: values.consent,
    error: errors[field('consent')],
    onCheckedChange: (checked: boolean) => setValue(field('consent'), checked as TValues[TField]),
    onBlur: () => markTouched(field('consent')),
  });

  const bindSpamTrap = () => ({
    id: fieldId(field('website')),
    value: values.website,
    onValueChange: (value: string) => setValue(field('website'), value as TValues[TField]),
  });

  const firstInvalidFieldId = useMemo(() => {
    const field = fieldOrder.find((candidate) => errors[candidate]);
    return field ? fieldId(field) : null;
  }, [errors, fieldId, fieldOrder]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const clientErrors = touchAll();
      if (Object.keys(clientErrors).length > 0) {
        setErrorFocusKey((count) => count + 1);
        return;
      }
      const outcome = await submission.submit(toPayload(values, window.location.pathname));
      if (outcome && !outcome.ok && Object.keys(outcome.error.fieldErrors).length > 0) {
        applyServerErrors(outcome.error.fieldErrors);
        setErrorFocusKey((count) => count + 1);
      }
    },
    [applyServerErrors, submission, toPayload, touchAll, values]
  );

  const requestError =
    submission.status === 'error' && submission.error?.kind !== 'validation'
      ? submission.error
      : null;

  return {
    values,
    errors,
    setValue,
    markTouched,
    fieldId,
    bindText,
    bindPhone,
    bindConsent,
    bindSpamTrap,
    firstInvalidFieldId,
    errorFocusKey,
    requestError,
    isSubmitting: submission.status === 'submitting',
    result: submission.status === 'success' ? submission.result : null,
    handleSubmit,
  };
};
