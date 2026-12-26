const baseFaqs = (label) => [
  {
    q: `What does your ${label.toLowerCase()} support include?`,
    a: `Our ${label.toLowerCase()} service provides academic support, practical project assistance, subject explanations and feedback relevant to your requirements. The exact support depends on your subject and academic level.`,
  },
  {
    q: 'Do you support different academic subjects?',
    a: 'Yes. We cover a wide range of academic disciplines, including business, accounting, finance, computer science, engineering, nursing, healthcare, law, psychology, marketing, economics and more.',
  },
  {
    q: 'Can I get help with my assignment requirements?',
    a: 'Yes. We can help you understand assignment instructions, clarify concepts, plan your approach, review your own work and provide appropriate academic support.',
  },
  {
    q: 'Can I receive proofreading and feedback?',
    a: 'Yes. Depending on the service, support may include proofreading, language improvements, referencing checks, formatting feedback and suggestions to improve clarity.',
  },
  {
    q: 'How do I request support?',
    a: 'Contact our team with your subject, academic level, requirements and deadline. We will review your enquiry and explain the available services.',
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
  seoTitle = title,
  seoDescription = `${hero}. Get subject-focused academic and project support from Assignment Solution.`,
}) {
  return {
    slug,
    title,
    category,
    seoTitle,
    seoDescription,
    hero,
    intro,
    benefits,
    keywords,
    faqs: baseFaqs(title),
  }
}

