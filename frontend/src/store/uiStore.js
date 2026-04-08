import { create } from 'zustand';

export const useUIStore = create((set) => ({
  isLoading: false,
  activeModal: null,
  toast: null,
  navScrolled: false,
  menuOpen: false,

  setLoading: (isLoading) => set({ isLoading }),
  setModal: (activeModal) => set({ activeModal }),
  closeModal: () => set({ activeModal: null }),
  setNavScrolled: (navScrolled) => set({ navScrolled }),
  toggleMenu: () => set((state) => ({ menuOpen: !state.menuOpen })),
  closeMenu: () => set({ menuOpen: false }),

  showToast: (message, type = 'info') => {
    set({ toast: { message, type, id: Date.now() } });
    setTimeout(() => set({ toast: null }), 3500);
  },

  hideToast: () => set({ toast: null }),
}));
