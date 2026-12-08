import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { allServiceEntries } from '../src/data/servicesContent.js'
import { blogPosts } from '../src/data/blogs.js'

const HOST = '127.0.0.1'
const PORT = 4173
const BASE_URL = `http://${HOST}:${PORT}`

const staticRoutes = [
  '/',
  '/services',
  '/order-now',
  '/contact-us',
  '/about-us',
  '/reviews',
  '/blogs',
  '/sitemap',
  '/privacy-policy',
  '/terms-and-conditions',
  '/revision-policy',
  '/refund-policy',
]

const serviceRoutes = allServiceEntries.map(
  (service) => `/${service.slug}`
)

const blogRoutes = blogPosts.map(
  (post) => `/blogs/${post.slug}`
)

const routes = [
  ...new Set([...staticRoutes, ...serviceRoutes, ...blogRoutes]),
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

      // Capture the fully rendered page and remove local preview URLs.
      const html = (await page.content()).replaceAll(BASE_URL, '')

      if (html.includes(BASE_URL)) {
        throw new Error('Localhost references remain in generated HTML.')
      }

      const outputPath =
        route === '/'
          ? path.resolve('dist/index.html')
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
