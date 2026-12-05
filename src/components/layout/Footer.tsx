import Link from 'next/link';
import { SITE } from '@/config/site';
import { UI_LABELS } from '@/constants/uiConstants';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Logo } from './Logo';
import { SocialLinks } from './SocialLinks';
import { COMPANY } from '@/data/common/company';
import { FOOTER_COLUMNS, LEGAL_LINKS } from '@/data/common/navigation';
import { CONTACT_US_PAGE } from '@/data/pages/contact-us';

const FOOTER_LINK_CLASS =
  'inline-flex min-h-8 items-center text-small text-text-on-dark-muted transition-colors hover:text-text-on-dark';

const FOOTER_HEADING_CLASS = 'mb-3 text-small font-semibold text-white';

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer data-surface="dark" className="bg-ink text-text-on-dark">
      <Container className="py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo brandName={COMPANY.brandName} tone="dark" />
            <p className="mt-4 max-w-sm text-small text-text-on-dark-muted">{COMPANY.tagline}</p>
            <a
              href={`mailto:${COMPANY.email}`}
              className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-text-on-dark hover:underline"
            >
              <Icon name="mail" />
              {COMPANY.email}
            </a>
            <p className="mt-2 flex items-center gap-2 text-small text-text-on-dark-muted">
              <Icon name="clock" size={16} />
              <span>
                <span className="sr-only">{CONTACT_US_PAGE.company.hoursLabel}: </span>
                {COMPANY.workingHours.text}
              </span>
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {COMPANY.offices.map((office) => (
                <address key={office.id} className="text-small not-italic">
                  <h2 className="font-semibold text-text-on-dark">
                    {office.city}, {office.country}
                  </h2>
                  <p className="mt-1 text-text-on-dark-muted">
                    {office.addressLines.slice(0, -1).join(', ')}
                  </p>
                  <a href={office.phoneHref} className={FOOTER_LINK_CLASS}>
                    {office.phoneDisplay}
                  </a>
                </address>
              ))}
            </div>
            <SocialLinks links={COMPANY.social} tone="dark" className="mt-5" />
          </div>

          <nav
            aria-label={UI_LABELS.FOOTER_NAV}
            className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8"
          >
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.id}>
                <h2 className={FOOTER_HEADING_CLASS}>{column.title}</h2>
                <ul className="grid gap-1">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={FOOTER_LINK_CLASS}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-small text-text-on-dark-muted">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={FOOTER_LINK_CLASS}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p>{SITE.copyright(year)}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
};
