'use client';

import { useRef } from 'react';
import { FORM_HINTS, FORM_LABELS } from '@/constants/formConstants';
import { Icon } from '@/components/ui/Icon';
import { formatFileSize } from '@/utils/file';
import { FormField } from '@/components/forms/FormField';
import { describedBy, errorId, hintId, inputClass } from '@/components/forms/fieldStyles';

interface FileInputProps {
  id: string;
  name: string;
  label: string;
  hint: string;
  accept: string;
  file: File | null;
  error?: string;
  required?: boolean;
  onFileChange: (file: File | null) => void;
  onBlur: () => void;
}

export const FileInput = ({
  id,
  name,
  label,
  hint,
  accept,
  file,
  error,
  required = false,
  onFileChange,
  onBlur,
}: FileInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const remove = () => {
    onFileChange(null);
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
  };

  return (
    <FormField id={id} label={label} required={required} hint={hint} error={error}>
      <input
        ref={inputRef}
        id={id}
        name={name}
        type="file"
        accept={accept}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(hintId(id), error && errorId(id))}
        onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
        onBlur={onBlur}
        className={inputClass(
          Boolean(error),
          'cursor-pointer file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-surface-tint file:px-4 file:py-1.5 file:font-semibold file:text-primary-hover file:shadow-neu-secondary'
        )}
      />
      {file && (
        <div className="mt-2 flex flex-wrap items-center gap-3 text-small text-text-secondary">
          <Icon name="fileText" size={16} />
          <span className="min-w-0 break-all">
            {FORM_HINTS.fileSelected(file.name, formatFileSize(file.size))}
          </span>
          <button
            type="button"
            onClick={remove}
            aria-label={FORM_LABELS.fileRemoveAria(file.name)}
            className="inline-flex min-h-8 items-center font-semibold text-primary underline underline-offset-2 hover:no-underline"
          >
            {FORM_LABELS.FILE_REMOVE}
          </button>
        </div>
      )}
    </FormField>
  );
};
