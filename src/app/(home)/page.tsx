import { ROUTE_BUILDERS, ROUTES } from '@/constants/routeConstants';
import type { EcosystemItem } from '@/types/ecosystem';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CardGrid } from '@/components/sections/CardGrid';
import { LogoWall } from '@/components/sections/LogoWall';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { buildMetadata } from '@/utils/seo';
import { Hero } from './components/Hero';
import { IndustryTiles } from './components/IndustryTiles';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ContactForm } from '../contact-us/components/ContactForm';
import { CustomerGrid } from '@/components/customers/CustomerGrid';
import { ProductShowcase } from '@/components/products/ProductShowcase';
import { COMPANY } from '@/data/common/company';
import { PRIMARY_CTAS } from '@/data/common/cta';
import { PAGE_SEO } from '@/data/pages';
import { CUSTOMERS_PAGE } from '@/data/pages/customers';
import { ECOSYSTEM_HOME_IDS, HERO_ORBIT_IDS, HOME_PAGE } from '@/data/pages/home';
import { PRODUCTS_PAGE } from '@/data/pages/products';
import { getEcosystemItemsByIds } from '@/data/records/ecosystem';
import { INDUSTRIES } from '@/data/records/industries';
import { PRODUCTS } from '@/data/records/products';
import { SERVICES } from '@/data/records/services';
import { fetchPublishedCustomers } from '@/services/customer/customerService';
import { customerLogoSrc, customerProductName } from '@/utils/customers';

export const metadata = buildMetadata(PAGE_SEO.home);


export const revalidate = 60;

const withLogo = (items: EcosystemItem[]) =>
  items.flatMap((item) => (item.logo ? [{ id: item.id, name: item.name, logo: item.logo }] : []));

const orbit = {
  inner: withLogo(getEcosystemItemsByIds(HERO_ORBIT_IDS.inner)),
  outer: withLogo(getEcosystemItemsByIds(HERO_ORBIT_IDS.outer)),
};

const industries = INDUSTRIES.map((industry) => ({
  urlId: industry.urlId,
  name: industry.name,
  icon: industry.icon,
  href: ROUTE_BUILDERS.anchor(ROUTES.INDUSTRIES, industry.urlId),
}));

const HomePage = async () => {
  const { hero, enquiry } = HOME_PAGE;
  const customers = (await fetchPublishedCustomers())
    .slice(0, HOME_PAGE.customers.limit)
    .map((customer) => ({
      ...customer,
      productName: customerProductName(customer),
      logoSrc: customerLogoSrc(customer),
    }));

  return (
    <>
      <Hero
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        ctas={hero.ctas}
        orbit={orbit}
        illustrationLabel={hero.illustrationLabel}
        orbitLabel={hero.orbitLabel}
      />
      <Section id="products" labelledBy="products-heading">
        <SectionHeading
          id="products-heading"
          title={HOME_PAGE.products.title}
          intro={HOME_PAGE.products.intro}
        />
        <ProductShowcase
          products={PRODUCTS}
          featureLinkLabel={PRODUCTS_PAGE.viewProduct}
          screenLabel={PRODUCTS_PAGE.screenLabel}
        />
        <div className="mt-8">
          <ArrowLink
            href={HOME_PAGE.products.viewAll.href}
            label={HOME_PAGE.products.viewAll.label}
          />
        </div>
      </Section>
      <CardGrid
        id="services"
        tone="subtle"
        title={HOME_PAGE.services.title}
        intro={HOME_PAGE.services.intro}
        items={SERVICES}
        columns={4}
        getKey={(service) => service.urlId}
        renderItem={(service) => <ServiceCard service={service} />}
        viewAll={HOME_PAGE.services.viewAll}
      />
      <Section id="technology" labelledBy="technology-heading">
        <SectionHeading
          id="technology-heading"
          title={HOME_PAGE.technology.title}
          intro={HOME_PAGE.technology.intro}
        />
        <LogoWall items={getEcosystemItemsByIds(ECOSYSTEM_HOME_IDS)} className="-mx-2" />
        <div className="mt-6">
          <ArrowLink
            href={HOME_PAGE.technology.viewAll.href}
            label={HOME_PAGE.technology.viewAll.label}
          />
        </div>
      </Section>
      {customers.length > 0 && (
        <CustomerGrid
          id="customers"
          tone="subtle"
          title={HOME_PAGE.customers.title}
          intro={HOME_PAGE.customers.intro}
          customers={customers}
          labels={CUSTOMERS_PAGE.labels}
          viewAll={HOME_PAGE.customers.viewAll}
        />
      )}
      <IndustryTiles
        title={HOME_PAGE.industries.title}
        intro={HOME_PAGE.industries.intro}
        industries={industries}
        viewAll={HOME_PAGE.industries.viewAll}
      />
      <WhyChooseUs
        tone="subtle"
        title={HOME_PAGE.whyChooseUs.title}
        items={HOME_PAGE.whyChooseUs.items}
        stats={HOME_PAGE.whyChooseUs.stats}
      />
      <Section id="enquiry" labelledBy="enquiry-heading">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              id="enquiry-heading"
              title={enquiry.title}
              intro={enquiry.intro}
              className="lg:mb-6"
            />
            <ArrowLink
              href={PRIMARY_CTAS.requestDemo.href}
              label={PRIMARY_CTAS.requestDemo.label}
            />
          </div>
          <div className="lg:col-span-7">
            <ContactForm
              title={enquiry.formTitle}
              intro={enquiry.formIntro}
              fallbackEmail={COMPANY.email}
            />
          </div>
        </div>
      </Section>
    </>
  );
};

export default HomePage;
