// Single list of every real, indexable route. Used by the sitemap and the prerender step,
// so a page can never be in one and missing from the other.
import { allServiceEntries } from '../src/data/servicesContent.js'
import { blogPosts } from '../src/data/blogs.js'

export const SITE = 'https://www.assignmentsolution.online'

export const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  { path: '/subjects', priority: '0.8', changefreq: 'monthly' },
  { path: '/about-us', priority: '0.6', changefreq: 'yearly' },
  { path: '/reviews', priority: '0.6', changefreq: 'monthly' },
  { path: '/pricing', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact-us', priority: '0.7', changefreq: 'yearly' },
  { path: '/blogs', priority: '0.7', changefreq: 'weekly' },
  { path: '/academic-integrity', priority: '0.5', changefreq: 'yearly' },
  { path: '/sitemap', priority: '0.3', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.2', changefreq: 'yearly' },
  { path: '/terms-and-conditions', priority: '0.2', changefreq: 'yearly' },
  { path: '/revision-policy', priority: '0.2', changefreq: 'yearly' },
  { path: '/refund-policy', priority: '0.2', changefreq: 'yearly' },
]

export const serviceRoutes = allServiceEntries.map((s) => ({
  path: `/${s.slug}`,
  priority: '0.8',
  changefreq: 'monthly',
}))

export const blogRoutes = blogPosts.map((p) => ({
  path: `/blogs/${p.slug}`,
  priority: '0.6',
  changefreq: 'yearly',
  lastmod: p.updated || p.date,
}))

export const indexableRoutes = [...staticRoutes, ...serviceRoutes, ...blogRoutes]

// Rendered to static HTML but kept out of the sitemap.
export const extraRenderedRoutes = ['/login']
