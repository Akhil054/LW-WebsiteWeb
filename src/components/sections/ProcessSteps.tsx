import type { ProcessStep, SectionCopy } from '@/types/page';
import { Section, type SectionTone } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FadeIn } from './FadeIn';

interface ProcessStepsProps extends SectionCopy {
  id: string;
  steps: readonly ProcessStep[];
  tone?: SectionTone;
}

export const ProcessSteps = ({ id, title, intro, steps, tone = 'default' }: ProcessStepsProps) => {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} labelledBy={headingId} tone={tone}>
      <SectionHeading id={headingId} title={title} intro={intro} />
      <FadeIn>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-card border border-border bg-white p-6 shadow-sm"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-10 items-center justify-center rounded-full bg-brand-gradient font-heading text-small font-bold text-white"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-text-secondary">{step.description}</p>
            </li>
          ))}
        </ol>
      </FadeIn>
    </Section>
  );
};
