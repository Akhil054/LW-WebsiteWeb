'use client';

import { useEffect, useRef } from 'react';
import { FORM_MESSAGES } from '@/constants/formConstants';
import { Icon } from '@/components/ui/Icon';

interface SuccessPanelProps {
  title: string;
  body: string;
  referenceNo: string;
}

export const SuccessPanel = ({ title, body, referenceNo }: SuccessPanelProps) => {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div
      role="status"
      className="rounded-panel border border-border bg-white p-6 text-center shadow-md lg:p-10"
    >
      <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-success-bg text-success">
        <Icon name="circleCheck" size={24} />
      </span>
      <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-h3 focus:outline-none">
        {title}
      </h2>
      <p className="mt-3 text-text-secondary">{body}</p>
      <dl className="mx-auto mt-6 max-w-sm rounded-card border border-dashed border-primary/40 bg-surface-tint p-4">
        <dt className="eyebrow text-primary-hover">{FORM_MESSAGES.REFERENCE_LABEL}</dt>
        <dd className="mt-1 font-mono text-2xl font-medium tracking-wide text-text">
          {referenceNo}
        </dd>
      </dl>
      <p className="mt-4 text-small text-text-secondary">{FORM_MESSAGES.REFERENCE_HINT}</p>
    </div>
  );
};
