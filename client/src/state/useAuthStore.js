import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  token: typeof window !== 'undefined' ? localStorage.getItem('af_token') : null,
  user: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('af_user') || 'null') : null,
  setAuth: (token, user) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('af_token', token);
      localStorage.setItem('af_user', JSON.stringify(user));
    }
    set({ token, user })
  },
  clearAuth: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('af_token');
      localStorage.removeItem('af_user');
    }
    set({ token: null, user: null })
  }
}))
