import { create } from 'zustand';
import { persist } from 'zustand/middleware';





export const useAppStore = create()(
  persist(
    (set) => ({
      user,
      theme: 'light',

      setUser: (user) => set({ user }),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),

      logout: () => set({ user: null }),
    }),
    {
      name: 'snackstock-app',
    }
  )
);

