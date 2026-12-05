import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  id?: string;
  title: string;
  intro?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
  children?: ReactNode;
}

const TITLE_SIZES = {
  h1: 'text-h1 font-extrabold',
  h2: 'text-h2 font-extrabold',
  h3: 'text-h3 font-bold',
} as const;

export const SectionHeading = ({
  id,
  title,
  intro,
  as: Heading = 'h2',
  align = 'left',
  tone = 'light',
  className,
  children,
}: SectionHeadingProps) => {
  const isDark = tone === 'dark';
  return (
    <div
      className={cn(
        'mb-8 max-w-2xl lg:mb-10',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <Heading
        id={id}
        className={cn(TITLE_SIZES[Heading], isDark ? 'text-text-on-dark' : 'text-text')}
      >
        {title}
      </Heading>
      {intro && (
        <p
          className={cn(
            'mt-3 max-w-prose text-body-lg',
            align === 'center' && 'mx-auto',
            isDark ? 'text-text-on-dark-muted' : 'text-text-secondary'
          )}
        >
          {intro}
        </p>
      )}
      {children}
    </div>
  );
};
