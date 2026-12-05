import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Container } from './Container';

export type SectionTone = 'default' | 'subtle' | 'dark';

const TONE_CLASSES: Record<SectionTone, string> = {
  default: 'bg-surface text-text',
  subtle: 'bg-surface-subtle text-text',
  dark: 'bg-ink text-text-on-dark',
};

interface SectionProps {
  children: ReactNode;
  id?: string;
  labelledBy?: string;
  tone?: SectionTone;
  spacing?: 'default' | 'compact' | 'none';
  className?: string;
  containerClassName?: string;
}

export const Section = ({
  children,
  id,
  labelledBy,
  tone = 'default',
  spacing = 'default',
  className,
  containerClassName,
}: SectionProps) => (
  <section
    id={id}
    aria-labelledby={labelledBy}
    data-surface={tone === 'dark' ? 'dark' : undefined}
    className={cn(
      'relative',
      TONE_CLASSES[tone],
      spacing === 'default' && 'py-12 lg:py-16',
      spacing === 'compact' && 'py-8 lg:py-11',
      className
    )}
  >
    <Container className={containerClassName}>{children}</Container>
  </section>
);
