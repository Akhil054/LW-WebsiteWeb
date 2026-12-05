import type { Office } from '@/types/company';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/utils/cn';

interface OfficeCardsProps {
  offices: readonly Office[];
  email: string;
  labels: {
    phone: string;
    email: string;
    callOffice: (city: string, phone: string) => string;
  };
  columns?: 1 | 2;
  headingLevel?: 'h2' | 'h3';
}

export const OfficeCards = ({
  offices,
  email,
  labels,
  columns = 2,
  headingLevel: Heading = 'h3',
}: OfficeCardsProps) => (
  <ul className={cn('grid gap-6', columns === 2 && 'md:grid-cols-2')}>
    {offices.map((office) => (
      <li key={office.id} className="flex">
        <Card className="w-full">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-input bg-surface-tint text-primary">
              <Icon name="mapPin" />
            </span>
            <Heading className="text-lg font-bold">
              {office.city}, {office.country}
            </Heading>
          </div>
          <address className="mt-4 text-text-secondary not-italic">
            {office.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <dl className="mt-4 grid gap-1 text-small">
            <div className="flex items-center gap-2">
              <dt className="text-text-muted">{labels.phone}:</dt>
              <dd>
                <a
                  href={office.phoneHref}
                  aria-label={labels.callOffice(office.city, office.phoneDisplay)}
                  className="inline-flex min-h-6 items-center font-semibold text-primary hover:underline"
                >
                  {office.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="text-text-muted">{labels.email}:</dt>
              <dd>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-h-6 items-center font-semibold text-primary hover:underline"
                >
                  {email}
                </a>
              </dd>
            </div>
          </dl>
        </Card>
      </li>
    ))}
  </ul>
);
