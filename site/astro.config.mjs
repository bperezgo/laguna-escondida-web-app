// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://lagunaescondida.com.co',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  redirects: {
    // The QR printed on the restaurant menu points here. Change the destination
    // (WhatsApp, a review link, Instagram) without reprinting the menu.
    '/mesa':
      'https://wa.me/573105347097?text=Hola%2C%20les%20escribo%20desde%20la%20carta%20de%20Laguna%20Escondida.',
  },
  integrations: [sitemap()],
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
