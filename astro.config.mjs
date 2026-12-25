import { defineConfig } from 'astro/config';

// Set SITE_URL to the final address when building for the web, for example:
//   SITE_URL=https://example.com npm run build
// It fills in the canonical link and the absolute social preview addresses.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'ignore',
  // One file per page (microsoft-search.html), which GitHub Pages serves at
  // /microsoft-search without a redirect.
  build: { format: 'file' },
});
