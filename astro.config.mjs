import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://smart-building.net',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !['/404', '/impressum/', '/datenschutz/', '/privatesia/'].some((x) => p.includes(x)) })],
  build: { inlineStylesheets: 'auto' },
});
