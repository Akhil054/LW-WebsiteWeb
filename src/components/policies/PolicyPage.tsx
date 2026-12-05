import type { PageHeroConfig } from '@/types/page';
import { Icon } from '@/components/ui/Icon';
import { Section } from '@/components/ui/Section';
import { PolicyContent } from './PolicyContent';
import { PageHero } from '@/components/sections/PageHero';

export interface LegalReviewNote {
  show: boolean;
  title: string;
  body: string;
}

interface PolicyPageProps {
  id: string;
  hero: PageHeroConfig;
  legalReviewNote: LegalReviewNote;
  contactEmail: string;
  source: string;
}

export const PolicyPage = ({
  id,
  hero,
  legalReviewNote,
  contactEmail,
  source,
}: PolicyPageProps) => (
  <>
    <PageHero {...hero} />
    <Section id={id}>
      {legalReviewNote.show && (
        <div
          role="note"
          className="mb-10 flex max-w-3xl gap-3 rounded-card border border-warning-text/30 bg-warning-bg p-5 text-warning-text"
        >
          <Icon name="info" className="mt-0.5" />
          <p>
            <strong className="font-semibold">{legalReviewNote.title}.</strong>{' '}
            {legalReviewNote.body}{' '}
            <a href={`mailto:${contactEmail}`} className="font-semibold underline">
              {contactEmail}
            </a>
            .
          </p>
        </div>
      )}
      <PolicyContent source={source} />
    </Section>
  </>
);
