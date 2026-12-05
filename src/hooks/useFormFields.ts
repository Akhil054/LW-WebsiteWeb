'use client';

import { useCallback, useMemo, useState } from 'react';
import type { FieldErrors } from '@/types/forms';

type Touched<TField extends string> = Partial<Record<TField, boolean>>;

export const useFormFields = <TValues extends object, TField extends keyof TValues & string>(
  initialValues: TValues,
  validate: (values: TValues) => FieldErrors<TField>
) => {
  const [values, setValues] = useState<TValues>(initialValues);
  const [touched, setTouched] = useState<Touched<TField>>({});
  const [serverErrors, setServerErrors] = useState<FieldErrors<TField>>({});

  const clientErrors = useMemo(() => validate(values), [validate, values]);

  const errors = useMemo(() => {
    const visible: FieldErrors<TField> = {};
    const fields = new Set<TField>([
      ...(Object.keys(clientErrors) as TField[]),
      ...(Object.keys(serverErrors) as TField[]),
    ]);
    for (const field of fields) {
      const message = serverErrors[field] ?? (touched[field] ? clientErrors[field] : undefined);
      if (message) visible[field] = message;
    }
    return visible;
  }, [clientErrors, serverErrors, touched]);

  const setValue = useCallback(<K extends TField>(field: K, value: TValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setServerErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }, []);

  const markTouched = useCallback((field: TField) => {
    setTouched((current) => (current[field] ? current : { ...current, [field]: true }));
  }, []);

  const touchAll = useCallback((): FieldErrors<TField> => {
    const all = Object.keys(values) as TField[];
    setTouched(Object.fromEntries(all.map((field) => [field, true])) as Touched<TField>);
    return clientErrors;
  }, [clientErrors, values]);

  const applyServerErrors = useCallback((fieldErrors: FieldErrors<TField>) => {
    setServerErrors(fieldErrors);
  }, []);

  return { values, errors, setValue, markTouched, touchAll, applyServerErrors };
};
