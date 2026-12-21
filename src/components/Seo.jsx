import { useEffect } from 'react'
import { brand } from '../data/brand'

export default function Seo({
  title,
  description = 'Explore academic support services, assignment guidance, essay and dissertation support, proofreading, editing, referencing and online tutoring from Assignment Solution.',
  path = '/',
  noIndex = false,
  language = 'en-GB',
  alternates = [],
  image = '/images/og-image.jpg',
  schema = null,
}) {
  const brandName = brand.name
  const cleanTitle = title || brand.tagline

  // Keep page titles concise and include the brand where appropriate.
  const withBrand = `${cleanTitle} | ${brandName}`
  const fullTitle =
    cleanTitle.toLowerCase().includes(brandName.toLowerCase()) ||
    withBrand.length > 60
      ? cleanTitle
      : withBrand

  const domain = `https://${String(brand.domain)
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, '')}`

  const cleanPath = path.startsWith('/') ? path : `/${path}`
  const canonicalUrl = `${domain}${cleanPath}`

  const imageUrl = image.startsWith('http')
    ? image
    : `${domain}${image.startsWith('/') ? image : `/${image}`}`

  const schemaJson = schema
    ? JSON.stringify(schema).replace(/</g, '\\u003c')
    : ''

  useEffect(() => {
    // Page title
    document.title = fullTitle

    // Document language
    document.documentElement.lang = language

    // Reusable metadata helper
    const setMeta = (name, content, property = false) => {
      const attribute = property ? 'property' : 'name'

      let element = document.head.querySelector(
        `meta[${attribute}="${name}"]`
      )

      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, name)
        document.head.appendChild(element)
      }

      element.setAttribute('content', content)
    }

    // Basic SEO metadata
    setMeta('description', description)

    setMeta(
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow'
    )

    setMeta(
      'googlebot',
      noIndex ? 'noindex, nofollow' : 'index, follow'
    )

    // Search engines do not use meta keywords for ranking.
    document.head.querySelector('meta[name="keywords"]')?.remove()

    // Canonical URL
    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    )

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }

    canonical.setAttribute('href', canonicalUrl)

    // Open Graph metadata
    setMeta('og:title', fullTitle, true)
    setMeta('og:description', description, true)
    setMeta('og:type', 'website', true)
    setMeta('og:url', canonicalUrl, true)
    setMeta('og:site_name', brandName, true)
    setMeta('og:locale', language.replace('-', '_'), true)
    setMeta('og:image', imageUrl, true)
    setMeta('og:image:width', '1200', true)
    setMeta('og:image:height', '630', true)
    setMeta('og:image:alt', fullTitle, true)

    // Twitter / X metadata
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:description', description)
    setMeta('twitter:image', imageUrl)
    setMeta('twitter:image:alt', fullTitle)

    // Page-level structured data
    document.head.querySelector('script#page-jsonld')?.remove()

    if (schemaJson) {
      const script = document.createElement('script')
      script.id = 'page-jsonld'
      script.type = 'application/ld+json'
      script.textContent = schemaJson
      document.head.appendChild(script)
    }

    // Remove alternate links from the previous route.
    document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((element) => element.remove())

    // Add alternate links only when valid absolute HTTP(S) URLs are supplied.
    alternates.forEach((alternate) => {
      if (!alternate.language || !alternate.url) return

      try {
        const alternateUrl = new URL(alternate.url)

        if (
          alternateUrl.protocol !== 'https:' &&
          alternateUrl.protocol !== 'http:'
        ) {
          return
        }

        const link = document.createElement('link')
        link.setAttribute('rel', 'alternate')
        link.setAttribute('hreflang', alternate.language)
        link.setAttribute('href', alternateUrl.href)

        document.head.appendChild(link)
      } catch {
        // Ignore invalid alternate URLs.
      }
    })
  }, [
    fullTitle,
    description,
    canonicalUrl,
    brandName,
    noIndex,
    language,
    alternates,
    imageUrl,
    schemaJson,
  ])

  return null
}
