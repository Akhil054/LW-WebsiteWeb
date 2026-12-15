'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, type FocusEvent, type PointerEvent } from 'react';
import type { MegaMenuConfig, MegaMenuId } from '@/types/navigation';
import { Icon, IconChip } from '@/components/ui/Icon';
import { cn } from '@/utils/cn';
import { DESKTOP_NAV_LINK_CLASS } from './navStyles';

interface MegaMenuProps {
  menu: MegaMenuConfig;
  isOpen: boolean;
  isActive: boolean;
  onOpenChange: (id: MegaMenuId, open: boolean) => void;
}

export const MegaMenu = ({ menu, isOpen, isActive, onOpenChange }: MegaMenuProps) => {
  const { id } = menu;
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const isWide = menu.groups.length > 1;

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: globalThis.PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) onOpenChange(id, false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      onOpenChange(id, false);
      triggerRef.current?.focus();
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [id, isOpen, onOpenChange]);

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) onOpenChange(id, false);
  };

  const handlePointer = (open: boolean) => (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') onOpenChange(id, open);
  };

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onBlur={handleBlur}
      onPointerEnter={handlePointer(true)}
      onPointerLeave={handlePointer(false)}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        data-active={isActive || undefined}
        onClick={() => onOpenChange(id, !isOpen)}
        className={DESKTOP_NAV_LINK_CLASS}
      >
        {menu.label}
        <Icon
          name="chevronDown"
          size={16}
          className={cn('transition-transform duration-200', isOpen && 'rotate-180')}
        />
      </button>
      <div
        id={panelId}
        hidden={!isOpen}
        className={cn(
          'absolute top-full left-1/2 z-50 -translate-x-1/2 pt-2.5',
          isWide ? 'w-[min(46rem,calc(100vw-3rem))]' : 'w-[min(34rem,calc(100vw-3rem))]'
        )}
      >
        <div className="overflow-hidden rounded-panel border border-border bg-white text-text shadow-md">
          <div className={cn('grid gap-6 p-5', isWide && 'grid-cols-2')}>
            {menu.groups.map((group) => (
              <div key={group.title} className="min-w-0 overflow-hidden">
                <p className="eyebrow mb-2.5 text-text-muted">{group.title}</p>
                <ul className={cn('grid gap-0.5', !isWide && 'sm:grid-cols-2')}>
                  {group.links.map((link) => (
                    <li key={link.href} className="min-w-0">
                      <Link
                        href={link.href}
                        onClick={() => onOpenChange(id, false)}
                        className="flex min-w-0 items-center gap-2.5 rounded-input px-2.5 py-2 transition-colors hover:bg-surface-subtle"
                      >
                        <IconChip name={link.icon} className="size-8 shrink-0 [&_svg]:size-4" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-small font-semibold">
                            {link.label}
                          </span>
                          <span className="block truncate text-xs text-text-secondary">
                            {link.description}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-surface-subtle px-5 py-2.5">
            <Link
              href={menu.footer.href}
              onClick={() => onOpenChange(id, false)}
              className="inline-flex min-h-9 items-center gap-2 text-small font-semibold text-primary hover:underline"
            >
              {menu.footer.label}
              <Icon name="arrowRight" size={16} />
            </Link>
            {menu.secondaryFooter && (
              <Link
                href={menu.secondaryFooter.href}
                onClick={() => onOpenChange(id, false)}
                className="inline-flex min-h-9 items-center gap-2 text-small font-semibold text-primary hover:underline"
              >
                {menu.secondaryFooter.label}
                <Icon name="arrowRight" size={16} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
