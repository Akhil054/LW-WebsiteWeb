import { Suspense } from 'react';
import { UI_LABELS } from '@/constants/uiConstants';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { PageHero } from '@/components/sections/PageHero';
import { SocialLinks } from '@/components/layout/SocialLinks';
import Image from 'next/image';
import { EXTERNAL_LINK_PROPS } from '@/utils/links';
import { buildMetadata } from '@/utils/seo';
import { ContactDetails } from './components/ContactDetails';
import { ContactForm } from './components/ContactForm';
import { ContactFormFromParams } from './components/ContactFormFromParams';
import { COMPANY } from '@/data/common/company';
import { PAGE_SEO } from '@/data/pages';
import { CONTACT_US_PAGE } from '@/data/pages/contact-us';

export const metadata = buildMetadata(PAGE_SEO.contact);

const formProps = {
  title: CONTACT_US_PAGE.form.title,
  intro: CONTACT_US_PAGE.form.intro,
  fallbackEmail: COMPANY.email,
};

const ContactPage = () => (
  <>
    <PageHero {...CONTACT_US_PAGE.hero} />
    <Section id="contact" tone="subtle">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Suspense fallback={<ContactForm {...formProps} />}>
            <ContactFormFromParams {...formProps} />
          </Suspense>
        </div>
        <div className="grid content-start gap-6 lg:col-span-5">
          <Card>
            <h2 className="text-lg font-bold">{CONTACT_US_PAGE.company.title}</h2>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-text-secondary">
              <Icon name="clock" size={16} />
              <span className="font-medium text-text">{CONTACT_US_PAGE.company.hoursLabel}:</span>
              {COMPANY.workingHours.text}
            </p>
            <div className="mt-4">
              <p className="text-small text-text-muted">{CONTACT_US_PAGE.company.socialLabel}</p>
              <SocialLinks links={COMPANY.social} tone="light" className="mt-2" />
            </div>
          </Card>
          <ContactDetails
            email={COMPANY.email}
            offices={COMPANY.offices}
            responseTimeNote={COMPANY.responseTimeNote}
            copy={{
              emailTitle: CONTACT_US_PAGE.emailCard.title,
              emailLead: CONTACT_US_PAGE.emailCard.lead,
              officesTitle: CONTACT_US_PAGE.officesTitle,
            }}
            labels={CONTACT_US_PAGE.labels}
          />
        </div>
      </div>
      <figure
        id="map"
        data-slot="map"
        className="mt-12 overflow-hidden rounded-card bg-white shadow-sm ring-1 ring-border/60"
      >
        <div className="relative">
          <Image
            src={CONTACT_US_PAGE.map.image.src}
            alt={CONTACT_US_PAGE.map.image.alt}
            width={CONTACT_US_PAGE.map.image.width}
            height={CONTACT_US_PAGE.map.image.height}
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="h-64 w-full object-cover sm:h-80 lg:h-auto"
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center"
          >
            <span className="rounded-full bg-primary px-3 py-1 text-small font-semibold whitespace-nowrap text-white shadow-md">
              {COMPANY.brandName}
            </span>
            <span className="size-0 border-x-8 border-t-8 border-x-transparent border-t-primary" />
            <span className="mt-0.5 size-3 rounded-full border-2 border-white bg-primary shadow-md" />
          </span>
        </div>
        <figcaption className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-h3 font-bold">{CONTACT_US_PAGE.map.title}</h2>
            <p className="mt-1 text-small text-text-secondary">{CONTACT_US_PAGE.map.address}</p>
          </div>
          <div className="flex flex-col items-start gap-1 sm:items-end">
            <a
              href={CONTACT_US_PAGE.map.directionsHref}
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
              {...EXTERNAL_LINK_PROPS}
            >
              <Icon name="mapPin" size={20} />
              {CONTACT_US_PAGE.map.directionsLabel}
              <span className="sr-only">{UI_LABELS.EXTERNAL_LINK_SR}</span>
            </a>
            <p className="text-xs text-text-secondary">{CONTACT_US_PAGE.map.attribution}</p>
          </div>
        </figcaption>
      </figure>
    </Section>
  </>
);

export default ContactPage;
