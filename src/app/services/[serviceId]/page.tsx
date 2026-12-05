import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ROUTE_BUILDERS, ROUTES } from '@/constants/routeConstants';
import { UI_LABELS } from '@/constants/uiConstants';
import { CardGrid } from '@/components/sections/CardGrid';
import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbJsonLd, serviceJsonLd } from '@/utils/jsonLd';
import { buildMetadata } from '@/utils/seo';
import { ServiceSections } from './components/ServiceSections';
import { PRIMARY_CTAS, SITE_CTA_BAND } from '@/data/common/cta';
import { SERVICES_PAGE } from '@/data/pages/services';
import { SERVICES, getServiceByUrlId, getServicesByUrlIds } from '@/data/records/services';

export const dynamicParams = false;

export const generateStaticParams = () => SERVICES.map((service) => ({ serviceId: service.urlId }));

interface ServicePageProps {
  params: Promise<{ serviceId: string }>;
}

export const generateMetadata = async ({ params }: ServicePageProps): Promise<Metadata> => {
  const service = getServiceByUrlId((await params).serviceId);
  if (!service) return {};
  return buildMetadata({
    title: service.name,
    description: service.seoDescription,
    path: ROUTE_BUILDERS.service(service.urlId),
  });
};

const ServicePage = async ({ params }: ServicePageProps) => {
  const service = getServiceByUrlId((await params).serviceId);
  if (!service) notFound();

  const breadcrumbs = [
    { label: UI_LABELS.HOME_CRUMB, href: ROUTES.HOME },
    { label: SERVICES_PAGE.breadcrumbLabel, href: ROUTES.SERVICES },
    { label: service.name, href: ROUTE_BUILDERS.service(service.urlId) },
  ];

  return (
    <>
      <JsonLd data={[serviceJsonLd(service), breadcrumbJsonLd(breadcrumbs)]} />
      <PageHero
        eyebrow={SERVICES_PAGE.breadcrumbLabel}
        title={service.name}
        subtitle={service.intro}
        breadcrumbs={breadcrumbs}
        ctas={[PRIMARY_CTAS.requestDemo, PRIMARY_CTAS.getInTouch]}
      />
      <ServiceSections sections={service.sections} />
      <CardGrid
        id="related-services"
        tone={service.sections.length % 2 === 0 ? 'default' : 'subtle'}
        title={SERVICES_PAGE.relatedTitle}
        items={getServicesByUrlIds(service.relatedServices)}
        getKey={(service) => service.urlId}
        renderItem={(service) => <ServiceCard service={service} />}
      />
      <CtaBand {...SITE_CTA_BAND} />
    </>
  );
};

export default ServicePage;