export const servicesContent = {
  'assignment-help': makeService({
    slug: 'assignment-help',
    seoTitle: 'Assignment Help: Planning, Feedback & Guidance',
    seoDescription:
      'Stuck on an assignment brief? Get the instructions explained, plan your approach and receive feedback on your own draft, at undergraduate or postgraduate level.',
    title: 'Assignment Help',
    category: 'Assignment Support',
    hero: 'Academic assignment support across a wide range of subjects and disciplines',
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
    seoTitle: 'Essay Writing Guidance: Structure, Argument & Feedback',
    seoDescription:
      'Learn to read an essay question, plan an outline and build a clear argument. Get feedback on your own paragraphs, sources and academic writing style.',
    title: 'Essay Writing Guidance',
    category: 'Writing Support',
    hero: 'Develop clearer academic essays with structured writing support',
    intro:
      'Understand essay questions, develop a logical argument, organise paragraphs, evaluate sources and improve the clarity of your own academic writing.',
    benefits: [
      'Essay question interpretation',
      'Planning and outlining support',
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
    seoTitle: 'University Coursework Help: Guidance & Feedback',
    seoDescription:
      'Make sense of your coursework brief, get difficult topics explained and plan your research. We also review your own work before you submit it.',
    title: 'Coursework Guidance',
    category: 'Assignment Support',
    hero: 'Understand coursework requirements and approach academic tasks with confidence',
    intro:
      'Receive support with coursework instructions, subject concepts, research planning and reviewing your own work before submission.',
    benefits: [
      'Coursework brief interpretation',
      'Subject and topic explanations',
      'Planning and research support',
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
    seoTitle: 'Case Study Analysis Help for Students',
    seoDescription:
      'Learn how to break down a case scenario, choose the right theory and organise your own analysis, from key issues to recommendations and conclusion.',
    title: 'Case Study Guidance',
    category: 'Assignment Support',
    hero: 'Understand case studies and develop stronger analytical approaches',
    intro:
      'Learn how to interpret case scenarios, identify relevant issues, apply academic theories and organise your own analysis.',
    benefits: [
      'Case scenario interpretation',
      'Relevant theory and concept explanations',
      'Critical thinking and analysis support',
      'Recommendations and conclusion planning',
    ],
    keywords: [
      'case study help',
      'case study guidance',
      'case analysis support',
    ],
  }),

  'research-paper-guidance': makeService({
    slug: 'research-paper-guidance',
    seoTitle: 'Research Paper Help: Structure, Sources & Feedback',
    seoDescription:
      'Get support with your research question, evaluating sources, the literature review and organising your own research paper into a clear, logical structure.',
    title: 'Research Paper Guidance',
    category: 'Research Support',
    hero: 'Build a stronger understanding of academic research and paper structure',
    intro:
      'Get support with research questions, source evaluation, literature reviews, argument development and the organisation of your own research paper.',
    benefits: [
      'Research question development',
      'Academic source evaluation',
      'Literature review support',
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
    seoTitle: 'Dissertation & Thesis Help: Structure and Feedback',
    seoDescription:
      'Plan your chapters, understand your methodology options and get feedback on the structure, clarity and referencing of your own dissertation or thesis.',
    title: 'Thesis and Dissertation Guidance',
    category: 'Research Support',
    hero: 'Get structured support throughout your thesis or dissertation journey',
    intro:
      'Understand research planning, chapter organisation, methodology, academic referencing and ways to improve your independently developed thesis or dissertation.',
    benefits: [
      'Thesis and dissertation structure support',
      'Research methodology explanations',
      'Chapter organisation and clarity feedback',
      'Referencing and formatting support',
    ],
    keywords: [
      'thesis guidance',
      'dissertation support',
      'thesis and dissertation help',
    ],
  }),

  'research-proposal-guidance': makeService({
    slug: 'research-proposal-guidance',
    seoTitle: 'Research Proposal Help: Structure & Feedback',
    seoDescription:
      'Turn a broad topic into a focused research proposal. Get guidance on your problem statement, aims, objectives, research questions and methodology.',
    title: 'Research Proposal Guidance',
    category: 'Research Support',
    hero: 'Understand how to develop a clear and focused research proposal',
    intro:
      'Get support with research topics, problem statements, research aims, objectives, questions and methodology planning.',
    benefits: [
      'Research topic development',
      'Problem statement support',
      'Research aims and objectives',
      'Methodology planning',
    ],
    keywords: [
      'research proposal help',
      'research proposal guidance',
      'research proposal support',
    ],
  }),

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
    seoTitle: 'APA, Harvard & MLA Referencing Help for Students',
    seoDescription:
      'Not sure your citations are right? Get help with APA, Harvard, MLA and Chicago style, plus checks on your reference list, layout and formatting.',
    title: 'Referencing and Formatting',
    category: 'Academic Support',
    hero: 'Understand academic referencing styles and improve document formatting',
    intro:
      'Get support with APA, Harvard, MLA, Chicago and other referencing conventions, together with feedback on document layout and formatting.',
    benefits: [
      'Referencing style support',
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
    seoTitle: 'Online Tutoring for University Students',
    seoDescription:
      'Get difficult university topics explained step by step, with guided practice questions and flexible online sessions focused on the subject you are studying.',
    title: 'Online Tutoring',
    category: 'Subject Support',
    hero: 'Understand challenging academic subjects through personalised online support',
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

  'personal-statement-cv-editing': makeService({
    slug: 'personal-statement-cv-editing',
    seoTitle: 'Personal Statement Editing & CV Editing Service',
    seoDescription:
      'Get your own personal statement or CV edited for grammar, structure and readability, so your real experience comes across clearly to the reader.',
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
}

export const subjectAreas = [
  {
    slug: 'business-management',
    name: 'Business and Management',
    description:
      'Academic and project support covering business studies, management principles, organisational behaviour and business strategy.',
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
      'Technical project support covering programming, databases, software engineering, networking and information technology.',
  },
  {
    slug: 'cybersecurity',
    name: 'Cybersecurity',
    description:
      'Cybersecurity project support covering network security, security architecture, cryptography, vulnerability assessment, ethical hacking concepts and risk analysis.',
  },
  {
    slug: 'data-analytics',
    name: 'Data Analytics',
    description:
      'Data analytics project support using Python, Excel, SQL, Power BI and Tableau, including data cleaning, statistical analysis, visualisation and reporting.',
  },
  {
    slug: 'programming',
    name: 'Programming',
    description:
      'Programming and software development support using Python, Java, C++, JavaScript and SQL, covering algorithms, databases, application development and debugging.',
  },
  {
    slug: 'engineering',
    name: 'Engineering',
    description:
      'Subject-focused support across engineering principles, technical concepts, calculations and engineering analysis.',
  },
  {
    slug: 'nursing-healthcare',
    name: 'Nursing and Healthcare',
    description:
      'Academic support covering healthcare concepts, nursing theory, evidence-based practice and healthcare research.',
  },
  {
    slug: 'law',
    name: 'Law and Legal Studies',
    description:
      'Support with legal concepts, case analysis, legal research and understanding academic legal arguments.',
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
      'Support covering economic principles, microeconomics, macroeconomics and economic analysis.',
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
      'Support with educational theories, teaching practices, learning approaches and education research.',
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
      'Support with scientific concepts, mathematical principles, calculations and problem-solving approaches.',
  },
]

export function getServiceBySlug(slug) {
  return servicesContent[slug] || null
}

export const allServiceEntries = Object.values(servicesContent)
