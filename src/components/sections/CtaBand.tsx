import type { CtaBandConfig } from '@/types/page';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';

interface CtaBandProps extends CtaBandConfig {
  id?: string;
}

export const CtaBand = ({ id = 'cta', title, subtitle, ctas }: CtaBandProps) => {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="bg-surface py-16 lg:py-24">
      <Container>
        <div
          data-surface="dark"
          className="relative isolate overflow-hidden rounded-panel bg-brand-gradient px-6 py-12 text-center text-white shadow-md sm:px-12 lg:py-16 [&_:focus-visible]:outline-white"
        >
          <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-60" />
          <h2 id={headingId} className="mx-auto max-w-3xl text-h2 font-extrabold text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-body-lg text-white/90">{subtitle}</p>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {ctas.map((cta, index) => (
              <LinkButton
                key={cta.href + cta.label}
                href={cta.href}
                variant={index === 0 ? 'secondary' : 'ghost'}
                icon={cta.icon}
                size="lg"
              >
                {cta.label}
              </LinkButton>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
