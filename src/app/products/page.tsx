import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { buildMetadata } from '@/utils/seo';
import { ProductShowcase } from '@/components/products/ProductShowcase';
import { SITE_CTA_BAND } from '@/data/common/cta';
import { PAGE_SEO } from '@/data/pages';
import { PRODUCTS_PAGE } from '@/data/pages/products';
import { PRODUCTS } from '@/data/records/products';

export const metadata = buildMetadata(PAGE_SEO.products);

const ProductsPage = () => (
  <>
    <PageHero {...PRODUCTS_PAGE.hero} />
    <Section id="all-products" labelledBy="all-products-heading">
      <SectionHeading
        id="all-products-heading"
        title={PRODUCTS_PAGE.listTitle}
        intro={PRODUCTS_PAGE.listIntro}
      />
      <ProductShowcase
        products={PRODUCTS}
        featureLinkLabel={PRODUCTS_PAGE.viewProduct}
        screenLabel={PRODUCTS_PAGE.screenLabel}
      />
    </Section>
    <CtaBand {...SITE_CTA_BAND} />
  </>
);

export default ProductsPage;
