import { defineConfig } from 'astro/config';
// GitHub Pages: PAGES_BASE=/<repo>. Own domain on Cloudflare: no variables needed.
export default defineConfig({ base: process.env.PAGES_BASE || '/', trailingSlash: 'always', devToolbar: { enabled: false } });
