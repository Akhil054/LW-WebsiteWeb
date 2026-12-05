import type { CtaVariant } from '@/types/page';
import { cn } from '@/utils/cn';

export type ButtonVariant = CtaVariant | 'gradient';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-input font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out disabled:cursor-not-allowed disabled:opacity-60 aria-disabled:cursor-not-allowed aria-disabled:opacity-60';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white shadow-sm hover:bg-primary-hover active:bg-primary-hover',
  gradient: 'bg-brand-gradient text-white shadow-sm hover:shadow-glow hover:brightness-110',
  secondary:
    'border border-border bg-white text-text shadow-sm hover:border-border-strong hover:bg-surface-subtle',
  ghost:
    'border border-text-on-dark-muted bg-transparent text-white hover:border-white hover:bg-white hover:text-ink',
  link: 'px-0! text-primary underline-offset-4 hover:underline in-data-[surface=dark]:text-focus-dark',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 text-small',
  md: 'min-h-11 px-5 text-[0.9375rem]',
  lg: 'min-h-12 px-6 text-base',
};

export const buttonClasses = (
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  fullWidth = false,
  className?: string
): string =>
  cn(BASE_CLASS, VARIANT_CLASSES[variant], SIZE_CLASSES[size], fullWidth && 'w-full', className);
