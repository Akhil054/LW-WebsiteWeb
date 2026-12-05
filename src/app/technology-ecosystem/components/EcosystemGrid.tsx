import type { EcosystemItem } from '@/types/ecosystem';
import type { SectionCopy } from '@/types/page';
import { Section, type SectionTone } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LogoWall } from '@/components/sections/LogoWall';

export interface EcosystemGroup {
  id: string;
  title: string;
  items: readonly EcosystemItem[];
}

interface EcosystemGridProps extends SectionCopy {
  id: string;
  groups: readonly EcosystemGroup[];
  footnote?: string;
  tone?: SectionTone;
}

export const EcosystemGrid = ({ id, title, intro, groups, footnote, tone }: EcosystemGridProps) => {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} labelledBy={headingId} tone={tone}>
      <SectionHeading id={headingId} title={title} intro={intro} />
      <div className="grid gap-10">
        {groups.map((group) => {
          const groupHeadingId = `${id}-${group.id}-heading`;
          return (
            <div key={group.id} role="group" aria-labelledby={groupHeadingId}>
              <h3 id={groupHeadingId} className="text-h3 font-bold">
                {group.title}
              </h3>
              <LogoWall items={group.items} layout="wrap" className="mt-4 -ml-2" />
            </div>
          );
        })}
      </div>
      {footnote && <p className="mt-10 text-small text-text-secondary">{footnote}</p>}
    </Section>
  );
};
