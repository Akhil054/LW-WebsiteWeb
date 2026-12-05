'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { MegaMenuConfig, NavItem } from '@/types/navigation';
import { UI_LABELS } from '@/constants/uiConstants';
import { useNavigationZustand } from '@/zustand/useNavigationZustand';
import { MegaMenu } from './MegaMenu';
import { DESKTOP_NAV_LINK_CLASS, isActivePath } from './navStyles';

interface DesktopNavProps {
  items: NavItem[];
  megaMenus: MegaMenuConfig[];
}

export const DesktopNav = ({ items, megaMenus }: DesktopNavProps) => {
  const pathname = usePathname();
  const openMenu = useNavigationZustand((state) => state.openMegaMenu);
  const handleOpenChange = useNavigationZustand((state) => state.setMegaMenuOpen);

  return (
    <nav aria-label={UI_LABELS.MAIN_NAV} className="hidden xl:block">
      <ul className="flex items-center">
        {items.map((item) => {
          const isActive = isActivePath(pathname, item.href);
          const menu = item.megaMenu && megaMenus.find((entry) => entry.id === item.megaMenu);
          return (
            <li key={item.id}>
              {menu ? (
                <MegaMenu
                  menu={menu}
                  isOpen={openMenu === menu.id}
                  isActive={isActive}
                  onOpenChange={handleOpenChange}
                />
              ) : (
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  data-active={isActive || undefined}
                  className={DESKTOP_NAV_LINK_CLASS}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
