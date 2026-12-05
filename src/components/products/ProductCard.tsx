import type { Product } from '@/types/product';
import { ROUTE_BUILDERS } from '@/constants/routeConstants';
import { AudienceChip } from '@/components/ui/Badge';
import { CardLink } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => (
  <article className="group relative flex w-full flex-col rounded-card bg-surface-subtle p-6 transition-colors duration-200 focus-within:bg-surface-tint hover:bg-surface-tint lg:p-7">
    <div className="flex items-start justify-between gap-4">
      <AudienceChip audience={product.audience} />
      <Icon
        name="arrowUpRight"
        className="text-text-muted transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary motion-reduce:transform-none"
      />
    </div>
    <h3 className="mt-6 text-h3 font-bold">
      <CardLink href={ROUTE_BUILDERS.product(product.urlId)}>{product.name}</CardLink>
    </h3>
    <p className="mt-2 max-w-prose text-text-secondary">{product.tagline}</p>
  </article>
);
