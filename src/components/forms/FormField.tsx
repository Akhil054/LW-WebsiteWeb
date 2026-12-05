import type { ReactNode } from 'react';
import { FORM_LABELS } from '@/constants/formConstants';
import { UI_LABELS } from '@/constants/uiConstants';
import { Icon } from '@/components/ui/Icon';
import { errorId, hintId } from './fieldStyles';

export const RequiredMark = () => (
  <>
    <span aria-hidden="true" className="ml-0.5 text-error">
      {FORM_LABELS.REQUIRED_MARK}
    </span>
    <span className="sr-only"> {UI_LABELS.REQUIRED_SR}</span>
  </>
);

export const OptionalMark = () => (
  <span className="ml-1 font-normal text-text-muted">{FORM_LABELS.OPTIONAL}</span>
);

interface FieldMessageProps {
  id: string;
  hint?: string;
  error?: string;
}

export const FieldMessages = ({ id, hint, error }: FieldMessageProps) => (
  <>
    {hint && (
      <p id={hintId(id)} className="mt-1.5 text-small text-text-secondary">
        {hint}
      </p>
    )}
    {error && (
      <p id={errorId(id)} className="mt-1.5 flex gap-1.5 text-small font-medium text-error">
        <Icon name="circleAlert" size={16} className="mt-0.5" />
        {error}
      </p>
    )}
  </>
);

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  footer?: ReactNode;
  children: ReactNode;
}

export const FormField = ({
  id,
  label,
  required = false,
  hint,
  error,
  footer,
  children,
}: FormFieldProps) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block font-semibold text-text">
      {label}
      {required ? <RequiredMark /> : <OptionalMark />}
    </label>
    {children}
    <FieldMessages id={id} hint={hint} error={error} />
    {footer}
  </div>
);
