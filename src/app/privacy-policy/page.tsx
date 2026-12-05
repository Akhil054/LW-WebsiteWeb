import { PolicyPage } from '@/components/policies/PolicyPage';
import { readContentFile } from '@/utils/content';
import { buildMetadata } from '@/utils/seo';
import { COMPANY } from '@/data/common/company';
import { PAGE_SEO } from '@/data/pages';
import { PRIVACY_POLICY_PAGE } from '@/data/pages/privacy-policy';

export const metadata = buildMetadata(PAGE_SEO.privacyPolicy);

const PrivacyPolicyPage = () => (
  <PolicyPage
    id="policy"
    hero={PRIVACY_POLICY_PAGE.hero}
    legalReviewNote={PRIVACY_POLICY_PAGE.legalReviewNote}
    contactEmail={COMPANY.email}
    source={readContentFile(PRIVACY_POLICY_PAGE.contentFile)}
  />
);

export default PrivacyPolicyPage;
