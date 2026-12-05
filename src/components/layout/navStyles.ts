export const isActivePath = (pathname: string, href: string): boolean =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

export const DESKTOP_NAV_LINK_CLASS = [
  'relative inline-flex min-h-11 items-center gap-1 rounded-input px-1.5 text-small min-[90rem]:px-2.5 font-medium whitespace-nowrap transition-colors',
  'text-text-on-dark/85 hover:text-white',
  'group-data-[scrolled=true]/header:text-text-secondary group-data-[scrolled=true]/header:hover:text-text',
  'nav-active:font-semibold nav-active:text-white group-data-[scrolled=true]/header:nav-active:text-text',
  'after:absolute after:inset-x-1.5 after:bottom-1.5 min-[90rem]:after:inset-x-2.5 after:h-0.5 after:rounded-full after:bg-current after:opacity-0 nav-active:after:opacity-100',
].join(' ');

export const MOBILE_NAV_LINK_CLASS =
  'flex min-h-12 items-center justify-between rounded-input px-3 font-semibold text-text hover:bg-surface-subtle nav-active:bg-surface-tint nav-active:text-primary-hover';
