import { writable, derived } from 'svelte/store';
import { translations } from '../i18n/index';

export type Lang = 'es' | 'en';

const STORAGE_KEY = 'portfolio-lang';

function createLanguageStore() {
  const { subscribe, set } = writable<Lang>('es');

  return {
    subscribe,

    init() {
      if (typeof window === 'undefined') return;
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved === 'es' || saved === 'en') {
        set(saved);
      }
    },

    set(lang: Lang) {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, lang);
      }
      set(lang);
    },

    toggle() {
      let current: Lang = 'es';
      const unsub = subscribe((v) => (current = v));
      unsub();
      const next: Lang = current === 'es' ? 'en' : 'es';
      this.set(next);
    },
  };
}

export const language = createLanguageStore();

export const t = derived(language, ($lang) => translations[$lang]);
