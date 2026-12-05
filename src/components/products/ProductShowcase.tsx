import type { Product } from '@/types/product';
import { ROUTE_BUILDERS } from '@/constants/routeConstants';
import { AudienceChip } from '@/components/ui/Badge';
import { CardLink } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { ProductCard } from './ProductCard';
import { ProductScreen } from './ProductScreen';

interface ProductShowcaseProps {
  products: readonly Product[];
  featureLinkLabel: string;
  screenLabel: (name: string, title: string) => string;
}

export const ProductShowcase = ({
  products,
  featureLinkLabel,
  screenLabel,
}: ProductShowcaseProps) => {
  const [featured, ...rest] = products;
  if (!featured) return null;
  const screen = featured.screens[0];

  return (
    <div className="grid grid-cols-1 gap-5">
      <article
        data-surface="dark"
        className="group relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-panel bg-ink p-6 text-text-on-dark sm:p-8 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-8"
      >
        <div className="lg:col-span-5">
          <AudienceChip audience={featured.audience} />
          <h3 className="mt-4 text-h3 font-extrabold text-white lg:text-[1.75rem] lg:leading-tight">
            <CardLink href={ROUTE_BUILDERS.product(featured.urlId)} radius="panel">
              {featured.name}
            </CardLink>
          </h3>
          <p className="mt-2 max-w-prose text-text-on-dark">{featured.tagline}</p>
          <span
            aria-hidden="true"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-focus-dark"
          >
            {featureLinkLabel}
            <Icon
              name="arrowRight"
              className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
            />
          </span>
        </div>
        {screen && (
          <div className="lg:col-span-7">
            <ProductScreen
              screen={screen}
              label={screenLabel(featured.name, screen.title)}
              idSuffix={`${featured.urlId}-feature`}
              compact
            />
          </div>
        )}
      </article>
      {rest.length > 0 && (
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {rest.map((product) => (
            <li key={product.urlId} className="flex">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
