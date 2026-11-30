import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://terafisica.example', // [DATO PENDIENTE] dominio
  vite: { plugins: [tailwindcss()] },
});
