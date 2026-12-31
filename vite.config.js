import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { ROUTES } from './src/config/routes.js';

// The live address of the site, e.g. 'https://www.example.co.ke' (no slash at the end).
// Link previews and the sitemap need it. If left empty, the address provided
// by Netlify, Vercel or Cloudflare Pages is used.
const SITE_URL = '';

const {
  URL: netlify,
  VERCEL_PROJECT_PRODUCTION_URL: vercel,
  CF_PAGES_URL: cloudflare
} = process.env;
const siteUrl = SITE_URL || netlify || (vercel && `https://${vercel}`) || cloudflare || '';

export default defineConfig({
  // Works at both http://127.0.0.1:5173 and http://localhost:5173, on this computer only
  server: { host: '127.0.0.1', port: 5173, strictPort: true },
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html.replaceAll('__SITE_URL__', siteUrl)
      },
      // Lists every page for search engines. Skipped until the live address is known.
      generateBundle() {
        if (!siteUrl) return;
        const urls = Object.values(ROUTES).map(
          ({ path }) => `  <url><loc>${siteUrl}${path}</loc></url>`
        );
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
        });
      }
    }
  ]
});
