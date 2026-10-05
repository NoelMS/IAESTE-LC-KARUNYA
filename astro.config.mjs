import { defineConfig } from 'astro/config';

// Vercel sets this to the custom domain once one is added, otherwise the .vercel.app URL.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: vercel ? `https://${vercel}` : 'https://iaeste-lc-karunya.example',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
