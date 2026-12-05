'use client';

import { useRef, type ReactNode } from 'react';
import { UI_TIMINGS } from '@/constants/uiConstants';
import { useInView } from '@/hooks/useInView';

interface FadeInProps {
  children: ReactNode;
  className?: string;
}

export const FadeIn = ({ children, className }: FadeInProps) => {
  const ref = useRef<HTMLDivElement>(null);
  useInView(ref, UI_TIMINGS.REVEAL_ROOT_MARGIN);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
