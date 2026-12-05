import { Suspense } from 'react';
import { CheckList } from '@/components/ui/CheckList';
import { Section } from '@/components/ui/Section';
import { PageHero } from '@/components/sections/PageHero';
import { buildMetadata } from '@/utils/seo';
import { DemoRequestForm } from './components/DemoRequestForm';
import { DemoRequestFormFromParams } from './components/DemoRequestFormFromParams';
import { COMPANY } from '@/data/common/company';
import { PAGE_SEO } from '@/data/pages';
import { REQUEST_DEMO_PAGE } from '@/data/pages/request-a-demo';
import { PRODUCTS } from '@/data/records/products';
import { SERVICES } from '@/data/records/services';

export const metadata = buildMetadata(PAGE_SEO.requestDemo);

const formProps = {
  title: REQUEST_DEMO_PAGE.form.title,
  intro: REQUEST_DEMO_PAGE.form.intro,
  productOptions: [
    ...PRODUCTS.map((product) => ({
      value: product.urlId,
      label: product.name,
    })),
    ...SERVICES.map((service) => ({ value: service.urlId, label: service.name })),
  ],
  fallbackEmail: COMPANY.email,
};

const RequestDemoPage = () => (
  <>
    <PageHero {...REQUEST_DEMO_PAGE.hero} />
    <Section id="request-demo" tone="subtle">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-h3">{REQUEST_DEMO_PAGE.value.title}</h2>
          <CheckList items={REQUEST_DEMO_PAGE.value.items} className="mt-6" />
        </div>
        <div className="lg:col-span-7">
          <Suspense fallback={<DemoRequestForm {...formProps} />}>
            <DemoRequestFormFromParams {...formProps} />
          </Suspense>
        </div>
      </div>
    </Section>
  </>
);

export default RequestDemoPage;
