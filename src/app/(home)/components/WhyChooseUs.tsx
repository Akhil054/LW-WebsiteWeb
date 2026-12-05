import type { HomeStat, WhyPoint } from '@/types/page';
import { Section, type SectionTone } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface WhyChooseUsProps {
  title: string;
  items: readonly WhyPoint[];
  stats: readonly HomeStat[];
  tone?: SectionTone;
}

export const WhyChooseUs = ({ title, items, stats, tone }: WhyChooseUsProps) => {
  const confirmedStats = stats.filter(
    (stat): stat is HomeStat & { value: string } => stat.value !== null
  );
  return (
    <Section id="why-choose-us" labelledBy="why-choose-us-heading" tone={tone}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <SectionHeading
          id="why-choose-us-heading"
          title={title}
          className="lg:col-span-4 lg:mb-0"
        />
        <ol className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 lg:col-span-8">
          {items.map((item, index) => (
            <li key={item.title} className="flex gap-3">
              <span
                aria-hidden="true"
                className="w-7 shrink-0 font-heading text-base leading-6 font-extrabold text-primary tabular-nums"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-base leading-6 font-bold">{item.title}</h3>
                <p className="mt-0.5 max-w-prose text-small text-text-secondary">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {confirmedStats.length > 0 && (
        <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3">
          {confirmedStats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-small text-text-secondary">{stat.label}</dt>
              <dd className="mt-1 font-heading text-h2 font-extrabold text-text">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </Section>
  );
};
