import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL;
  const sitemap = site ? `Sitemap: ${new URL(`${base}sitemap-index.xml`, site).href}\n` : '';
  return new Response(`User-agent: *\nAllow: ${base}\n${sitemap}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
