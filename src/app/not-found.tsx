import type { Metadata } from 'next';
import Link from 'next/link';
import { ROUTES } from '@/constants/routeConstants';
import { Icon } from '@/components/ui/Icon';
import { PageHero } from '@/components/sections/PageHero';
import { MAIN_NAV } from '@/data/common/navigation';
import { PAGE_SEO } from '@/data/pages';
import { NOT_FOUND_PAGE } from '@/data/pages/not-found';

export const metadata: Metadata = {
  title: PAGE_SEO.notFound.title,
  description: PAGE_SEO.notFound.description,
};

const NotFoundPage = () => (
  <PageHero
    eyebrow={NOT_FOUND_PAGE.eyebrow}
    title={NOT_FOUND_PAGE.title}
    subtitle={NOT_FOUND_PAGE.subtitle}
    ctas={[NOT_FOUND_PAGE.homeCta, NOT_FOUND_PAGE.contactCta]}
  >
    <nav aria-labelledby="not-found-links" className="mt-12">
      <h2 id="not-found-links" className="text-h3 font-bold text-white">
        {NOT_FOUND_PAGE.linksTitle}
      </h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {MAIN_NAV.filter((item) => item.href !== ROUTES.HOME).map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className="flex min-h-11 items-center justify-between gap-3 rounded-input border border-white/10 bg-white/5 px-4 text-text-on-dark transition-colors hover:border-white/30 hover:bg-white/10"
            >
              {item.label}
              <Icon name="arrowRight" size={16} />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </PageHero>
);

export default NotFoundPage;
