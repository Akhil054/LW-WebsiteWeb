import { PRODUCTS } from '@/data/records/products';
import { SERVICES } from '@/data/records/services';
import type { FooterColumn, MegaMenuConfig, NavItem } from '@/types/navigation';
import { ROUTES, ROUTE_BUILDERS } from '@/constants/routeConstants';

export const MAIN_NAV: NavItem[] = [
  { id: 'home', label: 'Home', href: ROUTES.HOME },
  { id: 'about', label: 'About Us', href: ROUTES.ABOUT },
  { id: 'products', label: 'Products', href: ROUTES.PRODUCTS, megaMenu: 'products' },
  { id: 'services', label: 'Services', href: ROUTES.SERVICES, megaMenu: 'services' },
  { id: 'industries', label: 'Industries', href: ROUTES.INDUSTRIES },
  { id: 'technology', label: 'Technology & Ecosystem', href: ROUTES.TECHNOLOGY_ECOSYSTEM },
  { id: 'customers', label: 'Our Customers', href: ROUTES.CUSTOMERS },
  { id: 'careers', label: 'Careers', href: ROUTES.CAREERS },
  { id: 'contact', label: 'Contact Us', href: ROUTES.CONTACT },
  { id: 'request-demo', label: 'Request a Demo', href: ROUTES.REQUEST_DEMO, isCta: true },
];

export const MEGA_MENUS: MegaMenuConfig[] = [
  {
    id: 'products',
    label: 'Products',
    groups: [
      {
        title: 'Products',
        links: PRODUCTS.map((product) => ({
          label: product.name,
          description: product.tagline,
          href: ROUTE_BUILDERS.product(product.urlId),
          icon: product.icon,
        })),
      },
    ],
    footer: { label: 'View all products', href: ROUTES.PRODUCTS },
  },
  {
    id: 'services',
    label: 'Services',
    groups: [
      {
        title: 'Services',
        links: SERVICES.map((service) => ({
          label: service.name,
          description: service.tagline,
          href: ROUTE_BUILDERS.service(service.urlId),
          icon: service.icon,
        })),
      },
    ],
    footer: { label: 'View all services', href: ROUTES.SERVICES },
  },
];

const navLinks = (ids: string[]) =>
  MAIN_NAV.filter((item) => ids.includes(item.id)).map(({ label, href }) => ({ label, href }));

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: 'quick-links',
    title: 'Quick Links',
    links: navLinks([
      'about',
      'industries',
      'technology',
      'customers',
      'careers',
      'contact',
      'request-demo',
    ]),
  },
  {
    id: 'products',
    title: 'Products',
    links: PRODUCTS.map((product) => ({
      label: product.name,
      href: ROUTE_BUILDERS.product(product.urlId),
    })),
  },
  {
    id: 'services',
    title: 'Services',
    links: SERVICES.map((service) => ({
      label: service.name,
      href: ROUTE_BUILDERS.service(service.urlId),
    })),
  },
];

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: ROUTES.PRIVACY_POLICY },
  { label: 'Terms and Conditions', href: ROUTES.TERMS_AND_CONDITIONS },
] as const;

export const getMegaMenu = (id: MegaMenuConfig['id']): MegaMenuConfig | undefined =>
  MEGA_MENUS.find((menu) => menu.id === id);
