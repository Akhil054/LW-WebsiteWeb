import { create } from 'zustand';
import type { MegaMenuId } from '@/types/navigation';

interface NavigationState {
  openMegaMenu: MegaMenuId | null;
  mobileMenuPath: string | null;

  setMegaMenuOpen: (id: MegaMenuId, open: boolean) => void;
  closeMegaMenus: () => void;
  openMobileMenu: (pathname: string) => void;
  closeMobileMenu: () => void;
  reset: () => void;
}

const INITIAL_STATE = {
  openMegaMenu: null,
  mobileMenuPath: null,
} satisfies Pick<NavigationState, 'openMegaMenu' | 'mobileMenuPath'>;

export const useNavigationZustand = create<NavigationState>()((set) => ({
  ...INITIAL_STATE,

  setMegaMenuOpen: (id, open) =>
    set((state) => ({
      openMegaMenu: open ? id : state.openMegaMenu === id ? null : state.openMegaMenu,
    })),

  closeMegaMenus: () => set({ openMegaMenu: null }),

  openMobileMenu: (pathname) => set({ mobileMenuPath: pathname, openMegaMenu: null }),

  closeMobileMenu: () => set({ mobileMenuPath: null }),

  reset: () => set(INITIAL_STATE),
}));
