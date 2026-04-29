import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  email: string;
  name?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => void;
  register: (email: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email) => {
        set({ user: { email }, isAuthenticated: true });
      },
      register: (email) => {
        set({ user: { email }, isAuthenticated: true });
        // In a real app, you'd store the user in a database
        // For this demo, we'll just treat registration as an immediate login
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'coinbazzar-auth',
    }
  )
);
