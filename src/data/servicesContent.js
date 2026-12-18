const baseFaqs = (label) => [
  {
    q: `What does your ${label.toLowerCase()} service include?`,
    a: `Our ${label.toLowerCase()} service provides subject-focused explanations, academic guidance, constructive feedback and support relevant to your requirements.`,
  },
  {
    q: 'Can I receive support online?',
    a: 'Yes. Contact our team to discuss online support, availability and the requirements of your project.',
  },
  {
    q: 'Do you support different academic subjects?',
    a: 'Yes. We cover business, accounting, computer science, engineering, nursing, healthcare, law, psychology, marketing, economics, education, data science and more.',
  },
  {
    q: 'Can I receive feedback on my own work?',
    a: 'Yes. Depending on the service, support may include explanations, planning guidance, proofreading, editing, referencing checks and constructive feedback.',
  },
  {
    q: 'How can I get started?',
    a: 'Contact our team with your subject, academic level, requirements and deadline. We will review your enquiry and explain the available support.',
  },
]

function makeService({
  slug,
  title,
  category,
  hero,
  intro,
  benefits,
  keywords = [],
}) {
  return {
    slug,
    title,
    category,
    seoTitle: `${title} | Assignment Solution`,
    seoDescription: `${hero}. Explore subject-focused academic guidance and support from Assignment Solution.`,
    hero,
    intro,
    benefits,
    keywords,
    faqs: baseFaqs(title),
  }
}

