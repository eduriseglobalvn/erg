// Static site for Cloudflare Pages: `bun run build` writes plain HTML to dist/.
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://erg.edu.vn',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Fonts are downloaded at build and served from our own domain: no render-blocking Google Fonts request.
  fonts: [{
    provider: fontProviders.google(), name: 'Be Vietnam Pro', cssVariable: '--font-sans',
    weights: [400, 500, 600, 700], styles: ['normal'], subsets: ['vietnamese', 'latin'], fallbacks: ['system-ui', 'sans-serif'],
  }],
  // ERG's own media CDN: covers are fetched at build and served as resized webp.
  image: { domains: ['media.erg.edu.vn'] },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap({
    // Only pages Google should index: no search, forms or the about URLs that canonicalise to another page.
    filter: (page) => !/\/(tim-kiem|ung-tuyen|theo-doi|gia-tri-cot-loi|tam-nhin-su-menh|doi-tac)\/?$/.test(page),
    serialize: (item) => ({ ...item, url: item.url.replace(/(.)\/$/, (m, c) => (item.url === 'https://erg.edu.vn/' ? m : c)) }),
  })],
});
