
import { useEffect } from 'react'

const SITE_URL = 'https://www.assignmentsolution.online'

export default function SEO({
  title,
  description,
  path = '/',
  noIndex = false,
}) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${path}`

    document.title = title

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      )

      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }

      element.setAttribute('content', content)
    }

    setMeta('name', 'description', description)
    setMeta(
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow'
    )

    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', canonicalUrl)

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    )

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }

    canonical.href = canonicalUrl

  }, [title, description, path, noIndex])

  return null
}