export const servicesContent = {
  // Assignment and writing support
  'assignment-help': makeService({
    slug: 'assignment-help',
    title: 'Assignment Help',
    category: 'Assignment Support',
    hero: 'Academic assignment guidance across a wide range of subjects and disciplines',
    intro:
      'Get support understanding assignment requirements, exploring academic concepts, planning your approach and improving your own work across different subjects and study levels.',
    benefits: [
      'Guidance with assignment instructions and requirements',
      'Subject-specific explanations and academic concepts',
      'Feedback on your own assignment drafts',
      'Support across undergraduate and postgraduate study',
    ],
    keywords: [
      'assignment help',
      'academic assignment support',
      'university assignment guidance',
    ],
  }),

  'essay-guidance': makeService({
    slug: 'essay-guidance',
    title: 'Essay Writing Guidance',
    category: 'Writing Support',
    hero: 'Develop clearer academic essays with structured writing guidance',
    intro:
      'Understand essay questions, develop a logical argument, organise paragraphs, evaluate sources and improve the clarity of your own academic writing.',
    benefits: [
      'Essay question interpretation',
      'Planning and outlining guidance',
      'Argument and paragraph development',
      'Academic writing feedback',
    ],
    keywords: [
      'essay writing guidance',
      'academic essay help',
      'essay planning support',
    ],
  }),

  'coursework-guidance': makeService({
    slug: 'coursework-guidance',
    title: 'Coursework Guidance',
    category: 'Assignment Support',
    hero: 'Understand coursework requirements and approach academic tasks with confidence',
    intro:
      'Receive guidance with coursework instructions, subject concepts, research planning and reviewing your own work before submission.',
    benefits: [
      'Coursework brief interpretation',
      'Subject and topic explanations',
      'Planning and research guidance',
      'Feedback on your own work',
    ],
    keywords: [
      'coursework help',
      'coursework guidance',
      'university coursework support',
    ],
  }),

  'case-study-guidance': makeService({
    slug: 'case-study-guidance',
    title: 'Case Study Guidance',
    category: 'Assignment Support',
    hero: 'Understand case studies and develop stronger analytical approaches',
    intro:
      'Learn how to interpret case scenarios, identify relevant issues, apply academic theories and organise your own analysis.',
    benefits: [
      'Case scenario interpretation',
      'Relevant theory and concept explanations',
      'Critical thinking and analysis guidance',
      'Recommendations and conclusion planning',
    ],
    keywords: [
      'case study help',
      'case study guidance',
      'case analysis support',
    ],
  }),

  // Research and dissertation support
  'research-paper-guidance': makeService({
    slug: 'research-paper-guidance',
    title: 'Research Paper Guidance',
    category: 'Research Support',
    hero: 'Build a stronger understanding of academic research and paper structure',
    intro:
      'Get guidance with research questions, source evaluation, literature reviews, argument development and the organisation of your own research paper.',
    benefits: [
      'Research question development',
      'Academic source evaluation',
      'Literature review guidance',
      'Research structure and organisation',
    ],
    keywords: [
      'research paper guidance',
      'academic research support',
      'research paper help',
    ],
  }),

  'thesis-dissertation-guidance': makeService({
    slug: 'thesis-dissertation-guidance',
    title: 'Thesis and Dissertation Guidance',
    category: 'Research Support',
    hero: 'Get structured guidance throughout your thesis or dissertation journey',
    intro:
      'Understand research planning, chapter organisation, methodology, academic referencing and ways to improve your independently developed thesis or dissertation.',
    benefits: [
      'Thesis and dissertation structure guidance',
      'Research methodology explanations',
      'Chapter organisation and clarity feedback',
      'Referencing and formatting guidance',
    ],
    keywords: [
      'thesis guidance',
      'dissertation support',
      'thesis and dissertation help',
    ],
  }),

  'research-proposal-guidance': makeService({
    slug: 'research-proposal-guidance',
    title: 'Research Proposal Guidance',
    category: 'Research Support',
    hero: 'Understand how to develop a clear and focused research proposal',
    intro:
      'Get guidance on research topics, problem statements, research aims, objectives, questions and methodology planning.',
    benefits: [
      'Research topic development',
      'Problem statement guidance',
      'Research aims and objectives',
      'Methodology planning',
    ],
    keywords: [
      'research proposal help',
      'research proposal guidance',
      'research proposal support',
    ],
  }),

  // Proofreading and academic support
  'academic-proofreading': makeService({
    slug: 'academic-proofreading',
    title: 'Academic Proofreading',
    category: 'Proofreading and Editing',
    hero: 'Improve grammar, spelling and consistency in your academic writing',
    intro:
      'Get proofreading feedback on your own academic documents to improve grammar, punctuation, spelling, readability and consistency.',
    benefits: [
      'Grammar and spelling checks',
      'Punctuation and consistency review',
      'Readability improvements',
      'Preservation of your original ideas',
    ],
    keywords: [
      'academic proofreading',
      'university proofreading',
      'proofreading services',
    ],
  }),

  'academic-editing': makeService({
    slug: 'academic-editing',
    title: 'Academic Editing',
    category: 'Proofreading and Editing',
    hero: 'Improve the clarity, structure and presentation of your academic work',
    intro:
      'Receive editorial feedback on your own writing, including sentence clarity, academic language, organisation and consistency.',
    benefits: [
      'Sentence clarity and language feedback',
      'Structure and coherence review',
      'Academic style improvements',
      'Formatting and consistency feedback',
    ],
    keywords: [
      'academic editing',
      'academic editing support',
      'university document editing',
    ],
  }),

  'referencing-formatting': makeService({
    slug: 'referencing-formatting',
    title: 'Referencing and Formatting',
    category: 'Academic Support',
    hero: 'Understand academic referencing styles and improve document formatting',
    intro:
      'Get guidance on APA, Harvard, MLA, Chicago and other referencing conventions, together with feedback on document layout and formatting.',
    benefits: [
      'Referencing style guidance',
      'Citation consistency checks',
      'Reference list formatting feedback',
      'Academic document presentation',
    ],
    keywords: [
      'academic referencing help',
      'Harvard referencing guidance',
      'APA formatting support',
    ],
  }),

  'online-tutoring': makeService({
    slug: 'online-tutoring',
    title: 'Online Tutoring',
    category: 'Subject Support',
    hero: 'Understand challenging academic subjects through personalised online guidance',
    intro:
      'Build your understanding of difficult topics through guided explanations, practice questions and subject-focused learning sessions.',
    benefits: [
      'Subject-focused explanations',
      'Guided practice',
      'Flexible online learning',
      'Support across academic disciplines',
    ],
    keywords: [
      'online tutoring',
      'university subject tutoring',
      'academic tutoring',
    ],
  }),

  // Career and application support
  'personal-statement-cv-editing': makeService({
    slug: 'personal-statement-cv-editing',
    title: 'Personal Statement and CV Editing',
    category: 'Career Support',
    hero: 'Improve the clarity and professional presentation of your application documents',
    intro:
      'Get feedback on your own personal statement or CV, including language, structure, readability and presentation.',
    benefits: [
      'Personal statement proofreading',
      'CV structure and formatting feedback',
      'Grammar and language improvements',
      'Clear presentation of your own experience',
    ],
    keywords: [
      'personal statement editing',
      'CV editing',
      'university application support',
    ],
  }),

  // Additional existing services retained
  'thesis-editing': makeService({
    slug: 'thesis-editing',
    title: 'Thesis Editing and Proofreading',
    category: 'Research Support',
    hero: 'Make your own thesis clearer, more consistent and easier to follow',
    intro:
      'Get language, formatting, consistency and presentation feedback on thesis chapters you have written yourself.',
    benefits: [
      'Grammar and language proofreading',
      'Formatting and reference consistency checks',
      'Feedback on clarity and organisation',
    ],
    keywords: ['thesis editing', 'thesis proofreading'],
  }),

  'dissertation-editing': makeService({
    slug: 'dissertation-editing',
    title: 'Dissertation Editing',
    category: 'Research Support',
    hero: 'Improve the presentation of your independently written dissertation',
    intro:
      'Improve your dissertation through proofreading, language feedback, formatting checks and clarity reviews.',
    benefits: [
      'Chapter consistency checks',
      'Language and readability feedback',
      'Formatting and presentation review',
    ],
    keywords: ['dissertation editing', 'dissertation proofreading'],
  }),

  'research-methodology-guidance': makeService({
    slug: 'research-methodology-guidance',
    title: 'Research Methodology Guidance',
    category: 'Research Support',
    hero: 'Understand research methods and make informed methodological choices',
    intro:
      'Learn about research questions, qualitative and quantitative approaches, sampling, data collection and research design.',
    benefits: [
      'Research design explanations',
      'Qualitative and quantitative methods guidance',
      'Sampling and data collection concepts',
    ],
    keywords: ['research methodology help', 'research methods guidance'],
  }),

  'academic-writing-coaching': makeService({
    slug: 'academic-writing-coaching',
    title: 'Academic Writing Coaching',
    category: 'Learning Support',
    hero: 'Build stronger academic writing skills with practical guidance',
    intro:
      'Develop your writing skills through support with planning, paragraph structure, argument development, source evaluation and academic style.',
    benefits: [
      'Essay planning and outlining techniques',
      'Argument and paragraph development',
      'Academic writing skills practice',
    ],
    keywords: ['academic writing support', 'academic writing coaching'],
  }),

  'study-skills-support': makeService({
    slug: 'study-skills-support',
    title: 'Study Skills Support',
    category: 'Learning Support',
    hero: 'Develop better study habits and more effective learning strategies',
    intro:
      'Build practical skills in time management, revision planning, note-taking, reading strategies and independent learning.',
    benefits: [
      'Study planning and time management',
      'Effective revision techniques',
      'Note-taking and reading strategies',
    ],
    keywords: ['study skills support', 'study planning help'],
  }),

  'english-language-tutoring': makeService({
    slug: 'english-language-tutoring',
    title: 'English Language Tutoring',
    category: 'Tutoring',
    hero: 'Improve your English through structured language learning',
    intro:
      'Develop English grammar, vocabulary, reading comprehension and writing confidence through guided learning and practice.',
    benefits: [
      'Grammar and vocabulary practice',
      'Reading and writing development',
      'Structured language learning support',
    ],
    keywords: ['English language tutoring', 'English learning support'],
  }),

  'personal-statement-editing': makeService({
    slug: 'personal-statement-editing',
    title: 'Personal Statement Editing',
    category: 'Career Support',
    hero: 'Present your own experience clearly and confidently',
    intro:
      'Receive feedback on the clarity, grammar, structure and readability of a personal statement you have written yourself.',
    benefits: [
      'Grammar and language review',
      'Structure and clarity feedback',
      'Preservation of your authentic voice',
    ],
    keywords: ['personal statement editing', 'personal statement proofreading'],
  }),

  'cv-editing': makeService({
    slug: 'cv-editing',
    title: 'CV Editing',
    category: 'Career Support',
    hero: 'Make your CV clearer, more consistent and professional',
    intro:
      'Improve the presentation of your own CV with feedback on formatting, readability, grammar and the organisation of your experience.',
    benefits: [
      'CV layout and formatting feedback',
      'Grammar and consistency checks',
      'Clear presentation of skills and experience',
    ],
    keywords: ['CV editing', 'CV proofreading'],
  }),
}

