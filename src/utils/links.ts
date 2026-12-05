export const isExternalHref = (href: string): boolean => /^https?:\/\//i.test(href);

export const isProtocolHref = (href: string): boolean => /^(mailto|tel):/i.test(href);

export const EXTERNAL_LINK_PROPS = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;
