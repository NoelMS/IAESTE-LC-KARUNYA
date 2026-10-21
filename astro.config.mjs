import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  // Images are optimised at build time; on-demand pages (offers, portal) don't use astro:assets.
  adapter: cloudflare({ imageService: 'compile' }),
  session: false,
  // about.html instead of about/index.html: Cloudflare serves /about directly instead of redirecting to /about/.
  build: { format: 'file' },
  // Set SITE_URL to the custom domain once it's connected.
  site: process.env.SITE_URL ?? 'https://iaeste-lc-karunya.example',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
