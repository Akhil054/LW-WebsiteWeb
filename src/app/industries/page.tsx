import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { buildMetadata } from '@/utils/seo';
import { IndustryGrid } from './components/IndustryGrid';
import { SITE_CTA_BAND } from '@/data/common/cta';
import { PAGE_SEO } from '@/data/pages';
import { INDUSTRIES_PAGE } from '@/data/pages/industries';
import { INDUSTRIES } from '@/data/records/industries';
import { getProductsByUrlIds } from '@/data/records/products';
import { getServicesByUrlIds } from '@/data/records/services';

export const metadata = buildMetadata(PAGE_SEO.industries);

const IndustriesPage = () => (
  <>
    <PageHero {...INDUSTRIES_PAGE.hero} />
    <IndustryGrid
      id="industry-list"
      {...INDUSTRIES_PAGE.list}
      productsLabel={INDUSTRIES_PAGE.productsLabel}
      servicesLabel={INDUSTRIES_PAGE.servicesLabel}
      industries={INDUSTRIES.map((industry) => ({
        ...industry,
        products: getProductsByUrlIds(industry.relevantProducts),
        services: getServicesByUrlIds(industry.relevantServices),
      }))}
    />
    <CtaBand {...SITE_CTA_BAND} />
  </>
);

export default IndustriesPage;