export const subjectAreas = [
  {
    slug: 'business-management',
    name: 'Business and Management',
    description:
      'Academic guidance covering business studies, management principles, organisational behaviour and business strategy.',
  },
  {
    slug: 'accounting-finance',
    name: 'Accounting and Finance',
    description:
      'Support with accounting concepts, financial reporting, budgeting, auditing and financial analysis.',
  },
  {
    slug: 'computer-science-it',
    name: 'Computer Science and IT',
    description:
      'Guidance covering programming concepts, databases, software engineering, networking and information technology.',
  },
  {
    slug: 'engineering',
    name: 'Engineering',
    description:
      'Subject-focused guidance across engineering principles, technical concepts, calculations and engineering analysis.',
  },
  {
    slug: 'nursing-healthcare',
    name: 'Nursing and Healthcare',
    description:
      'Academic guidance covering healthcare concepts, nursing theory, evidence-based practice and healthcare research.',
  },
  {
    slug: 'law',
    name: 'Law and Legal Studies',
    description:
      'Guidance with legal concepts, case analysis, legal research and understanding academic legal arguments.',
  },
  {
    slug: 'marketing',
    name: 'Marketing and Human Resources',
    description:
      'Support with marketing principles, consumer behaviour, strategic marketing and human resource management.',
  },
  {
    slug: 'economics',
    name: 'Economics',
    description:
      'Guidance covering economic principles, microeconomics, macroeconomics and economic analysis.',
  },
  {
    slug: 'psychology-social-sciences',
    name: 'Psychology and Social Sciences',
    description:
      'Academic support covering psychological theories, social research, human behaviour and social science concepts.',
  },
  {
    slug: 'education',
    name: 'Education',
    description:
      'Guidance with educational theories, teaching practices, learning approaches and education research.',
  },
  {
    slug: 'data-science-statistics',
    name: 'Data Science and Statistics',
    description:
      'Support with statistical concepts, data interpretation, research analysis and data science fundamentals.',
  },
  {
    slug: 'science-mathematics',
    name: 'Science and Mathematics',
    description:
      'Guidance with scientific concepts, mathematical principles, calculations and problem-solving approaches.',
  },
]

export function getServiceBySlug(slug) {
  return servicesContent[slug] || null
}

export const allServiceEntries = Object.values(servicesContent)
