import api from './client';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

// ── Mock data for development (VITE_USE_MOCK=true) ────────
const MOCK_USER = {
  token: 'mock-jwt-token-12345',
  email: 'student@aurawell.com',
  fullName: 'Alex Johnson',
  role: 'USER',
  success: true,
  message: 'Authentication successful',
};

export const authApi = {
  register: async (email, password, fullName) => {
    if (USE_MOCK) {
      return { ...MOCK_USER, email, fullName };
    }
    const res = await api.post('/api/auth/register', { email, password, fullName });
    return res.data; // { token, email, fullName, role, success, message }
  },

  login: async (email, password) => {
    if (USE_MOCK) {
      if (password.length < 3) {
        return { success: false, message: 'Invalid email or password.' };
      }
      return { ...MOCK_USER, email };
    }
    const res = await api.post('/api/auth/login', { email, password });
    return res.data;
  },

  logout: async () => {
    if (USE_MOCK) return { success: true, message: 'Logged out successfully' };
    const res = await api.post('/api/auth/logout');
    return res.data;
  },

  me: async () => {
    if (USE_MOCK) return MOCK_USER;
    const res = await api.get('/api/auth/me');
    return res.data;
  },
};
