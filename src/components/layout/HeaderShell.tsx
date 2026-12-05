'use client';

import type { ReactNode } from 'react';
import { UI_TIMINGS } from '@/constants/uiConstants';
import { useScrolled } from '@/hooks/useScrolled';

interface HeaderShellProps {
  children: ReactNode;
}

export const HeaderShell = ({ children }: HeaderShellProps) => {
  const isScrolled = useScrolled(UI_TIMINGS.SCROLL_THRESHOLD_PX);
  return (
    <header
      data-scrolled={isScrolled}
      data-surface={isScrolled ? undefined : 'dark'}
      className="group/header fixed inset-x-0 top-0 z-50 border-b border-transparent text-text-on-dark transition-[background-color,border-color,color] duration-300 data-[scrolled=true]:border-border data-[scrolled=true]:bg-white/90 data-[scrolled=true]:text-text data-[scrolled=true]:backdrop-blur-md"
    >
      {children}
    </header>
  );
};
