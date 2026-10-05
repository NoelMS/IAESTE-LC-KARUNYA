import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://iaeste-lc-karunya.example',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
