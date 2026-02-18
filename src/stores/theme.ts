import { writable } from 'svelte/store';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'portfolio-theme';

function createThemeStore() {
  const { subscribe, set } = writable<Theme>('light');

  return {
    subscribe,

    init() {
      if (typeof window === 'undefined') return;

      const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;
      if (saved === 'dark' || saved === 'light') {
        this.apply(saved);
      } else {
        // System preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.apply(prefersDark ? 'dark' : 'light');
      }
    },

    apply(theme: Theme) {
      if (typeof window === 'undefined') return;
      const root = document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      localStorage.setItem(STORAGE_KEY, theme);
      set(theme);
    },

    toggle() {
      let current: Theme = 'light';
      const unsub = subscribe((v) => (current = v));
      unsub();
      this.apply(current === 'dark' ? 'light' : 'dark');
    },
  };
}

export const theme = createThemeStore();
