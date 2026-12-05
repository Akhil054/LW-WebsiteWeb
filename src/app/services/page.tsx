import { CardGrid } from '@/components/sections/CardGrid';
import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { buildMetadata } from '@/utils/seo';
import { SITE_CTA_BAND } from '@/data/common/cta';
import { PAGE_SEO } from '@/data/pages';
import { SERVICES_PAGE } from '@/data/pages/services';
import { SERVICES } from '@/data/records/services';

export const metadata = buildMetadata(PAGE_SEO.services);

const ServicesPage = () => (
  <>
    <PageHero {...SERVICES_PAGE.hero} />
    <CardGrid
      id="all-services"
      {...SERVICES_PAGE.list}
      items={SERVICES}
      getKey={(service) => service.urlId}
      columns={4}
      renderItem={(service) => <ServiceCard service={service} />}
    />
    <CtaBand {...SITE_CTA_BAND} />
  </>
);

export default ServicesPage;
