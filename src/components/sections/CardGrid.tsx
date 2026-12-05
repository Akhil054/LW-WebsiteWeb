import type { ReactNode } from 'react';
import type { SectionCopy } from '@/types/page';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Section, type SectionTone } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/utils/cn';
import { FadeIn } from './FadeIn';

const GRID_COLUMNS = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
} as const;

export type CardGridLayout = 'grid' | 'wrap' | 'stack';

const LIST_CLASSES: Record<CardGridLayout, string> = {
  grid: 'grid grid-cols-1 gap-5',
  wrap: 'flex flex-wrap gap-3',
  stack: 'grid grid-cols-1 gap-12',
};

export interface CardGridProps<T> extends SectionCopy {
  id: string;
  items: readonly T[];
  getKey: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  getItemId?: (item: T) => string;
  layout?: CardGridLayout;
  columns?: keyof typeof GRID_COLUMNS;
  before?: ReactNode;
  viewAll?: { label: string; href: string };
  tone?: SectionTone;
}

export const CardGrid = <T,>({
  id,
  title,
  intro,
  items,
  getKey,
  renderItem,
  getItemId,
  layout = 'grid',
  columns = 3,
  before,
  viewAll,
  tone = 'default',
}: CardGridProps<T>) => {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} labelledBy={headingId} tone={tone}>
      <SectionHeading id={headingId} title={title} intro={intro} />
      {before}
      <FadeIn>
        <ul className={cn(LIST_CLASSES[layout], layout === 'grid' && GRID_COLUMNS[columns])}>
          {items.map((item) => (
            <li
              key={getKey(item)}
              id={getItemId?.(item)}
              className={layout === 'grid' ? 'flex' : undefined}
            >
              {renderItem(item)}
            </li>
          ))}
        </ul>
      </FadeIn>
      {viewAll && (
        <div className="mt-8">
          <ArrowLink href={viewAll.href} label={viewAll.label} />
        </div>
      )}
    </Section>
  );
};
