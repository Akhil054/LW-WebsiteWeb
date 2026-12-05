import Image from 'next/image';
import { cn } from '@/utils/cn';

export interface LogoWallItem {
  id: string;
  name: string;
  logo?: string;
}

interface LogoWallProps {
  items: readonly LogoWallItem[];
  layout?: 'grid' | 'wrap';
  className?: string;
}

const LIST_CLASSES = {
  grid: 'grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6',
  wrap: 'flex flex-wrap gap-2',
} as const;

export const LogoWall = ({ items, layout = 'grid', className }: LogoWallProps) => (
  <ul className={cn(LIST_CLASSES[layout], className)}>
    {items.map((item) => (
      <li
        key={item.id}
        className={cn(
          'group flex flex-col items-center gap-3 rounded-card px-2 py-5 transition-colors duration-200 hover:bg-surface-subtle',
          layout === 'wrap' && 'w-[calc(33.333%-0.375rem)] sm:w-32'
        )}
      >
        {item.logo ? (
          <>
            <Image
              src={item.logo}
              alt={item.name}
              width={40}
              height={40}
              loading="lazy"
              className="size-10 opacity-70 grayscale transition-[filter,opacity] duration-200 group-hover:opacity-100 group-hover:grayscale-0"
            />
            <span aria-hidden="true" className="text-center text-small text-text-secondary">
              {item.name}
            </span>
          </>
        ) : (
          <span className="flex h-10 items-center font-heading text-xl font-extrabold tracking-tight text-text-secondary transition-colors group-hover:text-text">
            {item.name}
          </span>
        )}
      </li>
    ))}
  </ul>
);
