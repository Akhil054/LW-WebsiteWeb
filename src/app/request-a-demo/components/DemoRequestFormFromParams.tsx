'use client';

import { useSearchParams } from 'next/navigation';
import { getDemoPrefill } from '@/utils/prefill';
import { DemoRequestForm, type DemoRequestFormProps } from './DemoRequestForm';

export const DemoRequestFormFromParams = (props: DemoRequestFormProps) => {
  const params = useSearchParams();
  const initialProductSlug = getDemoPrefill(
    params,
    props.productOptions.map((option) => option.value)
  );
  return (
    <DemoRequestForm
      key={initialProductSlug ?? 'none'}
      {...props}
      initialProductSlug={initialProductSlug}
    />
  );
};
