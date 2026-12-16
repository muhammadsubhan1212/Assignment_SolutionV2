export const brand = {
  name: 'Assignment Solution',
  shortName: 'AS',
  tagline: 'Learn better. Write with confidence.',
  email: 'info@assignmentsolution.online',
  phone: '+92 312 2264055',
  phoneTel: '+923122264055',
  phone2: '+92 319 6869553',
  phone2Tel: '+923196869553',
  whatsapp: '923122264055',
  rating: '4.9',
  ratingLabel: 'Excellent',
  copyrightYears: `2024–${new Date().getFullYear()}`,
  domain: 'www.assignmentsolution.online',
}

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services', hasMega: true },
  { label: 'About', path: '/about-us' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Blog', path: '/blogs' },
  { label: 'Contact', path: '/contact-us' },
]

export const serviceNavGroups = [
  {
    title: 'Tutoring & Learning',
    items: [
      {
        label: 'Online Tutoring',
        path: '/online-tutoring',
        blurb: 'Personalised online subject tutoring',
      },
      {
        label: 'English Language Tutoring',
        path: '/english-language-tutoring',
        blurb: 'Improve English language skills',
      },
      {
        label: 'Study Skills Support',
        path: '/study-skills-support',
        blurb: 'Develop effective study habits',
      },
      {
        label: 'Academic Writing Coaching',
        path: '/academic-writing-coaching',
        blurb: 'Build independent writing skills',
      },
    ],
  },
  {
    title: 'Proofreading & Editing',
    items: [
      {
        label: 'Academic Proofreading',
        path: '/academic-proofreading',
        blurb: 'Improve grammar and readability',
      },
      {
        label: 'Academic Editing',
        path: '/academic-editing',
        blurb: 'Improve clarity and structure',
      },
      {
        label: 'Thesis Editing',
        path: '/thesis-editing',
        blurb: 'Editorial feedback on your thesis',
      },
      {
        label: 'Dissertation Editing',
        path: '/dissertation-editing',
        blurb: 'Improve dissertation presentation',
      },
      {
        label: 'Personal Statement Editing',
        path: '/personal-statement-editing',
        blurb: 'Refine your own application statement',
      },
      {
        label: 'CV Editing',
        path: '/cv-editing',
        blurb: 'Improve your CV presentation',
      },
    ],
  },
  {
    title: 'Research Support',
    items: [
      {
        label: 'Research Methodology Guidance',
        path: '/research-methodology-guidance',
        blurb: 'Understand research methods',
      },
    ],
  },
]

export const allServices = serviceNavGroups.flatMap(
  (group) => group.items
)

export const footerPolicyLinks = [
  { label: 'About Us', path: '/about-us' },
  { label: 'Services', path: '/services' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Blog', path: '/blogs' },
  { label: 'Contact Us', path: '/contact-us' },
  { label: 'Sitemap', path: '/sitemap' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Revision Policy', path: '/revision-policy' },
  { label: 'Refund Policy', path: '/refund-policy' },
]

export const socialLinks = [
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'X', href: 'https://x.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]
