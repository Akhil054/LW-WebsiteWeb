import { PRODUCTS } from '@/data/records/products';
import { SERVICES } from '@/data/records/services';
import type { FooterColumn, MegaMenuConfig, NavItem } from '@/types/navigation';
import { ROUTES, ROUTE_BUILDERS } from '@/constants/routeConstants';

export const MAIN_NAV: NavItem[] = [
  { id: 'home', label: 'Home', href: ROUTES.HOME },
  { id: 'about', label: 'About Us', href: ROUTES.ABOUT },
  {
    id: 'products-services',
    label: 'Product & Services',
    href: ROUTES.PRODUCTS,
    megaMenu: 'products-services',
  },
  { id: 'customers', label: 'Customers', href: ROUTES.CUSTOMERS },
  { id: 'careers', label: 'Careers', href: ROUTES.CAREERS },
  { id: 'contact', label: 'Contact Us', href: ROUTES.CONTACT },
  { id: 'request-demo', label: 'Request a Demo', href: ROUTES.REQUEST_DEMO, isCta: true },
];

const MEGA_MENU_SERVICE_IDS = new Set([
  'custom-product-development',
  'web-application-development',
  'mobile-application-development',
  'cloud-devops',
  'ai-business-automation',
]);

export const MEGA_MENUS: MegaMenuConfig[] = [
  {
    id: 'products-services',
    label: 'Product & Services',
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
      {
        title: 'Services',
        links: SERVICES.filter((service) => MEGA_MENU_SERVICE_IDS.has(service.urlId)).map(
          (service) => ({
            label: service.name,
            description: service.tagline,
            href: ROUTE_BUILDERS.service(service.urlId),
            icon: service.icon,
          })
        ),
      },
    ],
    footer: { label: 'View all products', href: ROUTES.PRODUCTS },
    secondaryFooter: { label: 'View all services', href: ROUTES.SERVICES },
  },
];

const navLinks = (ids: string[]) =>
  MAIN_NAV.filter((item) => ids.includes(item.id)).map(({ label, href }) => ({ label, href }));

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: 'quick-links',
    title: 'Quick Links',
    links: navLinks(['about', 'customers', 'careers', 'contact', 'request-demo']),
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
