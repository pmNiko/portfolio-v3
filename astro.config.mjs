import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://pmniko.github.io',
  base: '/portfolio-v3',
  integrations: [svelte()],
  vite: {
    plugins: [tailwindcss()],
  },
});
