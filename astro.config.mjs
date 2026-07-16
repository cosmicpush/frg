// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Canonical site origin. Keep in sync with public/robots.txt and the SEO component.
export const SITE = 'https://freerandomgenerators.com';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    // Emit modern formats; Astro's sharp service handles srcset generation.
    responsiveStyles: true,
  },
});
