import type { CtaVariant } from '@/types/page';
import { cn } from '@/utils/cn';

export type ButtonVariant = CtaVariant | 'gradient';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform,filter] duration-200 ease-out disabled:cursor-not-allowed disabled:opacity-60 disabled:translate-y-0! aria-disabled:cursor-not-allowed aria-disabled:opacity-60 aria-disabled:translate-y-0!';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: [
    'border border-[#005a9e]/35 bg-primary bg-linear-to-b from-[#0077c2] via-primary to-[#005a9e] text-white',
    'shadow-neu-primary in-data-[surface=dark]:shadow-neu-primary-dark',
    'hover:-translate-y-0.5 hover:from-[#007cc9] hover:via-[#006bb3] hover:to-[#004f8c] hover:shadow-neu-primary-hover in-data-[surface=dark]:hover:shadow-neu-primary-dark-hover',
    'active:translate-y-0.5 active:shadow-neu-primary-active in-data-[surface=dark]:active:shadow-neu-primary-active',
  ].join(' '),
  gradient: [
    'border border-[#065985]/40 bg-primary bg-brand-gradient text-white',
    'shadow-neu-primary in-data-[surface=dark]:shadow-neu-primary-dark',
    'hover:-translate-y-0.5 hover:brightness-105 hover:shadow-neu-primary-hover in-data-[surface=dark]:hover:shadow-neu-primary-dark-hover',
    'active:translate-y-0.5 active:shadow-neu-primary-active in-data-[surface=dark]:active:shadow-neu-primary-active',
  ].join(' '),
  secondary: [
    'border border-white/85 bg-white bg-linear-to-b from-white via-[#f8fafc] to-[#eaeff5] text-text',
    'shadow-neu-secondary in-data-[surface=dark]:shadow-neu-secondary-dark',
    'hover:-translate-y-0.5 hover:border-white hover:from-white hover:via-[#f4f9fd] hover:to-[#e2eef8] hover:text-primary-hover hover:shadow-neu-secondary-hover in-data-[surface=dark]:hover:shadow-neu-secondary-dark-hover',
    'active:translate-y-0.5 active:shadow-neu-secondary-active in-data-[surface=dark]:active:shadow-neu-secondary-active',
  ].join(' '),
  ghost: [
    'border border-white/25 bg-ink/30 bg-linear-to-b from-white/12 via-white/4 to-black/18 text-white shadow-neu-ghost',
    'hover:-translate-y-0.5 hover:border-white hover:bg-white hover:from-white hover:via-[#f8fafc] hover:to-[#e6eef6] hover:text-ink hover:shadow-neu-secondary-dark-hover',
    'active:translate-y-0.5 active:shadow-neu-ghost-active',
  ].join(' '),
  link: 'rounded-md px-0! text-primary underline-offset-4 hover:text-primary-hover hover:underline in-data-[surface=dark]:text-focus-dark',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-5 text-small',
  md: 'min-h-11 px-6 text-[0.9375rem]',
  lg: 'min-h-12 px-7 text-base',
};

export const buttonClasses = (
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  fullWidth = false,
  className?: string
): string =>
  cn(BASE_CLASS, VARIANT_CLASSES[variant], SIZE_CLASSES[size], fullWidth && 'w-full', className);
