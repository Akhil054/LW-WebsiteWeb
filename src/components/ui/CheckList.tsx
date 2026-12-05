import { cn } from '@/utils/cn';
import { Icon } from './Icon';

interface CheckListProps {
  items: readonly string[];
  variant?: 'plain' | 'card';
  className?: string;
}

export const CheckList = ({ items, variant = 'plain', className }: CheckListProps) => (
  <ul className={cn('grid', variant === 'card' ? 'gap-3 sm:grid-cols-2' : 'gap-4', className)}>
    {items.map((item) => (
      <li
        key={item}
        className={cn(
          'flex gap-3',
          variant === 'card' && 'rounded-card border border-border bg-white p-4 shadow-sm'
        )}
      >
        <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-success-bg text-success">
          <Icon name="check" size={16} />
        </span>
        <span className="text-text">{item}</span>
      </li>
    ))}
  </ul>
);
