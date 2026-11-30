import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

const loadedEnv = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
const siteUrl = process.env.SITE_URL || loadedEnv.SITE_URL;

export default defineConfig({
  site: siteUrl || undefined,
  base: process.env.GITHUB_ACTIONS === 'true' ? '/porfolio' : '/',
  integrations: siteUrl ? [sitemap({ filter: (url) => !url.endsWith('/robots.txt') })] : [],
  output: 'static',
  trailingSlash: 'always',
});
