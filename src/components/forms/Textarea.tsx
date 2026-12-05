import { FIELD_LIMITS } from '@/constants/validationConstants';
import { FORM_HINTS } from '@/constants/formConstants';
import { cn } from '@/utils/cn';
import { FormField } from './FormField';
import { describedBy, errorId, hintId, inputClass } from './fieldStyles';

interface TextareaProps {
  id: string;
  name: string;
  label: string;
  value: string;
  maxLength: number;
  onValueChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  hint?: string;
  required?: boolean;
  rows?: number;
}

export const Textarea = ({
  id,
  name,
  label,
  value,
  maxLength,
  onValueChange,
  onBlur,
  error,
  hint,
  required = false,
  rows = 5,
}: TextareaProps) => {
  const counterId = `${id}-counter`;
  const count = value.length;
  const isOver = count > maxLength;
  const isNear = count >= maxLength * FIELD_LIMITS.COUNTER_WARNING_RATIO;

  return (
    <FormField
      id={id}
      label={label}
      required={required}
      hint={hint}
      error={error}
      footer={
        <p
          id={counterId}
          className={cn(
            'mt-1.5 text-right text-small',
            isOver ? 'font-semibold text-error' : isNear ? 'text-warning-text' : 'text-text-muted'
          )}
        >
          {FORM_HINTS.counter(count, maxLength)}
        </p>
      }
    >
      <textarea
        id={id}
        name={name}
        value={value}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(hint && hintId(id), error && errorId(id), counterId)}
        onChange={(event) => onValueChange(event.target.value)}
        onBlur={onBlur}
        className={inputClass(Boolean(error), 'min-h-32 resize-y')}
      />
    </FormField>
  );
};
