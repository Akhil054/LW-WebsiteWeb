import { useNavigationZustand } from '@/zustand/useNavigationZustand';

const store = () => useNavigationZustand.getState();

beforeEach(() => store().reset());

describe('useNavigationZustand', () => {
  it('keeps at most one mega-menu open', () => {
    store().setMegaMenuOpen('products', true);
    store().setMegaMenuOpen('services', true);
    expect(store().openMegaMenu).toBe('services');
  });

  it('ignores a close request for a menu that is not the open one', () => {
    store().setMegaMenuOpen('services', true);
    store().setMegaMenuOpen('products', false);
    expect(store().openMegaMenu).toBe('services');
    store().setMegaMenuOpen('services', false);
    expect(store().openMegaMenu).toBeNull();
  });

  it('records the page the mobile menu was opened on and closes any mega-menu', () => {
    store().setMegaMenuOpen('products', true);
    store().openMobileMenu('/about');
    expect(store().mobileMenuPath).toBe('/about');
    expect(store().openMegaMenu).toBeNull();
    store().closeMobileMenu();
    expect(store().mobileMenuPath).toBeNull();
  });

  it('resets to the initial state', () => {
    store().setMegaMenuOpen('products', true);
    store().openMobileMenu('/');
    store().reset();
    expect(store()).toMatchObject({ openMegaMenu: null, mobileMenuPath: null });
  });
});
