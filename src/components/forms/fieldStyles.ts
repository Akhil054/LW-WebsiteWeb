import { cn } from '@/utils/cn';

export const inputClass = (hasError: boolean, className?: string) =>
  cn(
    'block min-h-11 w-full rounded-input border bg-white px-3.5 py-2 text-base text-text shadow-sm transition-colors placeholder:text-text-muted disabled:cursor-not-allowed disabled:bg-surface-subtle',
    hasError
      ? 'border-error'
      : 'border-text-muted hover:border-text-secondary focus-visible:border-primary',
    className
  );

export const describedBy = (...ids: (string | false | undefined)[]): string | undefined => {
  const value = ids.filter(Boolean).join(' ');
  return value || undefined;
};

export const errorId = (id: string) => `${id}-error`;
export const hintId = (id: string) => `${id}-hint`;
