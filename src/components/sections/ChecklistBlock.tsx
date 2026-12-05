import type { SectionCopy } from '@/types/page';
import { CheckList } from '@/components/ui/CheckList';
import { Section, type SectionTone } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FadeIn } from './FadeIn';

interface ChecklistBlockProps extends SectionCopy {
  id: string;
  items: readonly string[];
  closing?: string;
  tone?: SectionTone;
}

export const ChecklistBlock = ({
  id,
  title,
  intro,
  items,
  closing,
  tone = 'default',
}: ChecklistBlockProps) => {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} labelledBy={headingId} tone={tone}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id={headingId}

            title={title}
            intro={intro}
            className="lg:mb-0"
          />
        </div>
        <FadeIn className="lg:col-span-7">
          <CheckList items={items} variant="card" />
          {closing && (
            <p className="mt-6 border-l-2 border-primary pl-4 font-medium text-text">{closing}</p>
          )}
        </FadeIn>
      </div>
    </Section>
  );
};
