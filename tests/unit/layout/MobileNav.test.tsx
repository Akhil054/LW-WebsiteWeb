import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MobileNav } from '@/components/layout/MobileNav';
import type { MegaMenuConfig, NavItem } from '@/types/navigation';
import { useNavigationZustand } from '@/zustand/useNavigationZustand';

vi.mock('next/navigation', () => ({ usePathname: () => '/services/custom-product-development' }));

beforeEach(() => useNavigationZustand.getState().reset());

const ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  {
    id: 'products-services',
    label: 'Product & Services',
    href: '/products',
    megaMenu: 'products-services',
  },
  { id: 'contact', label: 'Contact Us', href: '/contact-us' },
  { id: 'demo', label: 'Request a Demo', href: '/request-a-demo', isCta: true },
];

const MENUS: MegaMenuConfig[] = [
  {
    id: 'products-services',
    label: 'Product & Services',
    groups: [
      {
        title: 'Sales',
        links: [
          {
            label: 'Custom Product Development',
            description: 'x',
            href: '/services/custom-product-development',
            icon: 'target',
          },
          {
            label: 'Cloud & DevOps',
            description: 'y',
            href: '/services/cloud-devops',
            icon: 'cloud',
          },
        ],
      },
    ],
    footer: { label: 'View all services', href: '/services' },
  },
];

const renderNav = () =>
  render(<MobileNav items={ITEMS} megaMenus={MENUS} logo={<span>Logo</span>} />);

describe('MobileNav', () => {
  it('opens a modal dialog, focuses close and locks page scroll', async () => {
    const user = userEvent.setup();
    renderNav();
    const trigger = screen.getByRole('button', { name: 'Open menu' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'Site menu' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(within(dialog).getByRole('button', { name: 'Close menu' })).toHaveFocus();
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('closes on Escape, restores scroll and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    renderNav();
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveFocus();
  });

  it('closes with the close button', async () => {
    const user = userEvent.setup();
    renderNav();
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    await user.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('lists nav links, the CTA and grouped submenu links with demo badges', async () => {
    const user = userEvent.setup();
    renderNav();
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('link', { name: 'Contact Us' })).toHaveAttribute(
      'href',
      '/contact-us'
    );
    expect(within(dialog).getByRole('link', { name: /request a demo/i })).toBeInTheDocument();
    const current = within(dialog).getByRole('link', {
      name: 'Custom Product Development',
      hidden: true,
    });
    expect(current).toHaveAttribute('aria-current', 'page');
    expect(
      within(dialog).getByRole('link', { name: /cloud & devops/i, hidden: true })
    ).not.toHaveTextContent('Demo');
  });
});
