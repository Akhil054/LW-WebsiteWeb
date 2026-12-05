import Link from 'next/link';
import type { ReactNode } from 'react';
import type { CtaLink } from '@/types/page';
import type { IconName } from '@/types/icon';
import { UI_LABELS } from '@/constants/uiConstants';
import { EXTERNAL_LINK_PROPS, isExternalHref, isProtocolHref } from '@/utils/links';
import { Icon } from './Icon';
import { buttonClasses, type ButtonSize, type ButtonVariant } from './buttonStyles';

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  fullWidth?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const LinkButton = ({
  href,
  children,
  variant = 'primary',
  size = 'md',
  icon,
  fullWidth = false,
  className,
  ariaLabel,
}: LinkButtonProps) => {
  const classes = buttonClasses(variant, size, fullWidth, className);
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} />}
    </>
  );

  if (isExternalHref(href)) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} {...EXTERNAL_LINK_PROPS}>
        {content}
        <span className="sr-only">{UI_LABELS.EXTERNAL_LINK_SR}</span>
      </a>
    );
  }

  if (isProtocolHref(href)) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
};

interface CtaGroupProps {
  ctas: readonly CtaLink[];
  size?: ButtonSize;
  className?: string;
}

export const CtaGroup = ({ ctas, size = 'lg', className }: CtaGroupProps) => (
  <div className={className ?? 'flex flex-wrap gap-3'}>
    {ctas.map((cta) => (
      <LinkButton
        key={cta.href + cta.label}
        href={cta.href}
        variant={cta.variant}
        icon={cta.icon}
        size={size}
      >
        {cta.label}
      </LinkButton>
    ))}
  </div>
);
