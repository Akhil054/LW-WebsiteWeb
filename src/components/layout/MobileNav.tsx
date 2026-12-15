'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { MegaMenuConfig, NavItem } from '@/types/navigation';
import { UI_LABELS } from '@/constants/uiConstants';
import { Accordion } from '@/components/ui/Accordion';
import { Icon } from '@/components/ui/Icon';
import { LinkButton } from '@/components/ui/LinkButton';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import { useNavigationZustand } from '@/zustand/useNavigationZustand';
import { MOBILE_NAV_LINK_CLASS, isActivePath } from './navStyles';

const DESKTOP_QUERY = '(min-width: 80rem)';

interface MobileNavProps {
  items: NavItem[];
  megaMenus: MegaMenuConfig[];
  logo: ReactNode;
}

export const MobileNav = ({ items, megaMenus, logo }: MobileNavProps) => {
  const dialogId = useId();
  const pathname = usePathname();
  const isOpen = useNavigationZustand((state) => state.mobileMenuPath === pathname);
  const openMenu = useNavigationZustand((state) => state.openMobileMenu);
  const close = useNavigationZustand((state) => state.closeMobileMenu);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useScrollLock(isOpen);
  useFocusTrap(panelRef, {
    active: isOpen,
    onEscape: close,
    initialFocusRef: closeRef,
    returnFocusRef: triggerRef,
  });

  useEffect(() => {
    if (!isOpen) return;
    const query = window.matchMedia(DESKTOP_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, [isOpen, close]);

  const cta = items.find((item) => item.isCta);
  const links = items.filter((item) => !item.isCta);

  const renderLink = (href: string, label: ReactNode, className = MOBILE_NAV_LINK_CLASS) => (
    <Link
      href={href}
      onClick={close}
      aria-current={pathname === href ? 'page' : undefined}
      data-active={isActivePath(pathname, href) || undefined}
      className={className}
    >
      {label}
    </Link>
  );

  const drawer = (
    <div className="fixed inset-0 z-[60] xl:hidden">
      <div
        aria-hidden="true"
        onClick={close}
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity duration-300 starting:opacity-0"
      />
      <div
        ref={panelRef}
        id={dialogId}
        role="dialog"
        aria-modal="true"
        aria-label={UI_LABELS.MOBILE_MENU}
        className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white text-text shadow-md transition-transform duration-300 ease-out starting:translate-x-full"
      >
        <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-border px-5">
          {logo}
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label={UI_LABELS.CLOSE_MENU}
            className="inline-flex size-11 items-center justify-center rounded-input text-text hover:bg-surface-subtle"
          >
            <Icon name="x" size={24} />
          </button>
        </div>
        <nav aria-label={UI_LABELS.MAIN_NAV} className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="grid gap-1">
            {links.map((item) => {
              const menu = item.megaMenu && megaMenus.find((entry) => entry.id === item.megaMenu);
              if (!menu) return <li key={item.id}>{renderLink(item.href, item.label)}</li>;
              return (
                <li key={item.id} className="px-3">
                  <Accordion
                    items={[
                      {
                        id: menu.id,
                        title: menu.label,
                        content: (
                          <ul className="grid gap-1">
                            {menu.groups.flatMap((group) =>
                              group.links.map((link) => (
                                <li key={link.href}>
                                  {renderLink(
                                    link.href,
                                    link.label,
                                    `${MOBILE_NAV_LINK_CLASS} font-medium`
                                  )}
                                </li>
                              ))
                            )}
                            <li>
                              {renderLink(
                                menu.footer.href,
                                menu.footer.label,
                                `${MOBILE_NAV_LINK_CLASS} text-primary`
                              )}
                            </li>
                            {menu.secondaryFooter && (
                              <li>
                                {renderLink(
                                  menu.secondaryFooter.href,
                                  menu.secondaryFooter.label,
                                  `${MOBILE_NAV_LINK_CLASS} text-primary`
                                )}
                              </li>
                            )}
                          </ul>
                        ),
                      },
                    ]}
                  />
                </li>
              );
            })}
          </ul>
        </nav>
        {cta && (
          <div className="shrink-0 border-t border-border p-5">
            <LinkButton href={cta.href} variant="primary" size="lg" icon="arrowRight" fullWidth>
              {cta.label}
            </LinkButton>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => openMenu(pathname)}
        aria-expanded={isOpen}
        aria-controls={dialogId}
        aria-label={UI_LABELS.OPEN_MENU}
        className="inline-flex size-11 items-center justify-center rounded-input text-text-on-dark hover:bg-white/10 group-data-[scrolled=true]/header:text-text group-data-[scrolled=true]/header:hover:bg-surface-subtle xl:hidden"
      >
        <Icon name="menu" size={24} />
      </button>
      {isOpen && createPortal(drawer, document.body)}
    </>
  );
};
