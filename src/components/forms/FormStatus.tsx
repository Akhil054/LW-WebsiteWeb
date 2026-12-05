import { FORM_MESSAGES } from '@/constants/formConstants';
import { Icon } from '@/components/ui/Icon';

interface FormStatusProps {
  message: string | null;
  fallbackEmail: string;
}

export const FormStatus = ({ message, fallbackEmail }: FormStatusProps) => (
  <div role="alert" aria-live="assertive">
    {message && (
      <div className="mb-8 flex gap-3 rounded-card border border-error bg-error-bg p-5 text-text">
        <Icon name="circleAlert" className="mt-0.5 text-error" />
        <p>
          {message} {FORM_MESSAGES.FALLBACK_CONTACT}{' '}
          <a
            href={`mailto:${fallbackEmail}`}
            className="font-semibold text-primary underline underline-offset-2"
          >
            {fallbackEmail}
          </a>
          .
        </p>
      </div>
    )}
  </div>
);
