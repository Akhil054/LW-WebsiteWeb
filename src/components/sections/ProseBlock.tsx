import type { ReactNode } from 'react';
import { Section, type SectionTone } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface ProseBlockProps {
  id: string;
  title: string;
  paragraphs: readonly string[];
  tone?: SectionTone;
  aside?: ReactNode;
}

export const ProseBlock = ({ id, title, paragraphs, tone = 'default', aside }: ProseBlockProps) => {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} labelledBy={headingId} tone={tone}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id={headingId} title={title} className="lg:mb-0" />
        </div>
        <div className="lg:col-span-7">
          <div className="space-y-5 text-body-lg text-text-secondary">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {aside}
        </div>
      </div>
    </Section>
  );
};
