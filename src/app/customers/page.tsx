import { CustomerGrid } from '@/components/customers/CustomerGrid';
import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { fetchPublishedCustomers } from '@/services/customer/customerService';
import { customerLogoSrc, customerProductName } from '@/utils/customers';
import { buildMetadata } from '@/utils/seo';
import { SITE_CTA_BAND } from '@/data/common/cta';
import { PAGE_SEO } from '@/data/pages';
import { CUSTOMERS_PAGE } from '@/data/pages/customers';

export const metadata = buildMetadata(PAGE_SEO.customers);

export const revalidate = 60;

const CustomersPage = async () => {
  const customers = (await fetchPublishedCustomers()).map((customer) => ({
    ...customer,
    productName: customerProductName(customer),
    logoSrc: customerLogoSrc(customer),
  }));

  return (
    <>
      <PageHero {...CUSTOMERS_PAGE.hero} />
      <CustomerGrid
        id="customer-portfolio"
        tone="subtle"
        {...CUSTOMERS_PAGE.list}
        customers={customers}
        labels={CUSTOMERS_PAGE.labels}
        emptyMessage={CUSTOMERS_PAGE.emptyMessage}
      />
      <CtaBand {...SITE_CTA_BAND} />
    </>
  );
};

export default CustomersPage;
