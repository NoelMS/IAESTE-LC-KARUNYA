import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import node from '@astrojs/node';

const isAws = process.env.DEPLOY_TARGET === 'aws';
const siteUrl = process.env.SITE_URL ?? 'https://iaeste-lc-karunya.example';

function awsAllowedDomains() {
  const patterns = [
    { hostname: 'localhost' },
    { hostname: '127.0.0.1' },
    { hostname: '**.amazonaws.com' },
    { hostname: '*.cloudfront.net' },
    { hostname: '**.awsapprunner.com' },
    { hostname: '**.karunya.edu.in' },
  ];
  if (process.env.SITE_URL && URL.canParse(process.env.SITE_URL)) {
    patterns.push({ hostname: new URL(process.env.SITE_URL).hostname });
  }
  for (const h of (process.env.ALLOWED_DOMAINS ?? '').split(',').map((s) => s.trim()).filter(Boolean)) {
    patterns.push({ hostname: h });
  }
  return patterns;
}

export default defineConfig({
  // Default target is Cloudflare Workers; set DEPLOY_TARGET=aws (`npm run build:aws`) for Node/AWS standalone output.
  adapter: isAws ? node({ mode: 'standalone' }) : cloudflare({ imageService: 'compile' }),
  session: false,
  // about.html instead of about/index.html: Cloudflare serves /about directly instead of redirecting to /about/.
  build: { format: 'file' },
  // Set SITE_URL to the custom domain once it's connected.
  site: siteUrl,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  ...(isAws && {
    security: {
      allowedDomains: awsAllowedDomains(),
    },
    vite: {
      resolve: {
        alias: {
          'cloudflare:workers': fileURLToPath(new URL('./src/lib/cf-node-shim.ts', import.meta.url)),
        },
      },
    },
  }),
});
