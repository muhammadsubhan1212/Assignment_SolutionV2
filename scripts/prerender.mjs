import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { indexableRoutes, extraRenderedRoutes } from './site-routes.mjs'

const HOST = '127.0.0.1'
const PORT = 4173
const BASE_URL = `http://${HOST}:${PORT}`

// Any unknown URL renders the NotFound page; it is saved as dist/404.html, which
// Vercel serves with a real 404 status for every path that has no file.
const NOT_FOUND_ROUTE = '/__prerender/not-found'

const routes = [
  ...new Set([
    ...indexableRoutes.map((r) => r.path),
    ...extraRenderedRoutes,
    NOT_FOUND_ROUTE,
  ]),
]

let previewServer
let browser

async function main() {
  console.log(`Starting Vite preview on ${BASE_URL}...`)

  previewServer = await preview({
    configFile: './vite.config.js',
    preview: {
      host: HOST,
      port: PORT,
      strictPort: true,
    },
  })

  browser = await chromium.launch({ headless: true })

  const context = await browser.newContext()

  await context.addInitScript(() => {
    try {
      localStorage.setItem('as_currency', 'USD')
    } catch {
      // Ignore unavailable browser storage.
    }
  })

  const page = await context.newPage()

  let successCount = 0
  const failures = []

  for (const route of routes) {
    const url = `${BASE_URL}${route}`

    try {
      console.log(`Rendering ${route}`)

      const response = await page.goto(url, {
        waitUntil: 'networkidle',
        timeout: 60000,
      })

      if (!response || !response.ok()) {
        throw new Error(
          `HTTP status: ${response?.status() ?? 'No response'}`
        )
      }

      await page.waitForFunction(() => {
        const root = document.querySelector('#root')
        const canonical = document.querySelector('link[rel="canonical"]')

        return Boolean(
          root?.innerText?.trim() &&
          document.title.trim() &&
          canonical?.href
        )
      }, { timeout: 30000 })

      // Capture the fully rendered page and remove local preview URLs. The Vercel
      // Analytics tag is dropped too: the app adds it after setting up its queue.
      const html = (await page.content())
        .replaceAll(BASE_URL, '')
        .replace(/<script[^>]*\/_vercel\/insights\/script\.js[^>]*><\/script>/g, '')

      if (html.includes(BASE_URL)) {
        throw new Error('Localhost references remain in generated HTML.')
      }

      const outputPath =
        route === '/'
          ? path.resolve('dist/index.html')
          : route === NOT_FOUND_ROUTE
            ? path.resolve('dist/404.html')
            : path.resolve('dist', `${route.slice(1)}.html`)

      await mkdir(path.dirname(outputPath), { recursive: true })
      await writeFile(outputPath, html, 'utf8')

      successCount++
      console.log(`Saved ${outputPath}`)
    } catch (error) {
      failures.push({ route, error: error.message })
      console.error(`FAILED ${route}: ${error.message}`)
    }
  }

  console.log('\nPrerender summary')
  console.log(`Successful: ${successCount}`)
  console.log(`Failed: ${failures.length}`)

  if (failures.length > 0) {
    console.error(failures)
    throw new Error('Some routes failed to prerender.')
  }

  console.log('All routes prerendered successfully.')
}

try {
  await main()
} finally {
  if (browser) await browser.close()
  if (previewServer) await previewServer.close()
}
