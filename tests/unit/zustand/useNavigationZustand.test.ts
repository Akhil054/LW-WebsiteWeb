import { useNavigationZustand } from '@/zustand/useNavigationZustand';

const store = () => useNavigationZustand.getState();

beforeEach(() => store().reset());

describe('useNavigationZustand', () => {
  it('opens and closes the mega-menu', () => {
    store().setMegaMenuOpen('products-services', true);
    expect(store().openMegaMenu).toBe('products-services');
    store().setMegaMenuOpen('products-services', false);
    expect(store().openMegaMenu).toBeNull();
  });

  it('records the page the mobile menu was opened on and closes any mega-menu', () => {
    store().setMegaMenuOpen('products-services', true);
    store().openMobileMenu('/about');
    expect(store().mobileMenuPath).toBe('/about');
    expect(store().openMegaMenu).toBeNull();
    store().closeMobileMenu();
    expect(store().mobileMenuPath).toBeNull();
  });

  it('resets to the initial state', () => {
    store().setMegaMenuOpen('products-services', true);
    store().openMobileMenu('/');
    store().reset();
    expect(store()).toMatchObject({ openMegaMenu: null, mobileMenuPath: null });
  });
});
