import Image from 'next/image';
import Link from 'next/link';
import type { Customer } from '@/types/customer';
import type { SectionCopy } from '@/types/page';
import { ROUTE_BUILDERS } from '@/constants/routeConstants';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { Section, type SectionTone } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FadeIn } from '@/components/sections/FadeIn';
import { cn } from '@/utils/cn';

export interface CustomerGridItem extends Customer {
  productName: string;
  logoSrc: string | null;
}

interface CustomerLabels {
  caseStudy: string;
  caseStudyAria: (name: string) => string;
}

interface CustomerGridProps extends SectionCopy {
  id: string;
  customers: readonly CustomerGridItem[];
  labels: CustomerLabels;
  viewAll?: { label: string; href: string };
  tone?: SectionTone;
  emptyMessage?: string;
}

const CustomerLogo = ({ customer }: { customer: CustomerGridItem }) =>
  customer.logoSrc ? (
    <Image
      src={customer.logoSrc}
      alt={`${customer.name} logo`}
      width={144}
      height={48}
      loading="lazy"
      unoptimized
      className="h-12 w-36 object-contain object-left"
    />
  ) : (
    <span
      aria-hidden="true"
      className="inline-flex size-12 items-center justify-center rounded-input bg-surface-subtle text-text-muted"
    >
      <Icon name="building" size={24} />
    </span>
  );

const CustomerCard = ({
  customer,
  labels,
}: {
  customer: CustomerGridItem;
  labels: CustomerLabels;
}) => (
  <article className="flex h-full w-full flex-col rounded-card bg-white p-6 shadow-sm ring-1 ring-border/60">
    <div className="flex h-12 items-center">
      <CustomerLogo customer={customer} />
    </div>
    <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
      <h3 className="text-h3 font-bold">{customer.name}</h3>
      <Badge tone="neutral">{customer.industry}</Badge>
    </div>
    <p className="mt-3 flex-1 text-text">{customer.outcome}</p>
    <Link
      href={ROUTE_BUILDERS.product(customer.productSlug)}
      className="mt-5 inline-flex min-h-6 items-center self-start text-small text-text-secondary underline-offset-4 hover:text-primary hover:underline"
    >
      {customer.productName}
    </Link>
    <div className="mt-4 border-t border-border pt-3">
      <Link
        href={ROUTE_BUILDERS.caseStudy(customer.slug)}
        aria-label={labels.caseStudyAria(customer.name)}
        className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
      >
        {labels.caseStudy}
        <Icon name="arrowRight" size={16} />
      </Link>
    </div>
  </article>
);

export const CustomerGrid = ({
  id,
  title,
  intro,
  customers,
  labels,
  viewAll,
  tone = 'default',
  emptyMessage,
}: CustomerGridProps) => {
  const headingId = `${id}-heading`;
  const lastRowOfTwo = customers.length % 3 === 2;
  return (
    <Section id={id} labelledBy={headingId} tone={tone}>
      <SectionHeading id={headingId} title={title} intro={intro} />
      {customers.length === 0 && emptyMessage && (
        <p className="rounded-card bg-white p-6 text-text-secondary ring-1 ring-border/60">
          {emptyMessage}
        </p>
      )}
      {customers.length > 0 && (
        <FadeIn>
          <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:snap-none lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
            {customers.map((customer, index) => (
              <li
                key={customer.slug}
                id={customer.slug}
                className={cn(
                  'flex w-[82%] max-w-[22rem] shrink-0 snap-start sm:w-[46%] lg:w-auto lg:max-w-none',
                  lastRowOfTwo && index >= customers.length - 2 ? 'lg:col-span-3' : 'lg:col-span-2'
                )}
              >
                <CustomerCard customer={customer} labels={labels} />
              </li>
            ))}
          </ul>
        </FadeIn>
      )}
      {viewAll && (
        <div className="mt-8">
          <ArrowLink href={viewAll.href} label={viewAll.label} />
        </div>
      )}
    </Section>
  );
};
