import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// WP9, WP10, WP11: the Research, Speaking and About pages have translated paths, so the i18n option cannot pair them;
// list each group of four as alternates.
const GROUPS = [
  { 'en-GB': '/research/', 'es-ES': '/es/investigacion/', 'de-DE': '/de/forschung/', 'fr-FR': '/fr/recherche/' },
  { 'en-GB': '/speaking/', 'es-ES': '/es/conferencias/', 'de-DE': '/de/vortraege/', 'fr-FR': '/fr/conferences/' },
  { 'en-GB': '/about/', 'es-ES': '/es/sobre-mi/', 'de-DE': '/de/ueber-mich/', 'fr-FR': '/fr/a-propos/' },
];
function researchAlternates(item) {
  const path = new URL(item.url).pathname;
  const group = GROUPS.find((g) => Object.values(g).includes(path));
  if (group) item.links = Object.entries(group).map(([lang, p]) => ({ lang, url: `https://mulfinger.com${p}` }));
  return item;
}

export default defineConfig({
  site: 'https://mulfinger.com',
  output: 'static',
  // WP13: the stylesheet (about 10 kB compressed) is inlined into each page, so the first paint does not wait for
  // a separate render-blocking request on mobile networks.
  build: { inlineStylesheets: 'always' },
  trailingSlash: 'ignore',
  // No lastmod: a build-time date on every URL is not a real modification date (WP1B). Add per-URL dates only
  // when a reliable substantive change date exists.
  // i18n pairs the homepage with /es, /de and /fr in the sitemap (xhtml:link alternates).
  integrations: [sitemap({ filter: (page) => !/\/(thanks|legal|privacy|404|410)\/?$/.test(page), serialize: researchAlternates, i18n: { defaultLocale: 'en', locales: { en: 'en-GB', es: 'es-ES', de: 'de-DE', fr: 'fr-FR' } } })],
  vite: { plugins: [tailwindcss()] },
});
