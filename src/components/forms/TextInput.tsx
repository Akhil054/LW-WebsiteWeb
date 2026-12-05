import type { HTMLInputAutoCompleteAttribute, HTMLInputTypeAttribute } from 'react';
import { FormField } from './FormField';
import { describedBy, errorId, hintId, inputClass } from './fieldStyles';

export interface TextInputProps {
  id: string;
  name: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  hint?: string;
  required?: boolean;
  type?: HTMLInputTypeAttribute;
  autoComplete?: HTMLInputAutoCompleteAttribute;
  inputMode?: 'text' | 'email' | 'tel' | 'numeric';
  min?: string;
  max?: string;
  spellCheck?: boolean;
}

export const TextInput = ({
  id,
  name,
  label,
  value,
  onValueChange,
  onBlur,
  error,
  hint,
  required = false,
  type = 'text',
  autoComplete,
  inputMode,
  min,
  max,
  spellCheck,
}: TextInputProps) => (
  <FormField id={id} label={label} required={required} hint={hint} error={error}>
    <input
      id={id}
      name={name}
      type={type}
      value={value}
      required={required}
      autoComplete={autoComplete}
      inputMode={inputMode}
      min={min}
      max={max}
      spellCheck={spellCheck}
      aria-invalid={Boolean(error)}
      aria-describedby={describedBy(hint && hintId(id), error && errorId(id))}
      onChange={(event) => onValueChange(event.target.value)}
      onBlur={onBlur}
      className={inputClass(Boolean(error))}
    />
  </FormField>
);

export const EmailInput = (props: Omit<TextInputProps, 'type' | 'inputMode' | 'spellCheck'>) => (
  <TextInput {...props} type="email" inputMode="email" spellCheck={false} />
);

export const DateInput = (props: Omit<TextInputProps, 'type' | 'inputMode'>) => (
  <TextInput {...props} type="date" />
);
