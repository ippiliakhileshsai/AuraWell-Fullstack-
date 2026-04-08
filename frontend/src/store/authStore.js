import { create } from 'zustand';
import { authApi } from '../api/authApi';

const useAuthStore = create((set, get) => ({
  // ── Initial state — hydrate from localStorage on page load ──
  user: (() => {
    try { return JSON.parse(localStorage.getItem('aurawell_user')) || null; }
    catch { return null; }
  })(),
  token: localStorage.getItem('aurawell_token') || null,
  isLoading: false,
  error: null,

  // ── Register ────────────────────────────────────────────────
  register: async (email, password, fullName) => {
    set({ isLoading: true, error: null });
    try {
      const data = await authApi.register(email, password, fullName);
      if (data.success) {
        const userData = { email: data.email, fullName: data.fullName, role: data.role };
        localStorage.setItem('aurawell_token', data.token);
        localStorage.setItem('aurawell_user', JSON.stringify(userData));
        set({ user: userData, token: data.token, isLoading: false });
        return { success: true };
      }
      set({ isLoading: false, error: data.message });
      return { success: false, message: data.message };
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.';
      set({ isLoading: false, error: msg });
      return { success: false, message: msg };
    }
  },

  // ── Login ────────────────────────────────────────────────────
  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const data = await authApi.login(email, password);
      if (data.success) {
        const userData = { email: data.email, fullName: data.fullName, role: data.role };
        localStorage.setItem('aurawell_token', data.token);
        localStorage.setItem('aurawell_user', JSON.stringify(userData));
        set({ user: userData, token: data.token, isLoading: false });
        return { success: true };
      }
      set({ isLoading: false, error: data.message });
      return { success: false, message: data.message };
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      set({ isLoading: false, error: msg });
      return { success: false, message: msg };
    }
  },

  // ── Logout ───────────────────────────────────────────────────
  logout: async () => {
    try { await authApi.logout(); } catch { /* best effort */ }
    localStorage.removeItem('aurawell_token');
    localStorage.removeItem('aurawell_user');
    set({ user: null, token: null, error: null });
  },

  // ── Clear error message ──────────────────────────────────────
  clearError: () => set({ error: null }),

  // ── Helpers ─────────────────────────────────────────────────
  isAuthenticated: () => !!get().token,
  isAdmin: () => get().user?.role === 'ADMIN',
}));

export { useAuthStore };
export default useAuthStore;
