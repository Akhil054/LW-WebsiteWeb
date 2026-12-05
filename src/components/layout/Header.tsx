import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/LinkButton';
import { DesktopNav } from './DesktopNav';
import { HeaderShell } from './HeaderShell';
import { Logo } from './Logo';
import { MobileNav } from './MobileNav';
import { COMPANY } from '@/data/common/company';
import { MAIN_NAV, MEGA_MENUS } from '@/data/common/navigation';

export const Header = () => {
  const cta = MAIN_NAV.find((item) => item.isCta);
  const navItems = MAIN_NAV.filter((item) => !item.isCta);

  return (
    <HeaderShell>
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-4">
        <Logo brandName={COMPANY.brandName} tone="auto" />
        <DesktopNav items={navItems} megaMenus={MEGA_MENUS} />
        <div className="flex items-center gap-2">
          {cta && (
            <div className="hidden sm:block">
              <LinkButton href={cta.href} variant="primary" size="sm">
                {cta.label}
              </LinkButton>
            </div>
          )}
          <MobileNav
            items={MAIN_NAV}
            megaMenus={MEGA_MENUS}
            logo={<Logo brandName={COMPANY.brandName} tone="light" />}
          />
        </div>
      </Container>
    </HeaderShell>
  );
};
