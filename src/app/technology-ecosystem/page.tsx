import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { buildMetadata } from '@/utils/seo';
import { EcosystemGrid } from './components/EcosystemGrid';
import { SITE_CTA_BAND } from '@/data/common/cta';
import { PAGE_SEO } from '@/data/pages';
import { TECHNOLOGY_ECOSYSTEM_PAGE } from '@/data/pages/technology-ecosystem';
import { ECOSYSTEM_CATEGORIES, getEcosystemItemsByCategory } from '@/data/records/ecosystem';

export const metadata = buildMetadata(PAGE_SEO.technologyEcosystem);

const groups = ECOSYSTEM_CATEGORIES.map((category) => ({
  ...category,
  items: getEcosystemItemsByCategory(category.id),
}));

const TechnologyEcosystemPage = () => (
  <>
    <PageHero {...TECHNOLOGY_ECOSYSTEM_PAGE.hero} />
    <EcosystemGrid
      id="ecosystem"
      {...TECHNOLOGY_ECOSYSTEM_PAGE.list}
      groups={groups}
      footnote={TECHNOLOGY_ECOSYSTEM_PAGE.trademarkNote}
    />
    <CtaBand {...SITE_CTA_BAND} />
  </>
);

export default TechnologyEcosystemPage;
