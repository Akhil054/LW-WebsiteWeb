import { ArrowLink } from '@/components/ui/ArrowLink';
import { LinkButton } from '@/components/ui/LinkButton';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CardGrid } from '@/components/sections/CardGrid';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { buildMetadata } from '@/utils/seo';
import { Hero } from './components/Hero';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ContactForm } from '../contact-us/components/ContactForm';
import { CustomerGrid } from '@/components/customers/CustomerGrid';
import { ProductShowcase } from '@/components/products/ProductShowcase';
import { COMPANY } from '@/data/common/company';
import { PRIMARY_CTAS } from '@/data/common/cta';
import { PAGE_SEO } from '@/data/pages';
import { CUSTOMERS_PAGE } from '@/data/pages/customers';
import { HOME_PAGE } from '@/data/pages/home';
import { PRODUCTS_PAGE } from '@/data/pages/products';
import { PRODUCTS } from '@/data/records/products';
import { SERVICES } from '@/data/records/services';
import { fetchPublishedCustomers } from '@/services/customer/customerService';
import { customerLogoSrc, customerProductName } from '@/utils/customers';

export const metadata = buildMetadata(PAGE_SEO.home);

export const revalidate = 60;

const HomePage = async () => {
  const { hero, about, careers, enquiry } = HOME_PAGE;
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
        modelLabel={hero.modelLabel}
        interactionHint={hero.interactionHint}
      />
      <Section id="about" labelledBy="about-heading">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              id="about-heading"
              title={about.title}
              intro={about.intro}
              className="lg:mb-6"
            />
            <ArrowLink href={about.viewAll.href} label={about.viewAll.label} />
          </div>
          <div className="grid gap-4 text-body-lg text-text-secondary lg:col-span-7 lg:self-center">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>
      <Section id="products" labelledBy="products-heading" tone="subtle">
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
        title={HOME_PAGE.services.title}
        intro={HOME_PAGE.services.intro}
        items={SERVICES}
        columns={4}
        getKey={(service) => service.urlId}
        renderItem={(service) => <ServiceCard service={service} />}
        viewAll={HOME_PAGE.services.viewAll}
      />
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
      <WhyChooseUs
        title={HOME_PAGE.whyChooseUs.title}
        items={HOME_PAGE.whyChooseUs.items}
        stats={HOME_PAGE.whyChooseUs.stats}
      />
      <Section id="careers" labelledBy="careers-heading" tone="subtle">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <SectionHeading
            id="careers-heading"
            title={careers.title}
            intro={careers.intro}
            className="mb-0!"
          />
          <LinkButton
            href={careers.cta.href}
            variant="secondary"
            icon="arrowRight"
            className="shrink-0 self-start sm:self-center"
          >
            {careers.cta.label}
          </LinkButton>
        </div>
      </Section>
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
