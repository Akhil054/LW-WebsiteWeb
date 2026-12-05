import Link from 'next/link';
import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface CardProps {
  children: ReactNode;
  as?: ElementType;
  tone?: 'light' | 'dark';
  interactive?: boolean;
  padding?: 'md' | 'lg';
  className?: string;
}

export const Card = ({
  children,
  as: Component = 'div',
  tone = 'light',
  interactive = false,
  padding = 'md',
  className,
}: CardProps) => (
  <Component
    className={cn(
      'relative flex flex-col rounded-card border',
      padding === 'md' ? 'p-6' : 'p-6 lg:p-8',
      tone === 'light'
        ? 'border-border bg-white shadow-sm'
        : 'border-white/10 bg-ink-soft text-text-on-dark',
      interactive &&
        'transition-[transform,box-shadow,border-color] duration-300 ease-out focus-within:border-primary hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0',
      className
    )}
  >
    {children}
  </Component>
);

interface CardLinkProps {
  href: string;
  children: ReactNode;
  radius?: 'card' | 'panel';
  className?: string;
}

export const CardLink = ({ href, children, radius = 'card', className }: CardLinkProps) => (
  <Link
    href={href}
    className={cn(
      'after:absolute after:inset-0 after:content-[""] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-focus',
      radius === 'card' ? 'after:rounded-card' : 'after:rounded-panel',
      className
    )}
  >
    {children}
  </Link>
);
