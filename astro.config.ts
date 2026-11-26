import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { hreflangAlternates, locales, localizedPath } from './src/i18n';
import { kunaevApartmentSlug } from './src/content/kunaev-apartment';

// Hardcoded so canonical/og:url/sitemap are always produced (overridable via SITE_URL).
const site = (process.env.SITE_URL?.trim() || 'https://panfilovpark.com').replace(/\/$/, '') + '/';

const apartmentPaths = locales.map((locale) => localizedPath(locale, kunaevApartmentSlug));

export default defineConfig({
  site,
  output: 'server',
  adapter: cloudflare(),
  integrations: [sitemap({
    filter: (page) => !new URL(page).pathname.startsWith('/404'),
    serialize(item) {
      const u = new URL(item.url);
      const withSlash = u.pathname.endsWith('/') ? u.pathname : u.pathname + '/';
      const apartment = apartmentPaths.includes(withSlash);
      if (apartment || ['/en/', '/ru/'].includes(withSlash)) u.pathname = withSlash;
      item.url = u.href;
      if (apartment || ['/', '/en/', '/ru/'].includes(u.pathname)) {
        item.links = hreflangAlternates(u.origin, apartment ? kunaevApartmentSlug : undefined)
          .map(({ hreflang, href }) => ({ lang: hreflang, url: href }));
      } else {
        // English-only sub-pages: self-referential en + x-default only.
        item.links = [{lang:'en',url:u.href},{lang:'x-default',url:u.href}];
      }
      return item;
    }
  })],
  vite: { plugins: [tailwindcss()] },
});
