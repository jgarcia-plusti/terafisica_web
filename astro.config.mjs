import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jgarcia-plusti.github.io',
  base: '/terafisica_web', // quitar si se usa dominio propio
  vite: { plugins: [tailwindcss()] },
});
