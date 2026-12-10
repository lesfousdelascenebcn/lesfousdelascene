import { defineConfig } from 'astro/config';

// Adresse finale du site. Avant que le domaine soit branché, le site peut être
// servi sous un sous-dossier (ex. /site/) : il suffit de définir BASE_PATH.
export default defineConfig({
  site: process.env.SITE_URL || 'https://lesfousdelascene.net',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
});
