import { ROUTES } from '@/constants/routeConstants';
import { Card } from '@/components/ui/Card';
import { LinkButton } from '@/components/ui/LinkButton';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ChecklistBlock } from '@/components/sections/ChecklistBlock';
import { CtaBand } from '@/components/sections/CtaBand';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { OfficeCards } from '@/components/sections/OfficeCards';
import { PageHero } from '@/components/sections/PageHero';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { ProseBlock } from '@/components/sections/ProseBlock';
import { buildMetadata } from '@/utils/seo';
import { COMPANY } from '@/data/common/company';
import { SITE_CTA_BAND } from '@/data/common/cta';
import { PAGE_SEO } from '@/data/pages';
import { ABOUT_PAGE } from '@/data/pages/about';
import { CONTACT_US_PAGE } from '@/data/pages/contact-us';

export const metadata = buildMetadata(PAGE_SEO.about);

const AboutPage = () => {
  const { leadership, capabilities } = ABOUT_PAGE;
  return (
    <>
      <PageHero {...ABOUT_PAGE.hero} />
      <ProseBlock id="introduction" {...ABOUT_PAGE.intro} />
      <FeatureGrid
        id="vision-mission"
        title={ABOUT_PAGE.visionMissionCopy.title}
        items={ABOUT_PAGE.visionMission}
        columns={2}
        tone="subtle"
      />
      <FeatureGrid id="core-values" {...ABOUT_PAGE.values} columns={3} />
      <ProcessSteps id="product-expertise" {...ABOUT_PAGE.expertise} tone="subtle" />
      <ProseBlock
        id="technology-capabilities"
        title={capabilities.title}
        paragraphs={capabilities.paragraphs}
        aside={
          <LinkButton
            href={ROUTES.TECHNOLOGY_ECOSYSTEM}
            variant="secondary"
            icon={capabilities.cta.icon}
            className="mt-8"
          >
            {capabilities.cta.label}
          </LinkButton>
        }
      />
      <Section id="leadership" labelledBy="leadership-heading" tone="subtle">
        <SectionHeading id="leadership-heading" title={leadership.title} intro={leadership.intro} />
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_PAGE.leadershipRoles.map((person) => (
            <li key={person.role} className="flex">
              <Card className="w-full items-center text-center">
                <span
                  aria-hidden="true"
                  className="inline-flex size-20 items-center justify-center rounded-full bg-surface-tint font-heading text-xl font-extrabold text-primary-hover"
                >
                  {person.initials}
                </span>
                <h3 className="mt-5 text-h3 font-bold">{person.role}</h3>
                <p className="mt-1 text-text-secondary">{person.name}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <ChecklistBlock
        id="business-objectives"
        title={ABOUT_PAGE.objectives.title}
        intro={ABOUT_PAGE.objectives.intro}
        items={ABOUT_PAGE.objectives.items}
      />
      <ProseBlock id="commitment" tone="subtle" {...ABOUT_PAGE.commitment} />
      <Section id="offices" labelledBy="offices-heading">
        <SectionHeading id="offices-heading" {...ABOUT_PAGE.offices} />
        <OfficeCards
          offices={COMPANY.offices}
          email={COMPANY.email}
          labels={CONTACT_US_PAGE.labels}
        />
      </Section>
      <CtaBand {...SITE_CTA_BAND} />
    </>
  );
};

export default AboutPage;
