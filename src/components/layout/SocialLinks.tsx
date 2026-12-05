import type { SocialLink } from '@/types/company';
import { UI_LABELS } from '@/constants/uiConstants';
import { EXTERNAL_LINK_PROPS } from '@/utils/links';
import { cn } from '@/utils/cn';
import { SocialIcon } from './SocialIcon';

const TONE_CLASSES = {
  dark: 'bg-white/5 text-text-on-dark ring-1 ring-white/10',
  light: 'bg-surface-tint text-primary',
} as const;

const HOVER_CLASSES = {
  dark: 'hover:bg-white/10',
  light: 'hover:bg-surface-subtle',
} as const;

interface SocialLinksProps {
  links: readonly SocialLink[];
  tone: keyof typeof TONE_CLASSES;
  className?: string;
}

export const SocialLinks = ({ links, tone, className }: SocialLinksProps) => (
  <ul aria-label={UI_LABELS.SOCIAL} className={cn('flex gap-2', className)}>
    {links.map((link) => {
      const classes = cn(
        'inline-flex size-11 items-center justify-center rounded-input',
        TONE_CLASSES[tone]
      );
      return (
        <li key={link.network}>
          {link.url ? (
            <a
              href={link.url}
              aria-label={`${link.label} ${UI_LABELS.EXTERNAL_LINK_SR}`}
              className={cn(classes, HOVER_CLASSES[tone])}
              {...EXTERNAL_LINK_PROPS}
            >
              <SocialIcon network={link.network} />
            </a>
          ) : (
            <span role="img" aria-label={link.label} className={classes}>
              <SocialIcon network={link.network} />
            </span>
          )}
        </li>
      );
    })}
  </ul>
);
