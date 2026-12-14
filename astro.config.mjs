import { defineConfig } from 'astro/config';

const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://gdz-software-creation.vercel.app');

export default defineConfig({
  site: siteUrl,
  output: 'static',
  build: {
    inlineStylesheets: 'auto'
  }
});
