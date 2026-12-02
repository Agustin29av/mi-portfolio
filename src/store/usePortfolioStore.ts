// src/store/usePortfolioStore.ts
import { create } from 'zustand';
import type { SectionId } from '../types';

interface PortfolioState {
  activeSection: SectionId;
  isMenuOpen: boolean;
  setActiveSection: (section: SectionId) => void;
  toggleMenu: () => void;
  closeMenu: () => void;
}

export const usePortfolioStore = create<PortfolioState>()((set) => ({
  activeSection: 'inicio',
  isMenuOpen: false,
  setActiveSection: (section) => set({ activeSection: section }),
  toggleMenu: () => set((s) => ({ isMenuOpen: !s.isMenuOpen })),
  closeMenu: () => set({ isMenuOpen: false }),
}));
