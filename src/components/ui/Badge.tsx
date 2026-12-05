import type { ReactNode } from 'react';
import type { Audience } from '@/types/product';
import { cn } from '@/utils/cn';

type BadgeTone = 'tint' | 'neutral' | 'success' | 'warning' | 'dark';

const TONE_CLASSES: Record<BadgeTone, string> = {
  tint: 'bg-surface-tint text-primary-hover',
  neutral: 'bg-surface-subtle text-text-secondary ring-1 ring-border',
  success: 'bg-success-bg text-success',
  warning: 'bg-warning-bg text-warning-text',
  dark: 'bg-white/10 text-text-on-dark ring-1 ring-white/15',
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export const Badge = ({ children, tone = 'tint', className }: BadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold leading-5',
      TONE_CLASSES[tone],
      className
    )}
  >
    {children}
  </span>
);

const AUDIENCE_CLASSES: Record<Audience, string> = {
  B2B: 'bg-surface-tint text-primary-hover',
  B2C: 'bg-surface-subtle text-secondary ring-1 ring-border',
  'B2B + B2C': 'bg-brand-gradient text-white',
};

interface AudienceChipProps {
  audience: Audience;
  className?: string;
}

export const AudienceChip = ({ audience, className }: AudienceChipProps) => (
  <span
    className={cn(
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold leading-5',
      AUDIENCE_CLASSES[audience],
      className
    )}
  >
    {audience}
  </span>
);
