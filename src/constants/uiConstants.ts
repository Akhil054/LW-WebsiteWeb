export const UI_LABELS = {
  SKIP_TO_CONTENT: 'Skip to main content',
  MAIN_NAV: 'Main',
  FOOTER_NAV: 'Footer',
  OPEN_MENU: 'Open menu',
  CLOSE_MENU: 'Close menu',
  MOBILE_MENU: 'Site menu',
  HOME_LINK: (brand: string) => `${brand} home`,
  BREADCRUMB: 'Breadcrumb',
  HOME_CRUMB: 'Home',
  EXTERNAL_LINK_SR: '(opens in a new tab)',
  REQUIRED_SR: '(required)',
  SOCIAL: 'Social media',
  LOADING: 'Loading',
} as const;

export const UI_TIMINGS = {
  SCROLL_THRESHOLD_PX: 8,
  REVEAL_ROOT_MARGIN: '0px 0px -8% 0px',
} as const;
