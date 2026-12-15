
const baseFaqs = (label) => [
  {
    q: `What does your ${label.toLowerCase()} service include?`,
    a: `Our ${label.toLowerCase()} support focuses on helping learners develop their own knowledge, improve their work, and understand relevant academic skills.`,
  },
  {
    q: 'Can I receive support online?',
    a: 'Yes. Contact our team to discuss available online support, scheduling, and the learning requirements you have.',
  },
  {
    q: 'Will someone complete my assessed work for me?',
    a: 'No. Our educational support is designed to help you learn and improve your own work. We do not complete assessed assignments, examinations, or dissertations for submission.',
  },
  {
    q: 'Can I request feedback on my own writing?',
    a: 'Yes. Where proofreading or editing support is offered, feedback is intended to improve clarity, grammar, structure, and presentation while preserving your own ideas.',
  },
  {
    q: 'How can I get started?',
    a: 'Contact our team with your learning goals and requirements so we can confirm whether the appropriate support is available.',
  },
]

function makeService({
  slug,
  title,
  hero,
  intro,
  benefits,
  category,
}) {
  const seoTitle = `${title} | Educational Support`

  const seoDescription = `${hero}. Explore educational guidance, practical feedback, and learning support from Assignment Solution.`

  return {
    slug,
    title,
    category,
    seoTitle,
    seoDescription,
    hero,
    intro,
    benefits,
    faqs: baseFaqs(title),
  }
}

export const servicesContent = {
  'online-tutoring': makeService({
    slug: 'online-tutoring',
    title: 'Online Tutoring',
    category: 'Tutoring',
    hero: 'Personalised online tutoring to help you understand challenging subjects',
    intro:
      'Develop your subject knowledge through guided explanations, interactive learning sessions, practice questions, and feedback tailored to your learning goals.',
    benefits: [
      'Subject-focused learning support',
      'Guided practice and explanations',
      'Flexible online learning arrangements',
    ],
  }),

  'academic-proofreading': makeService({
    slug: 'academic-proofreading',
    title: 'Academic Proofreading',
    category: 'Proofreading & Editing',
    hero: 'Clearer academic writing through careful proofreading',
    intro:
      'Get feedback on grammar, spelling, punctuation, consistency, and readability while retaining ownership of your ideas and arguments.',
    benefits: [
      'Grammar and spelling checks',
      'Punctuation and consistency review',
      'Clear feedback while preserving your voice',
    ],
  }),

  'academic-editing': makeService({
    slug: 'academic-editing',
    title: 'Academic Editing',
    category: 'Proofreading & Editing',
    hero: 'Improve the clarity and presentation of your academic writing',
    intro:
      'Receive editorial feedback on your own writing, including sentence clarity, organisation, transitions, and academic language.',
    benefits: [
      'Sentence-level clarity improvements',
      'Structure and coherence feedback',
      'Academic language and style review',
    ],
  }),

  'thesis-editing': makeService({
    slug: 'thesis-editing',
    title: 'Thesis Editing & Proofreading',
    category: 'Research Support',
    hero: 'Make your own thesis clearer, more consistent, and easier to follow',
    intro:
      'Get language, formatting, consistency, and presentation feedback on thesis chapters you have written yourself.',
    benefits: [
      'Grammar and language proofreading',
      'Formatting and reference consistency checks',
      'Feedback on clarity and organisation',
    ],
  }),

  'dissertation-editing': makeService({
    slug: 'dissertation-editing',
    title: 'Dissertation Editing',
    category: 'Research Support',
    hero: 'Editorial feedback for your independently written dissertation',
    intro:
      'Improve the presentation of your dissertation through proofreading, language feedback, formatting checks, and clarity reviews.',
    benefits: [
      'Chapter consistency checks',
      'Language and readability feedback',
      'Formatting and presentation review',
    ],
  }),

  'research-methodology-guidance': makeService({
    slug: 'research-methodology-guidance',
    title: 'Research Methodology Guidance',
    category: 'Research Support',
    hero: 'Understand research methods and make informed methodological choices',
    intro:
      'Learn about research questions, qualitative and quantitative approaches, sampling, data collection, and research design through educational guidance.',
    benefits: [
      'Research design explanations',
      'Qualitative and quantitative methods guidance',
      'Sampling and data collection concepts',
    ],
  }),

  'academic-writing-coaching': makeService({
    slug: 'academic-writing-coaching',
    title: 'Academic Writing Coaching',
    category: 'Learning Support',
    hero: 'Build stronger academic writing skills with practical guidance',
    intro:
      'Develop your own writing skills through support with planning, paragraph structure, argument development, source evaluation, and academic style.',
    benefits: [
      'Essay planning and outlining techniques',
      'Argument and paragraph development',
      'Academic writing skills practice',
    ],
  }),

  'study-skills-support': makeService({
    slug: 'study-skills-support',
    title: 'Study Skills Support',
    category: 'Learning Support',
    hero: 'Develop better study habits and more effective learning strategies',
    intro:
      'Build practical skills in time management, revision planning, note-taking, reading strategies, and independent learning.',
    benefits: [
      'Study planning and time management',
      'Effective revision techniques',
      'Note-taking and reading strategies',
    ],
  }),

  'english-language-tutoring': makeService({
    slug: 'english-language-tutoring',
    title: 'English Language Tutoring',
    category: 'Tutoring',
    hero: 'Improve your English through structured language learning',
    intro:
      'Develop English grammar, vocabulary, reading comprehension, and writing confidence through guided learning and practice.',
    benefits: [
      'Grammar and vocabulary practice',
      'Reading and writing development',
      'Structured language learning support',
    ],
  }),

  'personal-statement-editing': makeService({
    slug: 'personal-statement-editing',
    title: 'Personal Statement Editing',
    category: 'Proofreading & Editing',
    hero: 'Present your own experience clearly and confidently',
    intro:
      'Receive feedback on the clarity, grammar, structure, and readability of a personal statement you have written yourself.',
    benefits: [
      'Grammar and language review',
      'Structure and clarity feedback',
      'Preservation of your authentic voice',
    ],
  }),

  'cv-editing': makeService({
    slug: 'cv-editing',
    title: 'CV Editing',
    category: 'Career Support',
    hero: 'Make your CV clearer, more consistent, and professional',
    intro:
      'Improve the presentation of your own CV with feedback on formatting, readability, grammar, and the organisation of your experience.',
    benefits: [
      'CV layout and formatting feedback',
      'Grammar and consistency checks',
      'Clear presentation of skills and experience',
    ],
  }),
}

export function getServiceBySlug(slug) {
  return servicesContent[slug] || null
}

export const allServiceEntries = Object.values(servicesContent)
