import type { IconName } from '@/types/icon';
import type { SectionCopy } from '@/types/page';
import { Chip } from '@/components/ui/Chip';
import { type SectionTone } from '@/components/ui/Section';
import { CardGrid } from '@/components/sections/CardGrid';

export interface ChipCloudItem {
  label: string;
  href?: string;
  icon?: IconName;
}

interface ChipCloudProps extends SectionCopy {
  id: string;
  items: readonly ChipCloudItem[];
  tone?: SectionTone;
}

export const ChipCloud = ({ items, ...section }: ChipCloudProps) => (
  <CardGrid
    {...section}
    layout="wrap"
    items={items}
    getKey={(item) => item.label}
    renderItem={(item) => (
      <Chip href={item.href} icon={item.icon}>
        {item.label}
      </Chip>
    )}
  />
);
