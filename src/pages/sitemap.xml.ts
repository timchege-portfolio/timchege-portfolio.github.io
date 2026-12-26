// The list of pages for search engines. New projects in src/data/site.ts are added automatically.
import type { APIRoute } from 'astro';
import { projects } from '../data/site';

export const GET: APIRoute = ({ site, url }) => {
  const pages = ['/', ...projects.map(({ href }) => href)].map((path) => `  <url><loc>${new URL(path, site ?? url).href}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.join('\n')}\n</urlset>\n`,
  );
};
