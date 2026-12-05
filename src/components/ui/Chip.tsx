import Link from 'next/link';
import type { ReactNode } from 'react';
import type { IconName } from '@/types/icon';
import { cn } from '@/utils/cn';
import { Icon } from './Icon';

interface ChipProps {
  children: ReactNode;
  icon?: IconName;
  href?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export const Chip = ({ children, icon, href, tone = 'light', className }: ChipProps) => {
  const classes = cn(
    'inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-1.5 text-small font-medium',
    tone === 'light'
      ? 'border-border bg-white text-text'
      : 'border-white/15 bg-white/5 text-text-on-dark',
    href &&
      (tone === 'light'
        ? 'transition-colors hover:border-primary hover:text-primary-hover'
        : 'transition-colors hover:border-white/40'),
    className
  );
  const content = (
    <>
      {icon && (
        <Icon
          name={icon}
          size={16}
          className={tone === 'light' ? 'text-primary' : 'text-focus-dark'}
        />
      )}
      {children}
    </>
  );

  return href ? (
    <Link href={href} className={classes}>
      {content}
    </Link>
  ) : (
    <span className={classes}>{content}</span>
  );
};
