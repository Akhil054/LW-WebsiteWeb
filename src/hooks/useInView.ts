'use client';

import { useEffect, type RefObject } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export const useInView = (ref: RefObject<HTMLElement | null>, rootMargin: string): void => {
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

    let startedOutOfView = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (!entry.isIntersecting) {
          startedOutOfView = true;
          return;
        }
        if (startedOutOfView) element.dataset.reveal = 'visible';
        observer.disconnect();
      },
      { rootMargin }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin]);
};
