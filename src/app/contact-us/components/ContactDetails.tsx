import type { Office } from '@/types/company';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { OfficeCards } from '@/components/sections/OfficeCards';

interface ContactDetailsProps {
  email: string;
  offices: readonly Office[];
  responseTimeNote: string;
  copy: {
    emailTitle: string;
    emailLead: string;
    officesTitle: string;
  };
  labels: {
    phone: string;
    email: string;
    callOffice: (city: string, phone: string) => string;
  };
}

export const ContactDetails = ({
  email,
  offices,
  responseTimeNote,
  copy,
  labels,
}: ContactDetailsProps) => (
  <div className="grid gap-6">
    <Card className="bg-surface-tint">
      <h2 className="text-lg font-bold">{copy.emailTitle}</h2>
      <p className="mt-1 text-text-secondary">{copy.emailLead}</p>
      <a
        href={`mailto:${email}`}
        className="mt-3 inline-flex min-h-11 items-center gap-2 text-lg font-semibold break-all text-primary hover:underline"
      >
        <Icon name="mail" />
        {email}
      </a>
      <p className="mt-3 flex gap-2 text-small text-text-secondary">
        <Icon name="clock" size={16} className="mt-1" />
        {responseTimeNote}
      </p>
    </Card>
    <h2 className="mt-2 text-h3">{copy.officesTitle}</h2>
    <OfficeCards offices={offices} email={email} labels={labels} columns={1} />
  </div>
);
