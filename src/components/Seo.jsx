import { useEffect } from 'react'
import { brand } from '../data/brand'

export default function Seo({
  title,
  description = 'Explore assignment and coursework support, essay and research guidance, dissertation assistance, proofreading, editing and academic services from Assignment Solution.',
  path = '/',
  keywords = '',
  noIndex = false,
  language = 'en-GB',
  alternates = [],
}) {
  const brandName = brand.name
  const cleanTitle = title || brand.tagline

  const fullTitle = cleanTitle
    .toLowerCase()
    .includes(brandName.toLowerCase())
    ? cleanTitle
    : `${cleanTitle} | ${brandName}`

  const domain = `https://${String(brand.domain)
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '')}`

  const cleanPath = `/${String(path).replace(/^\/+|\/+$/g, '')}`
  const canonicalUrl = cleanPath === '/' ? `${domain}/` : `${domain}${cleanPath}`

  useEffect(() => {
    document.title = fullTitle
    document.documentElement.lang = language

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
    setMeta('robots', noIndex ? 'noindex, nofollow' : 'index, follow')
    setMeta('googlebot', noIndex ? 'noindex, nofollow' : 'index, follow')

    // Remove stale keywords from previous pages
    if (keywords) {
      setMeta('keywords', keywords)
    } else {
      document.head
        .querySelectorAll('meta[name="keywords"]')
        .forEach((element) => element.remove())
    }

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

    // Twitter metadata
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:description', description)

    // Remove previous language alternatives
    document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((element) => element.remove())

    // Add valid language alternatives
    alternates.forEach((alternate) => {
      if (!alternate.language || !alternate.url) return

      try {
        const url = new URL(alternate.url)

        if (!['http:', 'https:'].includes(url.protocol)) return

        const link = document.createElement('link')
        link.setAttribute('rel', 'alternate')
        link.setAttribute('hreflang', alternate.language)
        link.setAttribute('href', url.href)

        document.head.appendChild(link)
      } catch {
        // Ignore invalid alternate URLs
      }
    })
  }, [
    fullTitle,
    description,
    keywords,
    canonicalUrl,
    brandName,
    noIndex,
    language,
    alternates,
  ])

  return null
}
