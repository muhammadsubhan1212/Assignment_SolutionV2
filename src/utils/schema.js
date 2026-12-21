import { brand } from '../data/brand'

export const SITE = `https://${brand.domain}`
export const ORG_ID = `${SITE}/#organization`

export function breadcrumbs(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.path}`,
    })),
  }
}

export function faqPage(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q ?? f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.a ?? f.answer },
    })),
  }
}
