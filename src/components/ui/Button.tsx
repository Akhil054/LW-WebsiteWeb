import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { IconName } from '@/types/icon';
import { Icon } from './Icon';
import { buttonClasses, type ButtonSize, type ButtonVariant } from './buttonStyles';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  isLoading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
  children: ReactNode;
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  isLoading = false,
  loadingText,
  fullWidth = false,
  disabled,
  className,
  type = 'button',
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={buttonClasses(variant, size, fullWidth, className)}
    disabled={disabled || isLoading}
    aria-busy={isLoading || undefined}
    {...props}
  >
    {isLoading ? (
      <>
        <Icon name="loader" className="animate-spin" />
        {loadingText ?? children}
      </>
    ) : (
      <>
        {children}
        {icon && <Icon name={icon} />}
      </>
    )}
  </button>
);
