import { defineConfig } from 'astro/config';
export default defineConfig({ site: process.env.SITO ?? 'https://www.cmquadri.it', base: process.env.BASE ?? '/', trailingSlash: 'always', build: { inlineStylesheets: 'never' } });
