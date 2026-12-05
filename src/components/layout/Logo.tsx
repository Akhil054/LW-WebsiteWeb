import Image from 'next/image';
import Link from 'next/link';
import { ROUTES } from '@/constants/routeConstants';
import { UI_LABELS } from '@/constants/uiConstants';
import { cn } from '@/utils/cn';

const LOGO = {
  onLight: '/brand/leadwisdom-logo.png',
  onDark: '/brand/leadwisdom-logo-on-dark.png',
  width: 310,
  height: 145,
} as const;

export type LogoTone = 'auto' | 'dark' | 'light';

interface LogoProps {
  brandName: string;
  tone?: LogoTone;
  className?: string;
}

const IMAGE_CLASS = 'w-auto';
const SIZE_CLASSES: Record<LogoTone, string> = { auto: 'h-16', dark: 'h-12', light: 'h-11' };

export const Logo = ({ brandName, tone = 'auto', className }: LogoProps) => (
  <Link
    href={ROUTES.HOME}
    className={cn('inline-flex min-h-11 shrink-0 items-center rounded-input', className)}
  >
    {tone !== 'light' && (
      <Image
        src={LOGO.onDark}
        alt={UI_LABELS.HOME_LINK(brandName)}
        width={LOGO.width}
        height={LOGO.height}
        priority={tone === 'auto'}
        className={cn(
          IMAGE_CLASS,
          SIZE_CLASSES[tone],
          tone === 'auto' && 'group-data-[scrolled=true]/header:hidden'
        )}
      />
    )}
    {tone !== 'dark' && (
      <Image
        src={LOGO.onLight}
        alt={UI_LABELS.HOME_LINK(brandName)}
        width={LOGO.width}
        height={LOGO.height}
        priority={tone === 'auto'}
        className={cn(
          IMAGE_CLASS,
          SIZE_CLASSES[tone],
          tone === 'auto' && 'hidden group-data-[scrolled=true]/header:block'
        )}
      />
    )}
  </Link>
);
