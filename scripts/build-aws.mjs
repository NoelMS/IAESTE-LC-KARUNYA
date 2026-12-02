import { build } from 'astro';

process.env.DEPLOY_TARGET = 'aws';
await build({});
