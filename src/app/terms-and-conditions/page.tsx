import { PolicyPage } from '@/components/policies/PolicyPage';
import { readContentFile } from '@/utils/content';
import { buildMetadata } from '@/utils/seo';
import { COMPANY } from '@/data/common/company';
import { PAGE_SEO } from '@/data/pages';
import { TERMS_AND_CONDITIONS_PAGE } from '@/data/pages/terms-and-conditions';

export const metadata = buildMetadata(PAGE_SEO.termsAndConditions);

const TermsAndConditionsPage = () => (
  <PolicyPage
    id="terms"
    hero={TERMS_AND_CONDITIONS_PAGE.hero}
    legalReviewNote={TERMS_AND_CONDITIONS_PAGE.legalReviewNote}
    contactEmail={COMPANY.email}
    source={readContentFile(TERMS_AND_CONDITIONS_PAGE.contentFile)}
  />
);

export default TermsAndConditionsPage;
