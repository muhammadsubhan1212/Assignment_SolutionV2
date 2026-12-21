import { writeFile } from 'node:fs/promises'
import { SITE, indexableRoutes } from './site-routes.mjs'

const today = new Date().toISOString().slice(0, 10)

const urls = indexableRoutes
  .map(
    (r) => `  <url>
    <loc>${SITE}${r.path}</loc>
    <lastmod>${r.lastmod || today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

await writeFile('public/sitemap.xml', xml, 'utf8')
console.log(`sitemap.xml written with ${indexableRoutes.length} URLs`)
