export const brand = {
  name: 'Assignment Solution',
  shortName: 'AS',
  tagline: 'Academic Support Across Every Field of Study',
  email: 'info@assignmentsolution.online',
  phone: '+92 312 2264055',
  phoneTel: '+923122264055',
  phone2: '+92 319 6869553',
  phone2Tel: '+923196869553',
  whatsapp: '923122264055',
  whatsappTechnical: '923196869553',
  copyrightYears: `2024–${new Date().getFullYear()}`,
  domain: 'www.assignmentsolution.online',
}

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services', hasMega: true },
  { label: 'Subjects', path: '/subjects' },
  { label: 'About', path: '/about-us' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Blog', path: '/blogs' },
  { label: 'Contact', path: '/contact-us' },
]

export const serviceNavGroups = [
  {
    title: 'Assignment & Writing Support',
    items: [
      {
        label: 'Assignment Help',
        path: '/assignment-help',
        blurb: 'Academic guidance across different subjects',
      },
      {
        label: 'Essay Writing Guidance',
        path: '/essay-guidance',
        blurb: 'Essay planning and academic writing support',
      },
      {
        label: 'Coursework Guidance',
        path: '/coursework-guidance',
        blurb: 'Understand coursework requirements',
      },
      {
        label: 'Case Study Guidance',
        path: '/case-study-guidance',
        blurb: 'Develop analytical and critical thinking skills',
      },
    ],
  },
  {
    title: 'Research & Dissertation Support',
    items: [
      {
        label: 'Research Paper Guidance',
        path: '/research-paper-guidance',
        blurb: 'Research planning and academic guidance',
      },
      {
        label: 'Thesis & Dissertation Guidance',
        path: '/thesis-dissertation-guidance',
        blurb: 'Research and dissertation guidance',
      },
      {
        label: 'Research Proposal Guidance',
        path: '/research-proposal-guidance',
        blurb: 'Research questions and methodology planning',
      },
    ],
  },
  {
    title: 'Proofreading & Academic Support',
    items: [
      {
        label: 'Academic Proofreading',
        path: '/academic-proofreading',
        blurb: 'Grammar, spelling and consistency review',
      },
      {
        label: 'Academic Editing',
        path: '/academic-editing',
        blurb: 'Academic language and structure feedback',
      },
      {
        label: 'Referencing & Formatting',
        path: '/referencing-formatting',
        blurb: 'Referencing styles and document formatting',
      },
      {
        label: 'Online Tutoring',
        path: '/online-tutoring',
        blurb: 'Subject-focused academic learning support',
      },
    ],
  },
  {
    title: 'Career & Application Support',
    items: [
      {
        label: 'Personal Statement & CV Editing',
        path: '/personal-statement-cv-editing',
        blurb: 'Improve application document presentation',
      },
    ],
  },
]

export const allServices = serviceNavGroups.flatMap(
  (group) => group.items
)

export const footerPolicyLinks = [
  { label: 'About Us', path: '/about-us' },
  { label: 'All Services', path: '/services' },
  { label: 'Academic Subjects', path: '/subjects' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Blog', path: '/blogs' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact Us', path: '/contact-us' },
  { label: 'Academic Integrity', path: '/academic-integrity' },
  { label: 'Sitemap', path: '/sitemap' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Revision Policy', path: '/revision-policy' },
  { label: 'Refund Policy', path: '/refund-policy' },
]

// Add real profile URLs here (e.g. https://www.instagram.com/yourhandle). Placeholder
// links to platform home pages hurt trust, so the footer hides this list while it is empty.
export const socialLinks = []
