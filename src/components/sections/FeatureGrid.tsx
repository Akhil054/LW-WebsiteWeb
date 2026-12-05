import type { Feature, SectionCopy } from '@/types/page';
import { Card } from '@/components/ui/Card';
import { IconChip } from '@/components/ui/Icon';
import { type SectionTone } from '@/components/ui/Section';
import { CardGrid, type CardGridProps } from './CardGrid';

interface FeatureGridProps extends SectionCopy {
  id: string;
  items: readonly Feature[];
  columns?: CardGridProps<Feature>['columns'];
  tone?: SectionTone;
}

export const FeatureGrid = ({ items, ...section }: FeatureGridProps) => (
  <CardGrid
    {...section}
    items={items}
    getKey={(item) => item.title}
    renderItem={(item) => (
      <Card className="w-full">
        <IconChip name={item.icon} />
        <h3 className="mt-5 text-h3 font-bold">{item.title}</h3>
        <p className="mt-2 text-text-secondary">{item.description}</p>
      </Card>
    )}
  />
);
