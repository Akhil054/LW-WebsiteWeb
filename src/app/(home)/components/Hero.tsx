import type { CtaLink } from '@/types/page';
import { Container } from '@/components/ui/Container';
import { CtaGroup } from '@/components/ui/LinkButton';
import { HeroBackdrop } from '@/components/sections/HeroBackdrop';
import { HeroOrbit, type OrbitLogo } from './HeroOrbit';

interface HeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctas: readonly CtaLink[];
  orbit: { inner: readonly OrbitLogo[]; outer: readonly OrbitLogo[] };
  illustrationLabel: string;
  orbitLabel: string;
}

export const Hero = ({
  eyebrow,
  title,
  subtitle,
  ctas,
  orbit,
  illustrationLabel,
  orbitLabel,
}: HeroProps) => (
  <section
    data-surface="dark"
    className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink pt-[var(--header-h)] text-text-on-dark"
  >
    <HeroBackdrop />
    <Container className="relative my-auto grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
      <div className="lg:col-span-7">
        <p className="eyebrow mb-4 text-focus-dark">{eyebrow}</p>
        <h1 className="text-h1 font-extrabold text-white">{title}</h1>
        <p className="mt-5 max-w-prose text-body-lg text-text-on-dark md:text-lg">{subtitle}</p>
        <CtaGroup
          ctas={ctas}
          className="mt-8 grid grid-cols-1 gap-3 sm:max-w-[30rem] sm:grid-cols-2"
        />
      </div>
      <div className="lg:col-span-5">
        <HeroOrbit
          inner={orbit.inner}
          outer={orbit.outer}
          illustrationLabel={illustrationLabel}
          orbitLabel={orbitLabel}
        />
      </div>
    </Container>
  </section>
);
