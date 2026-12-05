'use client';

import { useEffect, type FormEvent, type ReactNode } from 'react';
import { FORM_ACTIONS } from '@/constants/formConstants';
import { Button } from '@/components/ui/Button';
import { FormStatus } from './FormStatus';

interface FormShellProps {
  id: string;
  title: string;
  intro?: string;
  submitLabel: string;
  isSubmitting: boolean;
  firstInvalidFieldId: string | null;
  errorFocusKey: number;
  requestError: string | null;
  fallbackEmail: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
}

export const FormShell = ({
  id,
  title,
  intro,
  submitLabel,
  isSubmitting,
  firstInvalidFieldId,
  errorFocusKey,
  requestError,
  fallbackEmail,
  onSubmit,
  children,
}: FormShellProps) => {
  const titleId = `${id}-title`;

  useEffect(() => {
    if (errorFocusKey === 0 || !firstInvalidFieldId) return;
    const field = document.getElementById(firstInvalidFieldId);
    field?.focus({ preventScroll: true });
    field?.scrollIntoView({ block: 'center' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [errorFocusKey]);
  return (
    <form
      id={id}
      noValidate
      aria-labelledby={titleId}
      aria-busy={isSubmitting}
      onSubmit={onSubmit}
      className="relative rounded-panel border border-border bg-white p-6 shadow-md lg:p-8"
    >
      <h2 id={titleId} tabIndex={-1} className="text-h3 focus:outline-none">
        {title}
      </h2>
      {intro && <p className="mt-2 mb-6 text-text-secondary">{intro}</p>}
      <FormStatus message={requestError} fallbackEmail={fallbackEmail} />
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
      <Button
        type="submit"
        size="lg"
        icon="arrowRight"
        isLoading={isSubmitting}
        loadingText={FORM_ACTIONS.SUBMITTING}
        className="mt-8 w-full sm:w-auto"
      >
        {submitLabel}
      </Button>
    </form>
  );
};
