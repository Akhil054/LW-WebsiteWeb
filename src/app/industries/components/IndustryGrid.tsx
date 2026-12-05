import Link from 'next/link';
import type { Industry } from '@/types/industry';
import type { Product } from '@/types/product';
import type { SectionCopy } from '@/types/page';
import type { Service } from '@/types/service';
import { ROUTE_BUILDERS } from '@/constants/routeConstants';
import { Card } from '@/components/ui/Card';
import { IconChip } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FadeIn } from '@/components/sections/FadeIn';

interface IndustryGridProps extends SectionCopy {
  id: string;
  industries: readonly (Industry & { products: Product[]; services: Service[] })[];
  productsLabel: string;
  servicesLabel: string;
}

const PILL_CLASS =
  'inline-flex min-h-8 items-center rounded-full bg-surface-tint px-3 text-small font-medium text-primary-hover hover:underline';

export const IndustryGrid = ({
  id,
  title,
  intro,
  industries,
  productsLabel,
  servicesLabel,
}: IndustryGridProps) => {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} labelledBy={headingId}>
      <SectionHeading id={headingId} title={title} intro={intro} />
      <FadeIn>
        <ul className="grid gap-6 md:grid-cols-2">
          {industries.map((industry) => (
            <li key={industry.urlId} id={industry.urlId} className="flex">
              <Card className="w-full">
                <div className="flex items-start gap-4">
                  <IconChip name={industry.icon} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-h3 font-bold">{industry.name}</h3>
                    </div>
                    <p className="mt-2 text-text-secondary">{industry.summary}</p>
                  </div>
                </div>
                {industry.products.length > 0 && (
                  <>
                    <h4 className="mt-6 text-small font-semibold text-text-secondary">
                      {productsLabel}
                    </h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {industry.products.map((product) => (
                        <li key={product.urlId}>
                          <Link href={ROUTE_BUILDERS.product(product.urlId)} className={PILL_CLASS}>
                            {product.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <h4 className="mt-6 text-small font-semibold text-text-secondary">
                  {servicesLabel}
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {industry.services.map((service) => (
                    <li key={service.urlId}>
                      <Link href={ROUTE_BUILDERS.service(service.urlId)} className={PILL_CLASS}>
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
      </FadeIn>
    </Section>
  );
};
