import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// WP9: the Research pages have translated paths, so the i18n option cannot pair them; list the four as alternates.
const RESEARCH = { 'en-GB': '/research/', 'es-ES': '/es/investigacion/', 'de-DE': '/de/forschung/', 'fr-FR': '/fr/recherche/' };
function researchAlternates(item) {
  const path = new URL(item.url).pathname;
  if (Object.values(RESEARCH).includes(path)) {
    item.links = Object.entries(RESEARCH).map(([lang, p]) => ({ lang, url: `https://mulfinger.com${p}` }));
  }
  return item;
}

export default defineConfig({
  site: 'https://mulfinger.com',
  output: 'static',
  trailingSlash: 'ignore',
  // No lastmod: a build-time date on every URL is not a real modification date (WP1B). Add per-URL dates only
  // when a reliable substantive change date exists.
  // i18n pairs the homepage with /es, /de and /fr in the sitemap (xhtml:link alternates).
  integrations: [sitemap({ filter: (page) => !/\/(thanks|legal|privacy|404|410)\/?$/.test(page), serialize: researchAlternates, i18n: { defaultLocale: 'en', locales: { en: 'en-GB', es: 'es-ES', de: 'de-DE', fr: 'fr-FR' } } })],
  vite: { plugins: [tailwindcss()] },
});
