import Link from 'next/link';
import { FORM_LABELS } from '@/constants/formConstants';
import { ROUTES } from '@/constants/routeConstants';
import { Checkbox } from './Checkbox';

export interface ConsentFieldProps {
  id: string;
  checked: boolean;
  error?: string;
  onCheckedChange: (checked: boolean) => void;
  onBlur: () => void;
}

export const ConsentField = ({
  id,
  checked,
  error,
  onCheckedChange,
  onBlur,
}: ConsentFieldProps) => (
  <div className="sm:col-span-2">
    <Checkbox
      id={id}
      name="consent"
      checked={checked}
      required
      error={error}
      onCheckedChange={onCheckedChange}
      onBlur={onBlur}
      label={
        <>
          {FORM_LABELS.CONSENT_PREFIX}{' '}
          <Link
            href={ROUTES.PRIVACY_POLICY}
            className="font-semibold text-primary underline underline-offset-2"
          >
            {FORM_LABELS.CONSENT_LINK}
          </Link>{' '}
          {FORM_LABELS.CONSENT_SUFFIX}
        </>
      }
    />
  </div>
);
