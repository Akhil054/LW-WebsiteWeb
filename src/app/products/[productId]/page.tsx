import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ROUTE_BUILDERS, ROUTES } from '@/constants/routeConstants';
import { UI_LABELS } from '@/constants/uiConstants';
import { AudienceChip } from '@/components/ui/Badge';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CardGrid } from '@/components/sections/CardGrid';
import { ChecklistBlock } from '@/components/sections/ChecklistBlock';
import { CtaBand } from '@/components/sections/CtaBand';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { PageHero } from '@/components/sections/PageHero';
import { ProseBlock } from '@/components/sections/ProseBlock';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbJsonLd, productJsonLd } from '@/utils/jsonLd';
import { buildMetadata } from '@/utils/seo';
import { ChipCloud } from './components/ChipCloud';
import { MonogramLogo } from './components/MonogramLogo';
import { ProductScreen } from '@/components/products/ProductScreen';
import { PRIMARY_CTAS, SITE_CTA_BAND } from '@/data/common/cta';
import { PRODUCTS_PAGE } from '@/data/pages/products';
import { getIndustriesByUrlIds } from '@/data/records/industries';
import { PRODUCTS, getProductByUrlId } from '@/data/records/products';
import { getServicesByUrlIds } from '@/data/records/services';

export const dynamicParams = false;

export const generateStaticParams = () => PRODUCTS.map((product) => ({ productId: product.urlId }));

interface ProductPageProps {
  params: Promise<{ productId: string }>;
}

export const generateMetadata = async ({ params }: ProductPageProps): Promise<Metadata> => {
  const product = getProductByUrlId((await params).productId);
  if (!product) return {};
  return buildMetadata({
    title: product.name,
    description: product.seoDescription,
    path: ROUTE_BUILDERS.product(product.urlId),
  });
};

const ProductPage = async ({ params }: ProductPageProps) => {
  const product = getProductByUrlId((await params).productId);
  if (!product) notFound();

  const { sections } = PRODUCTS_PAGE;
  const breadcrumbs = [
    { label: UI_LABELS.HOME_CRUMB, href: ROUTES.HOME },
    { label: PRODUCTS_PAGE.breadcrumbLabel, href: ROUTES.PRODUCTS },
    { label: product.name, href: ROUTE_BUILDERS.product(product.urlId) },
  ];
  const [firstScreen] = product.screens;

  return (
    <>
      <JsonLd data={[productJsonLd(product), breadcrumbJsonLd(breadcrumbs)]} />
      <PageHero
        eyebrow={product.category}
        title={product.name}
        subtitle={product.tagline}
        breadcrumbs={breadcrumbs}
        ctas={[
          {
            label: PRODUCTS_PAGE.demoCta,
            href: ROUTE_BUILDERS.productDemo(product.urlId),
            variant: 'primary',
            icon: 'arrowRight',
          },
          PRIMARY_CTAS.contactSales,
        ]}
        aside={
          firstScreen && (
            <ProductScreen
              screen={firstScreen}
              label={PRODUCTS_PAGE.screenLabel(product.name, firstScreen.title)}
              idSuffix={`${product.urlId}-hero`}
            />
          )
        }
      >
        <div className="mt-8 flex items-center gap-4">
          <MonogramLogo
            initials={product.initials}
            hue={product.hue}
            className="size-14 rounded-xl ring-1 ring-white/15"
          />
          <AudienceChip audience={product.audience} />
        </div>
      </PageHero>
      <ProseBlock id="overview" title={product.summary} paragraphs={product.overview} />
      <ProseBlock
        id="business-problem"
        tone="subtle"
        title={sections.businessProblem}
        paragraphs={product.businessProblem}
      />
      <FeatureGrid id="key-features" title={sections.keyFeatures} items={product.keyFeatures} />
      <FeatureGrid
        id="benefits"
        title={sections.benefits}
        items={product.benefits}
        columns={product.benefits.length === 4 ? 4 : 3}
        tone="subtle"
      />
      <ChecklistBlock
        id="target-customers"
        title={sections.targetCustomers}
        items={product.targetCustomers}
      />
      <Section id="screenshots" labelledBy="screenshots-heading" tone="subtle">
        <SectionHeading
          id="screenshots-heading"
          title={sections.screens}
          intro={sections.screensIntro}
        />
        <ul className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {product.screens.map((screen, index) => (
            <li key={screen.title}>
              <figure>
                <ProductScreen
                  screen={screen}
                  label={PRODUCTS_PAGE.screenLabel(product.name, screen.title)}
                  idSuffix={`${product.urlId}-${index}`}
                />
                {screen.caption && (
                  <figcaption className="mt-4 text-small text-text-secondary">
                    <strong className="font-semibold text-text">{screen.title}:</strong>{' '}
                    {screen.caption}
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </Section>
      <ChipCloud
        id="industries"
        title={sections.industries}
        items={getIndustriesByUrlIds(product.industries).map((industry) => ({
          label: industry.name,
          icon: industry.icon,
          href: ROUTE_BUILDERS.anchor(ROUTES.INDUSTRIES, industry.urlId),
        }))}
      />
      <CardGrid
        id="related-services"
        tone="subtle"
        title={sections.relatedServices}
        items={getServicesByUrlIds(product.relatedServices)}
        getKey={(service) => service.urlId}
        renderItem={(service) => <ServiceCard service={service} />}
      />
      <CtaBand
        {...SITE_CTA_BAND}
        ctas={[
          {
            label: PRODUCTS_PAGE.demoCta,
            href: ROUTE_BUILDERS.productDemo(product.urlId),
            variant: 'primary',
            icon: 'arrowRight',
          },
          PRIMARY_CTAS.contactSales,
        ]}
      />
    </>
  );
};

export default ProductPage;
