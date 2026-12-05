'use client';

import { useSyncExternalStore } from 'react';
import { getPreferredDateRange } from '@/utils/date';

const subscribe = () => () => undefined;

let cachedKey = '';
let cachedRange: ReturnType<typeof getPreferredDateRange> | undefined;

const getClientRange = () => {
  const range = getPreferredDateRange();
  const key = `${range.min}|${range.max}`;
  if (key !== cachedKey) {
    cachedKey = key;
    cachedRange = range;
  }
  return cachedRange;
};

export const useClientDateRange = () =>
  useSyncExternalStore(subscribe, getClientRange, () => undefined);
