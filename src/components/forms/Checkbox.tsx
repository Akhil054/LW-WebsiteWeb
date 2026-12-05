import type { ReactNode } from 'react';
import { FieldMessages, RequiredMark } from './FormField';
import { describedBy, errorId } from './fieldStyles';

interface CheckboxProps {
  id: string;
  name: string;
  checked: boolean;
  label: ReactNode;
  onCheckedChange: (checked: boolean) => void;
  onBlur: () => void;
  error?: string;
  required?: boolean;
}

export const Checkbox = ({
  id,
  name,
  checked,
  label,
  onCheckedChange,
  onBlur,
  error,
  required = false,
}: CheckboxProps) => (
  <div>
    <div className="flex items-start gap-3">
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(error && errorId(id))}
        onChange={(event) => onCheckedChange(event.target.checked)}
        onBlur={onBlur}
        className="mt-0.5 size-6 shrink-0 cursor-pointer rounded accent-primary"
      />
      <label htmlFor={id} className="cursor-pointer text-text-secondary">
        {label}
        {required && <RequiredMark />}
      </label>
    </div>
    <FieldMessages id={id} error={error} />
  </div>
);
