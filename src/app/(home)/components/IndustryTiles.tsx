import Link from 'next/link';
import type { IconName } from '@/types/icon';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Icon } from '@/components/ui/Icon';
import { Section, type SectionTone } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';

export interface IndustryTile {
  urlId: string;
  name: string;
  icon: IconName;
  href: string;
}

interface IndustryTilesProps {
  title: string;
  intro: string;
  industries: readonly IndustryTile[];
  viewAll: { label: string; href: string };
  tone?: SectionTone;
}

export const IndustryTiles = ({ title, intro, industries, viewAll, tone }: IndustryTilesProps) => (
  <Section id="industries" labelledBy="industries-heading" tone={tone}>
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-4">
        <SectionHeading id="industries-heading" title={title} intro={intro} className="lg:mb-6" />
        <ArrowLink href={viewAll.href} label={viewAll.label} />
      </div>
      <ul className="grid grid-cols-1 gap-2 xs:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:self-center">
        {industries.map((industry) => (
          <li key={industry.urlId} className="flex">
            <Link
              href={industry.href}
              className="flex min-h-14 w-full items-center gap-3 rounded-input bg-surface-subtle px-4 py-3 text-small font-semibold text-text transition-colors hover:bg-surface-tint hover:text-primary-hover"
            >
              <Icon name={industry.icon} className="text-primary" />
              {industry.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);
