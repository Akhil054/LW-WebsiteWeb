import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ROUTE_BUILDERS, ROUTES } from '@/constants/routeConstants';
import { UI_LABELS } from '@/constants/uiConstants';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { ChecklistBlock } from '@/components/sections/ChecklistBlock';
import { CtaBand } from '@/components/sections/CtaBand';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { PageHero } from '@/components/sections/PageHero';
import { ProseBlock } from '@/components/sections/ProseBlock';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbJsonLd } from '@/utils/jsonLd';
import { buildMetadata } from '@/utils/seo';
import { PRIMARY_CTAS, SITE_CTA_BAND } from '@/data/common/cta';
import { CUSTOMERS_PAGE } from '@/data/pages/customers';
import { PRODUCTS_PAGE } from '@/data/pages/products';
import { getProductByUrlId } from '@/data/records/products';
import {
  fetchPublishedCustomer,
  fetchPublishedCustomers,
} from '@/services/customer/customerService';
import { customerLogoSrc } from '@/utils/customers';


export const revalidate = 60;

export const generateStaticParams = async () =>
  (await fetchPublishedCustomers()).map((customer) => ({ customerId: customer.slug }));

interface CaseStudyPageProps {
  params: Promise<{ customerId: string }>;
}

const load = async (params: CaseStudyPageProps['params']) => {
  const { customerId } = await params;
  const customer = await fetchPublishedCustomer(customerId);
  if (!customer) return null;
  const product = getProductByUrlId(customer.productSlug);
  return { customer, product };
};

export const generateMetadata = async ({ params }: CaseStudyPageProps): Promise<Metadata> => {
  const data = await load(params);
  if (!data) return {};
  const { customer, product } = data;
  return buildMetadata({
    title: `${customer.name} case study`,
    description: CUSTOMERS_PAGE.caseStudyPage.seoDescription(
      customer.name,
      product?.name ?? customer.productSlug
    ),
    path: ROUTE_BUILDERS.caseStudy(customer.slug),
  });
};

const CaseStudyPage = async ({ params }: CaseStudyPageProps) => {
  const data = await load(params);
  if (!data) notFound();
  const { customer, product } = data;
  const copy = CUSTOMERS_PAGE.caseStudyPage;
  const logoSrc = customerLogoSrc(customer);
  const breadcrumbs = [
    { label: UI_LABELS.HOME_CRUMB, href: ROUTES.HOME },
    { label: copy.breadcrumbLabel, href: ROUTES.CUSTOMERS },
    { label: customer.name, href: ROUTE_BUILDERS.caseStudy(customer.slug) },
  ];
  const ctas = [
    {
      label: PRODUCTS_PAGE.demoCta,
      href: ROUTE_BUILDERS.productDemo(customer.productSlug),
      variant: 'primary' as const,
      icon: 'arrowRight' as const,
    },
    PRIMARY_CTAS.contactSales,
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <PageHero
        eyebrow={copy.eyebrow}
        title={customer.name}
        subtitle={customer.summary}
        breadcrumbs={breadcrumbs}
        ctas={ctas}
        aside={
          <aside
            aria-labelledby="case-study-facts"
            className="rounded-panel bg-white p-6 text-text shadow-md sm:p-8"
          >
            <div className="flex h-14 items-center">
              {logoSrc ? (
                <Image
                  src={logoSrc}
                  alt={`${customer.name} logo`}
                  width={168}
                  height={56}
                  unoptimized
                  className="h-14 w-42 object-contain object-left"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="inline-flex size-14 items-center justify-center rounded-input bg-surface-subtle text-text-muted"
                >
                  <Icon name="building" size={24} />
                </span>
              )}
            </div>
            <h2 id="case-study-facts" className="mt-6 text-h3 font-bold">
              {copy.factsTitle}
            </h2>
            <dl className="mt-4 grid gap-4 text-small">
              <div>
                <dt className="text-text-secondary">{copy.industryLabel}</dt>
                <dd className="mt-1">
                  <Badge tone="neutral">{customer.industry}</Badge>
                </dd>
              </div>
              <div>
                <dt className="text-text-secondary">{copy.productLabel}</dt>
                <dd className="mt-1">
                  <Link
                    href={ROUTE_BUILDERS.product(customer.productSlug)}
                    className="inline-flex min-h-6 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {product?.name ?? customer.productSlug}
                    <Icon name="arrowRight" size={16} />
                  </Link>
                </dd>
              </div>
              <div>
                <dt className="text-text-secondary">{copy.outcomeLabel}</dt>
                <dd className="mt-1 text-body text-text">{customer.outcome}</dd>
              </div>
            </dl>
          </aside>
        }
      />
      <ProseBlock id="challenge" title={copy.challengeTitle} paragraphs={customer.challenge} />
      <ChecklistBlock
        id="delivered"
        tone="subtle"
        title={copy.deliveredTitle}
        items={customer.delivered}
      />
      <FeatureGrid id="results" title={copy.resultsTitle} items={customer.results} columns={3} />
      <CtaBand {...SITE_CTA_BAND} ctas={ctas} />
    </>
  );
};

export default CaseStudyPage;
