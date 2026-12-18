import type { APIRoute } from 'astro';
import { SITE_LANGS, LANG_PATHS } from '../i18n/faq';
import { SOLUTIONS } from '../data/solutions';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || 'https://gdz-software-creation.vercel.app').replace(/\/$/, '');
  const lastmod = new Date().toISOString().split('T')[0];

  const alternates = [
    ...SITE_LANGS.map(
      (lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${base}${LANG_PATHS[lang]}" />`
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/" />`
  ].join('\n');

  const langUrls = SITE_LANGS.map((lang) => {
    const loc = `${base}${LANG_PATHS[lang]}`;
    const priority = lang === 'es' ? '1.0' : '0.9';
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
${alternates}
  </url>`;
  });

  const solutionUrls = SOLUTIONS.map(
    (s) => `  <url>
    <loc>${base}/soluciones/${s.slug}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>`
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...langUrls, ...solutionUrls].join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
