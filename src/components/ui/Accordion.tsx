import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Icon } from './Icon';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  tone?: 'light' | 'dark';
  className?: string;
}

export const Accordion = ({ items, tone = 'light', className }: AccordionProps) => (
  <div
    className={cn('divide-y', tone === 'light' ? 'divide-border' : 'divide-white/10', className)}
  >
    {items.map((item) => (
      <details key={item.id} className="group">
        <summary
          className={cn(
            'flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden',
            tone === 'light' ? 'text-text' : 'text-text-on-dark'
          )}
        >
          {item.title}
          <Icon
            name="chevronDown"
            className="transition-transform duration-200 group-open:rotate-180"
          />
        </summary>
        <div className="pb-4">{item.content}</div>
      </details>
    ))}
  </div>
);
