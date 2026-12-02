import { useEffect } from 'react'
import { brand } from '../data/brand'

export default function Seo({
  title,
  description = 'Assignment Solution provides academic writing support, assignment guidance and subject-specific services for students worldwide.',
  path = '/',
  keywords = 'academic writing, assignment help, thesis help, essay writing, assignment solution, UK, USA, Australia',
  noIndex = false,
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
    .replace(/\/$/, '')}`

  const cleanPath = path.startsWith('/') ? path : `/${path}`
  const canonicalUrl = `${domain}${cleanPath}`

  useEffect(() => {
    document.title = fullTitle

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
    setMeta('keywords', keywords)
    setMeta('robots', noIndex ? 'noindex, nofollow' : 'index, follow')
    setMeta('googlebot', noIndex ? 'noindex, nofollow' : 'index, follow')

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

    // Twitter metadata
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:description', description)

  }, [
    fullTitle,
    description,
    keywords,
    canonicalUrl,
    brandName,
    noIndex,
  ])

  return null
}
