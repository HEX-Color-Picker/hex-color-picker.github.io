// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://hex-color-picker.github.io',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en', es: 'es', pt: 'pt', fr: 'fr', de: 'de', it: 'it', pl: 'pl', tr: 'tr',
          ru: 'ru', uk: 'uk', id: 'id', hi: 'hi', ar: 'ar', zh: 'zh-Hans', ja: 'ja', ko: 'ko',
        },
      },
    }),
  ],
});