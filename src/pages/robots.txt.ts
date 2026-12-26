// Tells search engines what to read. The two PDFs are left out because they show
// Tim's phone number. They still download normally from the site.
import type { APIRoute } from 'astro';
import { links } from '../data/site';

export const GET: APIRoute = ({ site, url }) =>
  new Response(
    ['User-agent: *', `Disallow: ${links.resume}`, `Disallow: ${links.fullCv}`, '', `Sitemap: ${new URL('/sitemap.xml', site ?? url).href}`, ''].join('\n'),
  );
