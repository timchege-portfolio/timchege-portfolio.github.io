// Tells search engines what to read. The two PDFs are left out because they show
// Tim's phone number. The site links to the copies on Google Drive;
// these keep older links working.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site, url }) =>
  new Response(
    ['User-agent: *', 'Disallow: /tim-chege-resume.pdf', 'Disallow: /tim-chege-full-cv.pdf', '', `Sitemap: ${new URL('/sitemap.xml', site ?? url).href}`, ''].join('\n'),
  );
