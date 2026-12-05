import Link from 'next/link';
import { UI_LABELS } from '@/constants/uiConstants';
import { Icon } from './Icon';

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs = ({ items }: BreadcrumbsProps) => (
  <nav aria-label={UI_LABELS.BREADCRUMB} className="mb-6">
    <ol className="flex flex-wrap items-center gap-1.5 text-small text-text-on-dark-muted">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <li key={item.href} className="flex items-center gap-1.5">
            {isLast ? (
              <span aria-current="page" className="font-medium text-text-on-dark">
                {item.label}
              </span>
            ) : (
              <>
                <Link
                  href={item.href}
                  className="inline-flex min-h-6 items-center underline-offset-4 hover:text-text-on-dark hover:underline"
                >
                  {item.label}
                </Link>
                <Icon name="chevronRight" size={16} />
              </>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);
