const makeFaqs = (items) =>
  items.map(([q, a]) => ({ q, a }))

function makeService({
  slug,
  title,
  category,
  seoTitle,
  seoDescription,
  hero,
  intro,
  benefits,
  keywords = [],
  faqs = [],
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
    faqs,
  }
}

export const servicesContent = {
  // 1. Assignment support
  'assignment-help': makeService({
    slug: 'assignment-help',
    title: 'Assignment Help',
    category: 'Assignment Support',
    seoTitle: 'Assignment Help & Academic Support | Assignment Solution',
    seoDescription:
      'Get subject-specific assignment guidance, help understanding coursework requirements, research support and constructive feedback from Assignment Solution.',
    hero: 'Understand assignment requirements and develop stronger academic work',
    intro:
      'Get guidance with university assignment briefs, subject concepts, research planning, academic structure and referencing. Our support is designed around your course requirements and study objectives.',
    benefits: [
      'Guidance interpreting assignment briefs and marking criteria',
      'Explanations of subject-specific academic concepts',
      'Research planning and academic source guidance',
      'Feedback on structure, clarity and referencing',
      'Support across undergraduate and postgraduate subjects',
    ],
    keywords: [
      'assignment help',
      'university assignment help',
      'assignment support',
      'academic assignment guidance',
      'assignment guidance for students',
    ],
    faqs: makeFaqs([
      [
        'What does assignment help include?',
        'Support can include understanding assignment instructions, researching topics, organising ideas, explaining academic concepts and reviewing your own work.',
      ],
      [
        'Do you cover different university subjects?',
        'Yes. Subject areas include business, accounting, computer science, engineering, healthcare, law, marketing, economics and more.',
      ],
      [
        'Can you help me understand an assignment brief?',
        'Yes. We can help explain the task requirements, learning outcomes, marking criteria and expected academic structure.',
      ],
      [
        'Can I get feedback on my assignment draft?',
        'Yes. Depending on your requirements, feedback can cover organisation, clarity, academic style, referencing and presentation.',
      ],
      [
        'How do I request assignment support?',
        'Contact our team with your subject, academic level, assignment brief and deadline so we can discuss the available support.',
      ],
    ]),
  }),

  // 2. Essay guidance
  'essay-guidance': makeService({
    slug: 'essay-guidance',
    title: 'Essay Writing Guidance',
    category: 'Writing Support',
    seoTitle: 'Essay Writing Guidance & Support | Assignment Solution',
    seoDescription:
      'Improve your academic essay planning, argument development, paragraph structure and referencing with focused essay writing guidance.',
    hero: 'Develop clearer academic essays with structured writing guidance',
    intro:
      'Understand essay questions, develop a logical argument, organise paragraphs, evaluate academic sources and improve the clarity of your own university writing.',
    benefits: [
      'Essay question interpretation and planning',
      'Introduction and conclusion structure guidance',
      'Argument development and critical analysis',
      'Academic paragraph organisation',
      'Referencing and writing feedback',
    ],
    keywords: [
      'essay writing guidance',
      'essay writing help',
      'academic essay support',
      'university essay guidance',
      'essay planning support',
    ],
    faqs: makeFaqs([
      [
        'What is included in essay writing guidance?',
        'It can include understanding essay questions, planning an argument, organising paragraphs, evaluating sources and improving academic expression.',
      ],
      [
        'Can you help with different types of essays?',
        'Yes. Guidance can cover argumentative, analytical, descriptive, reflective and critical essays.',
      ],
      [
        'Can you explain how to structure an academic essay?',
        'Yes. We can explain introductions, thesis statements, body paragraphs, supporting evidence and conclusions.',
      ],
      [
        'Can you review an essay I have written?',
        'Yes. Feedback can focus on clarity, organisation, argument development, grammar and referencing.',
      ],
      [
        'Which referencing styles can you support?',
        'Support can cover common academic styles such as APA, Harvard, MLA and Chicago, depending on your requirements.',
      ],
    ]),
  }),

  // 3. Coursework guidance
  'coursework-guidance': makeService({
    slug: 'coursework-guidance',
    title: 'Coursework Guidance',
    category: 'Assignment Support',
    seoTitle: 'University Coursework Help & Guidance | Assignment Solution',
    seoDescription:
      'Understand university coursework requirements with subject-focused guidance, research planning, academic explanations and feedback.',
    hero: 'Understand coursework requirements and approach academic tasks with confidence',
    intro:
      'Receive guidance with coursework instructions, subject concepts, research planning and reviewing your own work. Support is aligned with the requirements of your course and academic level.',
    benefits: [
      'Coursework brief and assessment requirement interpretation',
      'Subject and topic explanations',
      'Research and source evaluation guidance',
      'Planning and organisation support',
      'Feedback on your own coursework',
    ],
    keywords: [
      'coursework help',
      'coursework guidance',
      'university coursework support',
      'coursework assignment help',
      'academic coursework guidance',
    ],
    faqs: makeFaqs([
      [
        'What coursework support is available?',
        'Support can include interpreting coursework briefs, understanding subject concepts, planning research and reviewing your own work.',
      ],
      [
        'Can you help with individual and group coursework?',
        'We can discuss the requirements of individual and group coursework and explain suitable academic support options.',
      ],
      [
        'Can you help me understand coursework marking criteria?',
        'Yes. We can explain assessment criteria, learning outcomes and the expectations described in your coursework brief.',
      ],
      [
        'Do you support practical and research-based coursework?',
        'Yes. We can discuss research planning, subject concepts, data interpretation and academic presentation requirements.',
      ],
      [
        'How do I get started?',
        'Send your coursework instructions, subject, academic level and deadline through our contact page.',
      ],
    ]),
  }),

  // 4. Case study guidance
  'case-study-guidance': makeService({
    slug: 'case-study-guidance',
    title: 'Case Study Guidance',
    category: 'Assignment Support',
    seoTitle: 'Case Study Analysis Help & Guidance | Assignment Solution',
    seoDescription:
      'Develop stronger case study analysis through guidance on problem identification, academic theories, evidence evaluation and recommendations.',
    hero: 'Understand case studies and develop stronger analytical approaches',
    intro:
      'Learn how to interpret case scenarios, identify relevant issues, apply academic theories, evaluate evidence and organise your own analysis.',
    benefits: [
      'Case scenario interpretation',
      'Identification of key problems and issues',
      'Relevant theory and concept explanations',
      'Critical thinking and evidence evaluation',
      'Recommendations and conclusion planning',
    ],
    keywords: [
      'case study help',
      'case study guidance',
      'case study analysis',
      'university case study support',
      'case analysis guidance',
    ],
    faqs: makeFaqs([
      [
        'What does case study guidance cover?',
        'It can cover understanding a case scenario, identifying problems, applying relevant theories and developing an evidence-based analysis.',
      ],
      [
        'Can you help with business case studies?',
        'Yes. Business-related topics can include management, marketing, strategy, organisational behaviour and operations.',
      ],
      [
        'How can I improve my case study analysis?',
        'A clear analysis usually identifies the central issue, evaluates evidence, applies relevant concepts and develops justified recommendations.',
      ],
      [
        'Can you explain academic theories used in a case study?',
        'Yes. We can explain relevant theories and how they relate to the issues presented in your case.',
      ],
      [
        'Can you review my case study draft?',
        'Yes. Feedback can cover structure, clarity, analysis, use of evidence and academic referencing.',
      ],
    ]),
  }),

  // 5. Research paper guidance
  'research-paper-guidance': makeService({
    slug: 'research-paper-guidance',
    title: 'Research Paper Guidance',
    category: 'Research Support',
    seoTitle: 'Research Paper Help & Academic Guidance | Assignment Solution',
    seoDescription:
      'Get guidance on research questions, literature reviews, academic sources, research structure and presenting your own research effectively.',
    hero: 'Build a stronger understanding of academic research and paper structure',
    intro:
      'Get guidance with research questions, source evaluation, literature reviews, argument development and the organisation of your own research paper.',
    benefits: [
      'Research question development',
      'Academic source evaluation',
      'Literature review planning',
      'Research structure and organisation',
      'Academic argument and evidence guidance',
    ],
    keywords: [
      'research paper guidance',
      'research paper help',
      'academic research support',
      'university research paper guidance',
      'research paper structure',
    ],
    faqs: makeFaqs([
      [
        'What does research paper guidance include?',
        'Support can include research question development, source evaluation, literature review planning and guidance on academic structure.',
      ],
      [
        'Can you help me find a research topic?',
        'Yes. We can discuss your subject area, research interests and course requirements to help you identify a focused topic.',
      ],
      [
        'Can you explain literature review structure?',
        'Yes. Guidance can cover source selection, thematic organisation, comparison of findings and identifying research gaps.',
      ],
      [
        'Can you help with research paper referencing?',
        'Yes. We can provide guidance on citation consistency and common academic referencing styles.',
      ],
      [
        'Can you review my research paper?',
        'Yes. Feedback can focus on structure, clarity, argument development, source use and academic presentation.',
      ],
    ]),
  }),

  // 6. Thesis and dissertation guidance
  'thesis-dissertation-guidance': makeService({
    slug: 'thesis-dissertation-guidance',
    title: 'Thesis and Dissertation Guidance',
    category: 'Research Support',
    seoTitle: 'Thesis & Dissertation Guidance | Assignment Solution',
    seoDescription:
      'Get structured thesis and dissertation guidance covering research planning, methodology, literature reviews, chapter organisation and referencing.',
    hero: 'Get structured guidance throughout your thesis or dissertation journey',
    intro:
      'Understand research planning, chapter organisation, methodology, academic referencing and ways to improve your independently developed thesis or dissertation.',
    benefits: [
      'Thesis and dissertation structure guidance',
      'Research topic and question development',
      'Research methodology explanations',
      'Chapter organisation and clarity feedback',
      'Referencing and formatting guidance',
    ],
    keywords: [
      'thesis guidance',
      'dissertation support',
      'thesis and dissertation help',
      'dissertation guidance',
      'university thesis support',
    ],
    faqs: makeFaqs([
      [
        'What does thesis and dissertation guidance cover?',
        'It can include topic development, research questions, literature reviews, methodology explanations, chapter organisation and referencing.',
      ],
      [
        'Can you explain dissertation chapters?',
        'Yes. We can explain the purpose and typical structure of introduction, literature review, methodology, findings, discussion and conclusion chapters.',
      ],
      [
        'Can you help me understand research methodology?',
        'Yes. Support can cover research design, qualitative and quantitative approaches, sampling and data collection concepts.',
      ],
      [
        'Can you review thesis or dissertation chapters?',
        'Yes. Depending on the service, feedback can cover clarity, structure, academic language, consistency and referencing.',
      ],
      [
        'Do you support postgraduate research?',
        'Yes. We can discuss requirements for undergraduate, postgraduate and other research-level projects.',
      ],
    ]),
  }),

  // 7. Research proposal guidance
  'research-proposal-guidance': makeService({
    slug: 'research-proposal-guidance',
    title: 'Research Proposal Guidance',
    category: 'Research Support',
    seoTitle: 'Research Proposal Help & Guidance | Assignment Solution',
    seoDescription:
      'Develop a focused research proposal with guidance on research topics, problem statements, aims, objectives, questions and methodology.',
    hero: 'Understand how to develop a clear and focused research proposal',
    intro:
      'Get guidance on research topics, problem statements, research aims, objectives, questions, literature planning and methodology selection.',
    benefits: [
      'Research topic development',
      'Problem statement guidance',
      'Research aims and objectives',
      'Research question development',
      'Methodology and research design planning',
    ],
    keywords: [
      'research proposal help',
      'research proposal guidance',
      'research proposal support',
      'university research proposal',
      'research proposal structure',
    ],
    faqs: makeFaqs([
      [
        'What should a research proposal include?',
        'Requirements vary, but proposals commonly include a topic, background, research problem, aims, objectives, questions, literature context and methodology.',
      ],
      [
        'Can you help me choose a research topic?',
        'Yes. We can discuss your subject, interests and academic requirements to help narrow a broad area into a focused research topic.',
      ],
      [
        'Can you explain research aims and objectives?',
        'Yes. We can explain how aims describe the overall purpose and objectives identify the specific steps of a research project.',
      ],
      [
        'Can you help with methodology selection?',
        'We can explain qualitative, quantitative and mixed-method approaches and discuss how they relate to your research questions.',
      ],
      [
        'Can you review my research proposal draft?',
        'Yes. Feedback can cover clarity, structure, alignment between objectives and questions, and academic presentation.',
      ],
    ]),
  }),

  // 8. Academic proofreading
  'academic-proofreading': makeService({
    slug: 'academic-proofreading',
    title: 'Academic Proofreading',
    category: 'Proofreading and Editing',
    seoTitle: 'Academic Proofreading Services | Assignment Solution',
    seoDescription:
      'Improve grammar, spelling, punctuation, consistency and readability in your academic documents with professional proofreading support.',
    hero: 'Improve grammar, spelling and consistency in your academic writing',
    intro:
      'Get proofreading feedback on your own academic documents to improve grammar, punctuation, spelling, readability and consistency while preserving your original ideas.',
    benefits: [
      'Grammar and spelling checks',
      'Punctuation and consistency review',
      'Sentence clarity and readability feedback',
      'Academic language and presentation checks',
      'Preservation of your original ideas and meaning',
    ],
    keywords: [
      'academic proofreading',
      'academic proofreading services',
      'university proofreading',
      'essay proofreading',
      'dissertation proofreading',
    ],
    faqs: makeFaqs([
      [
        'What does academic proofreading include?',
        'Proofreading focuses on grammar, spelling, punctuation, sentence-level clarity and consistency in your academic document.',
      ],
      [
        'Can you proofread essays and dissertations?',
        'Yes. We can discuss proofreading requirements for essays, coursework, research papers, theses and dissertations.',
      ],
      [
        'Will proofreading change my original meaning?',
        'The aim is to improve language accuracy and readability while preserving your original ideas and intended meaning.',
      ],
      [
        'Do you check referencing?',
        'Referencing checks can be discussed as an additional requirement, depending on the document and requested style.',
      ],
      [
        'How do I submit a document for proofreading?',
        'Contact our team with your document type, word count, referencing style and required deadline.',
      ],
    ]),
  }),

  // 9. Academic editing
  'academic-editing': makeService({
    slug: 'academic-editing',
    title: 'Academic Editing',
    category: 'Proofreading and Editing',
    seoTitle: 'Academic Editing Services for Students | Assignment Solution',
    seoDescription:
      'Improve academic writing clarity, structure, coherence and presentation through editing feedback tailored to your document.',
    hero: 'Improve the clarity, structure and presentation of your academic work',
    intro:
      'Receive editorial feedback on your own writing, including sentence clarity, academic language, organisation, coherence and consistency.',
    benefits: [
      'Sentence clarity and language feedback',
      'Structure and coherence review',
      'Academic style and tone improvements',
      'Paragraph organisation feedback',
      'Formatting and consistency review',
    ],
    keywords: [
      'academic editing',
      'academic editing services',
      'university document editing',
      'essay editing support',
      'academic writing editing',
    ],
    faqs: makeFaqs([
      [
        'What is included in academic editing?',
        'Academic editing can cover clarity, sentence structure, coherence, academic tone, organisation and consistency.',
      ],
      [
        'What is the difference between proofreading and editing?',
        'Proofreading mainly checks language accuracy, while editing can also address clarity, flow, structure and consistency.',
      ],
      [
        'Can you edit research papers and dissertations?',
        'Yes. We can discuss editing requirements for essays, research papers, theses, dissertations and other academic documents.',
      ],
      [
        'Will editing preserve my writing style?',
        'The aim is to improve clarity and presentation while respecting your original ideas and intended voice.',
      ],
      [
        'How can I request academic editing?',
        'Send your document type, word count, requirements and deadline through our contact page.',
      ],
    ]),
  }),

  // 10. Referencing and formatting
  'referencing-formatting': makeService({
    slug: 'referencing-formatting',
    title: 'Referencing and Formatting',
    category: 'Academic Support',
    seoTitle: 'Academic Referencing & Formatting Help | Assignment Solution',
    seoDescription:
      'Get guidance on Harvard, APA, MLA and Chicago referencing, in-text citations, reference lists and academic document formatting.',
    hero: 'Understand academic referencing styles and improve document formatting',
    intro:
      'Get guidance on APA, Harvard, MLA, Chicago and other referencing conventions, together with feedback on document layout and formatting.',
    benefits: [
      'Referencing style guidance',
      'In-text citation consistency checks',
      'Reference list formatting feedback',
      'Academic document layout guidance',
      'Headings, tables and presentation review',
    ],
    keywords: [
      'academic referencing help',
      'Harvard referencing guidance',
      'APA referencing help',
      'academic formatting support',
      'citation and referencing help',
    ],
    faqs: makeFaqs([
      [
        'Which referencing styles can you support?',
        'Common styles include Harvard, APA, MLA and Chicago. Requirements depend on your university and department.',
      ],
      [
        'Can you explain in-text citations?',
        'Yes. We can explain how citations acknowledge sources and how their format varies between referencing styles.',
      ],
      [
        'Can you help format a reference list?',
        'Yes. Support can cover reference list organisation, formatting consistency and the information required for different source types.',
      ],
      [
        'Can you help with academic document formatting?',
        'Yes. We can discuss headings, spacing, page layout, tables and other presentation requirements.',
      ],
      [
        'Should I follow my university referencing guide?',
        'Yes. Your university or department guidance should take priority if it specifies particular referencing rules.',
      ],
    ]),
  }),

  // 11. Online tutoring
  'online-tutoring': makeService({
    slug: 'online-tutoring',
    title: 'Online Tutoring',
    category: 'Subject Support',
    seoTitle: 'Online Tutoring & University Subject Support | Assignment Solution',
    seoDescription:
      'Build subject knowledge through online tutoring, guided explanations, practice questions and personalised academic learning support.',
    hero: 'Understand challenging academic subjects through personalised online guidance',
    intro:
      'Build your understanding of difficult topics through guided explanations, practice questions and subject-focused learning sessions.',
    benefits: [
      'Subject-focused explanations',
      'Guided practice and worked examples',
      'Support with difficult academic concepts',
      'Flexible online learning',
      'Support across academic disciplines',
    ],
    keywords: [
      'online tutoring',
      'university subject tutoring',
      'academic tutoring',
      'online academic support',
      'subject learning support',
    ],
    faqs: makeFaqs([
      [
        'What subjects are available for online tutoring?',
        'Subject areas include business, accounting, computer science, engineering, healthcare, law, economics, psychology and more.',
      ],
      [
        'Are tutoring sessions conducted online?',
        'Yes. Contact our team to discuss available online arrangements and suitable session options.',
      ],
      [
        'Can I get help understanding difficult topics?',
        'Yes. Sessions can focus on explaining concepts, reviewing examples and practising relevant questions.',
      ],
      [
        'Can tutoring help me prepare for exams?',
        'Yes. Support can include revision planning, topic explanations, practice questions and exam preparation strategies.',
      ],
      [
        'How do I arrange a tutoring session?',
        'Share your subject, academic level, topics and availability so our team can discuss suitable arrangements.',
      ],
    ]),
  }),

  // 12. Personal statement and CV editing
  'personal-statement-cv-editing': makeService({
    slug: 'personal-statement-cv-editing',
    title: 'Personal Statement and CV Editing',
    category: 'Career Support',
    seoTitle: 'Personal Statement & CV Editing | Assignment Solution',
    seoDescription:
      'Improve your personal statement and CV with feedback on structure, grammar, clarity, readability and professional presentation.',
    hero: 'Improve the clarity and professional presentation of your application documents',
    intro:
      'Get feedback on your own personal statement or CV, including language, structure, readability and presentation. Our aim is to help you communicate your own experience and achievements clearly.',
    benefits: [
      'Personal statement proofreading',
      'CV structure and formatting feedback',
      'Grammar and language improvements',
      'Clear presentation of your own experience',
      'Application document consistency checks',
    ],
    keywords: [
      'personal statement editing',
      'CV editing',
      'personal statement proofreading',
      'university application support',
      'professional CV editing',
    ],
    faqs: makeFaqs([
      [
        'Can you edit a university personal statement?',
        'Yes. Feedback can cover clarity, structure, grammar, readability and how effectively your own experience is presented.',
      ],
      [
        'Can you help improve my CV?',
        'Yes. We can review formatting, organisation, language and the presentation of your skills and experience.',
      ],
      [
        'Will my personal statement remain authentic?',
        'The editing process aims to preserve your own experiences, ideas and voice while improving clarity and presentation.',
      ],
      [
        'Can you check grammar and spelling?',
        'Yes. Language checks can cover grammar, punctuation, spelling and consistency.',
      ],
      [
        'What should I provide?',
        'Share your current document, application requirements, target role or course and deadline.',
      ],
    ]),
  }),

  // 13. Thesis editing
  'thesis-editing': makeService({
    slug: 'thesis-editing',
    title: 'Thesis Editing and Proofreading',
    category: 'Research Support',
    seoTitle: 'Thesis Editing & Proofreading Services | Assignment Solution',
    seoDescription:
      'Improve your independently written thesis with feedback on academic language, clarity, chapter consistency, formatting and references.',
    hero: 'Make your own thesis clearer, more consistent and easier to follow',
    intro:
      'Get language, formatting, consistency and presentation feedback on thesis chapters you have written yourself. Support focuses on improving clarity while preserving your research and original contribution.',
    benefits: [
      'Grammar and academic language proofreading',
      'Chapter consistency checks',
      'Formatting and reference consistency',
      'Feedback on clarity and organisation',
      'Academic presentation review',
    ],
    keywords: [
      'thesis editing',
      'thesis proofreading',
      'thesis editing services',
      'academic thesis editing',
      'thesis language editing',
    ],
    faqs: makeFaqs([
      [
        'What does thesis editing include?',
        'It can include language editing, proofreading, chapter consistency checks, formatting feedback and reference checks.',
      ],
      [
        'Can you edit individual thesis chapters?',
        'Yes. You can discuss feedback on individual chapters or a complete thesis document.',
      ],
      [
        'Do you check academic language?',
        'Yes. Feedback can focus on grammar, sentence clarity, readability and academic tone.',
      ],
      [
        'Will editing change my research findings?',
        'Editing focuses on presentation and clarity. Your research, findings and original contribution remain your own.',
      ],
      [
        'What information is needed for a quote?',
        'Share your word count, subject, document sections, editing requirements and deadline.',
      ],
    ]),
  }),

  // 14. Dissertation editing
  'dissertation-editing': makeService({
    slug: 'dissertation-editing',
    title: 'Dissertation Editing',
    category: 'Research Support',
    seoTitle: 'Dissertation Editing & Proofreading | Assignment Solution',
    seoDescription:
      'Improve your independently written dissertation with language, structure, formatting, consistency and academic presentation feedback.',
    hero: 'Improve the presentation of your independently written dissertation',
    intro:
      'Improve your dissertation through proofreading, language feedback, formatting checks and clarity reviews. Our support is focused on the presentation of research that you have developed yourself.',
    benefits: [
      'Chapter consistency checks',
      'Language and readability feedback',
      'Academic tone and clarity review',
      'Formatting and presentation review',
      'Referencing consistency checks',
    ],
    keywords: [
      'dissertation editing',
      'dissertation proofreading',
      'dissertation editing services',
      'academic dissertation editing',
      'dissertation language editing',
    ],
    faqs: makeFaqs([
      [
        'What does dissertation editing cover?',
        'It can cover grammar, language clarity, academic tone, chapter consistency, formatting and referencing.',
      ],
      [
        'Can you review dissertation chapters separately?',
        'Yes. We can discuss editing individual chapters or reviewing a complete dissertation.',
      ],
      [
        'Can you check dissertation formatting?',
        'Yes. We can review document layout, headings, tables, spacing and consistency with your formatting requirements.',
      ],
      [
        'Can you check citations and references?',
        'Referencing checks can be included depending on your requested style and document requirements.',
      ],
      [
        'How do I request dissertation editing?',
        'Share your word count, subject, university requirements, document and deadline.',
      ],
    ]),
  }),

  // 15. Research methodology
  'research-methodology-guidance': makeService({
    slug: 'research-methodology-guidance',
    title: 'Research Methodology Guidance',
    category: 'Research Support',
    seoTitle: 'Research Methodology Help & Guidance | Assignment Solution',
    seoDescription:
      'Understand research design, qualitative and quantitative methods, sampling, data collection and analysis through methodology guidance.',
    hero: 'Understand research methods and make informed methodological choices',
    intro:
      'Learn about research questions, qualitative and quantitative approaches, sampling, data collection and research design. Develop a clearer understanding of how methodological choices relate to your research objectives.',
    benefits: [
      'Research design explanations',
      'Qualitative and quantitative methods guidance',
      'Sampling techniques and concepts',
      'Data collection approaches',
      'Research methodology structure feedback',
    ],
    keywords: [
      'research methodology help',
      'research methods guidance',
      'research design support',
      'qualitative research guidance',
      'quantitative research guidance',
    ],
    faqs: makeFaqs([
      [
        'What is included in research methodology guidance?',
        'It can cover research design, research approaches, sampling, data collection methods and the relationship between methods and research questions.',
      ],
      [
        'Can you explain qualitative and quantitative research?',
        'Yes. We can explain their differences, common methods, data types and typical applications.',
      ],
      [
        'Can you help me understand sampling techniques?',
        'Yes. Guidance can cover probability and non-probability sampling and the considerations involved in selecting a sample.',
      ],
      [
        'Can you explain data collection methods?',
        'Yes. Topics can include surveys, interviews, observations, experiments and secondary data.',
      ],
      [
        'Can you review my methodology chapter?',
        'Yes. Feedback can cover structure, clarity, consistency and alignment with your research objectives.',
      ],
    ]),
  }),

  // 16. Academic writing coaching
  'academic-writing-coaching': makeService({
    slug: 'academic-writing-coaching',
    title: 'Academic Writing Coaching',
    category: 'Learning Support',
    seoTitle: 'Academic Writing Coaching & Support | Assignment Solution',
    seoDescription:
      'Develop academic writing skills through guidance on planning, paragraph structure, critical analysis, source evaluation and academic style.',
    hero: 'Build stronger academic writing skills with practical guidance',
    intro:
      'Develop your writing skills through support with planning, paragraph structure, argument development, source evaluation and academic style.',
    benefits: [
      'Essay planning and outlining techniques',
      'Argument and paragraph development',
      'Critical analysis and academic reasoning',
      'Source evaluation and integration',
      'Academic writing skills practice',
    ],
    keywords: [
      'academic writing support',
      'academic writing coaching',
      'academic writing skills',
      'university writing guidance',
      'academic writing improvement',
    ],
    faqs: makeFaqs([
      [
        'What is academic writing coaching?',
        'It is structured guidance designed to help students develop clearer, more organised and more effective academic writing skills.',
      ],
      [
        'Can you help improve my academic writing style?',
        'Yes. Guidance can cover formal language, sentence clarity, paragraph structure and academic tone.',
      ],
      [
        'Can you explain critical analysis?',
        'Yes. We can explain how to evaluate evidence, compare viewpoints and develop reasoned academic arguments.',
      ],
      [
        'Is academic writing coaching suitable for university students?',
        'Yes. Support can be discussed for different academic levels and subject areas.',
      ],
      [
        'How do I get started?',
        'Share your academic level, subject, writing goals and any examples of work you would like to discuss.',
      ],
    ]),
  }),

  // 17. Study skills
  'study-skills-support': makeService({
    slug: 'study-skills-support',
    title: 'Study Skills Support',
    category: 'Learning Support',
    seoTitle: 'Study Skills Support & Learning Strategies | Assignment Solution',
    seoDescription:
      'Improve your study routine with guidance on time management, revision planning, note-taking, reading strategies and independent learning.',
    hero: 'Develop better study habits and more effective learning strategies',
    intro:
      'Build practical skills in time management, revision planning, note-taking, reading strategies and independent learning to support your academic progress.',
    benefits: [
      'Study planning and time management',
      'Effective revision techniques',
      'Note-taking and reading strategies',
      'Organisation of academic workload',
      'Independent learning development',
    ],
    keywords: [
      'study skills support',
      'study planning help',
      'university study skills',
      'revision planning support',
      'academic time management',
    ],
    faqs: makeFaqs([
      [
        'What study skills can I develop?',
        'Support can cover time management, revision planning, note-taking, academic reading and organising your workload.',
      ],
      [
        'Can you help me create a study timetable?',
        'Yes. We can discuss your subjects, available study time and deadlines to help you plan a realistic routine.',
      ],
      [
        'Can you suggest revision techniques?',
        'We can explain approaches such as active recall, spaced revision, practice questions and topic summaries.',
      ],
      [
        'Can study skills support help with university workload?',
        'Yes. Planning and organisation strategies can help you manage reading, coursework, revision and other academic responsibilities.',
      ],
      [
        'How can I request study skills support?',
        'Contact our team with your academic level, current challenges and learning goals.',
      ],
    ]),
  }),

  // 18. English language tutoring
  'english-language-tutoring': makeService({
    slug: 'english-language-tutoring',
    title: 'English Language Tutoring',
    category: 'Tutoring',
    seoTitle: 'English Language Tutoring & Learning Support | Assignment Solution',
    seoDescription:
      'Develop English grammar, vocabulary, reading comprehension and writing confidence through structured language learning and guided practice.',
    hero: 'Improve your English through structured language learning',
    intro:
      'Develop English grammar, vocabulary, reading comprehension and writing confidence through guided learning and practice.',
    benefits: [
      'Grammar and vocabulary practice',
      'Reading comprehension development',
      'Writing and sentence construction',
      'Structured language learning support',
      'Guided practice and explanations',
    ],
    keywords: [
      'English language tutoring',
      'English learning support',
      'online English tutoring',
      'English grammar practice',
      'academic English support',
    ],
    faqs: makeFaqs([
      [
        'What does English language tutoring cover?',
        'Lessons can cover grammar, vocabulary, reading, writing, sentence construction and general language development.',
      ],
      [
        'Is online English tutoring available?',
        'Contact our team to discuss online arrangements and current availability.',
      ],
      [
        'Can you help with academic English?',
        'Yes. Support can focus on academic vocabulary, sentence clarity, formal writing and reading comprehension.',
      ],
      [
        'Can beginners receive English language support?',
        'We can discuss your current English level and learning goals to identify suitable support.',
      ],
      [
        'How do I arrange English tutoring?',
        'Share your current level, learning objectives and preferred schedule with our team.',
      ],
    ]),
  }),

  // 19. Personal statement editing
  'personal-statement-editing': makeService({
    slug: 'personal-statement-editing',
    title: 'Personal Statement Editing',
    category: 'Career Support',
    seoTitle: 'Personal Statement Editing & Proofreading | Assignment Solution',
    seoDescription:
      'Improve your university personal statement with feedback on grammar, structure, clarity, readability and the presentation of your experience.',
    hero: 'Present your own experience clearly and confidently',
    intro:
      'Receive feedback on the clarity, grammar, structure and readability of a personal statement you have written yourself. Improve how you communicate your motivations, experience and goals.',
    benefits: [
      'Grammar and language review',
      'Structure and clarity feedback',
      'Readability and consistency checks',
      'Preservation of your authentic voice',
      'Presentation of experience and motivation',
    ],
    keywords: [
      'personal statement editing',
      'personal statement proofreading',
      'university personal statement help',
      'personal statement review',
      'personal statement writing feedback',
    ],
    faqs: makeFaqs([
      [
        'What does personal statement editing include?',
        'It can include grammar, structure, readability, clarity and feedback on how effectively your own experience is presented.',
      ],
      [
        'Can you review a university application statement?',
        'Yes. We can discuss feedback based on the course and application requirements you provide.',
      ],
      [
        'Will my personal statement remain in my own voice?',
        'The aim is to preserve your authentic experiences and voice while improving clarity and presentation.',
      ],
      [
        'Can you check grammar and spelling?',
        'Yes. Proofreading can cover grammar, punctuation, spelling and language consistency.',
      ],
      [
        'What should I send for a review?',
        'Share your current statement, target course, application instructions and deadline.',
      ],
    ]),
  }),

  // 20. CV editing
  'cv-editing': makeService({
    slug: 'cv-editing',
    title: 'CV Editing',
    category: 'Career Support',
    seoTitle: 'CV Editing & Proofreading Services | Assignment Solution',
    seoDescription:
      'Improve your CV with feedback on layout, grammar, readability, consistency and the professional presentation of your skills and experience.',
    hero: 'Make your CV clearer, more consistent and professional',
    intro:
      'Improve the presentation of your own CV with feedback on formatting, readability, grammar and the organisation of your experience.',
    benefits: [
      'CV layout and formatting feedback',
      'Grammar and consistency checks',
      'Clear presentation of skills and experience',
      'Professional language and readability',
      'Document structure and organisation',
    ],
    keywords: [
      'CV editing',
      'CV proofreading',
      'professional CV editing',
      'CV formatting help',
      'CV review services',
    ],
    faqs: makeFaqs([
      [
        'What does CV editing include?',
        'It can include layout, formatting, grammar, readability, consistency and feedback on the presentation of your experience.',
      ],
      [
        'Can you review a graduate CV?',
        'Yes. We can discuss CV feedback for graduates, students and experienced professionals.',
      ],
      [
        'Can you help improve CV formatting?',
        'Yes. We can review layout, headings, spacing, section organisation and consistency.',
      ],
      [
        'Will editing change my work experience?',
        'The aim is to present your actual skills and experience more clearly without inventing qualifications or achievements.',
      ],
      [
        'How do I request a CV review?',
        'Send your current CV, target role or industry and any specific requirements through our contact page.',
      ],
    ]),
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
