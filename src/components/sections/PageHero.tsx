import type { ReactNode } from 'react';
import type { PageHeroConfig } from '@/types/page';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/ui/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { CtaGroup } from '@/components/ui/LinkButton';
import { cn } from '@/utils/cn';
import { HeroBackdrop } from './HeroBackdrop';

interface PageHeroProps extends PageHeroConfig {
  breadcrumbs?: BreadcrumbItem[];
  aside?: ReactNode;
  children?: ReactNode;
}

export const PageHero = ({
  eyebrow,
  title,
  subtitle,
  ctas,
  breadcrumbs,
  aside,
  children,
}: PageHeroProps) => (
  <section
    data-surface="dark"
    className="relative isolate overflow-hidden bg-ink pt-[var(--header-h)] text-text-on-dark"
  >
    <HeroBackdrop />
    <Container
      className={cn(
        'relative py-12 lg:py-16',
        Boolean(aside) && 'grid grid-cols-1 items-center gap-12 lg:grid-cols-12'
      )}
    >
      <div className={cn(aside ? 'lg:col-span-6' : 'max-w-3xl')}>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <p className="eyebrow mb-4 text-focus-dark">{eyebrow}</p>
        <h1 className="text-h1 font-extrabold text-white">{title}</h1>
        <p className="mt-5 max-w-prose text-body-lg text-text-on-dark">{subtitle}</p>
        {ctas && ctas.length > 0 && <CtaGroup ctas={ctas} className="mt-8 flex flex-wrap gap-3" />}
        {children}
      </div>
      {aside && <div className="lg:col-span-6">{aside}</div>}
    </Container>
  </section>
);
