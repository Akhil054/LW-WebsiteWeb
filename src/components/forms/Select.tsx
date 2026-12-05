import type { SelectOption } from '@/types/forms';
import { Icon } from '@/components/ui/Icon';
import { FormField } from './FormField';
import { describedBy, errorId, hintId, inputClass } from './fieldStyles';

interface SelectProps {
  id: string;
  name: string;
  label: string;
  value: string;
  options: readonly SelectOption[];
  placeholder?: string;
  onValueChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  hint?: string;
  required?: boolean;
}

export const Select = ({
  id,
  name,
  label,
  value,
  options,
  placeholder,
  onValueChange,
  onBlur,
  error,
  hint,
  required = false,
}: SelectProps) => (
  <FormField id={id} label={label} required={required} hint={hint} error={error}>
    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(hint && hintId(id), error && errorId(id))}
        onChange={(event) => onValueChange(event.target.value)}
        onBlur={onBlur}
        className={inputClass(Boolean(error), 'appearance-none pr-10')}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <Icon
        name="chevronDown"
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-text-secondary"
      />
    </div>
  </FormField>
);
