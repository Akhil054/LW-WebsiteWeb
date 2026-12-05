import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface ContainerProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}

export const Container = ({ children, as: Component = 'div', className }: ContainerProps) => (
  <Component
    className={cn(
      'mx-auto w-full max-w-[calc(var(--container-site)+2.5rem)] px-5 lg:max-w-[calc(var(--container-site)+4rem)] lg:px-8',
      className
    )}
  >
    {children}
  </Component>
);
