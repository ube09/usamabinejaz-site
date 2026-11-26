// GitHub Pages serves 404.html (HTTP 404) for client-side routes, so crawlers and
// fresh-tab visits to /projects etc. get a 404 status. Copy index.html into a
// folder for every route listed in the sitemap so each one returns HTTP 200.
import { readFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const sitemap = readFileSync('public/sitemap.xml', 'utf8')
const routes = [...sitemap.matchAll(/<loc>https:\/\/usamabinejaz\.com(\/[^<]*)<\/loc>/g)]
  .map(m => m[1].replace(/\/$/, ''))
  .filter(Boolean)

for (const route of routes) {
  const dir = join(dist, route)
  mkdirSync(dir, { recursive: true })
  copyFileSync(join(dist, 'index.html'), join(dir, 'index.html'))
}
console.log(`spa-routes: wrote index.html for ${routes.length} routes`)
