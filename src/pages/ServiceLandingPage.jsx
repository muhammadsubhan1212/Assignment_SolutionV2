import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ArrowUpRight } from 'lucide-react'

import Seo from '../components/Seo'
import Accordion from '../components/Accordion'
import { getServiceBySlug, allServiceEntries } from '../data/servicesContent'
import { img, servicePhotos } from '../data/images'

const categoryRelated = {
  'Assignment Support': [
    'Writing Support',
    'Research Support',
    'Academic Support',
  ],
  'Writing Support': [
    'Assignment Support',
    'Proofreading and Editing',
    'Research Support',
  ],
  'Research Support': [
    'Proofreading and Editing',
    'Academic Support',
    'Writing Support',
  ],
  'Proofreading and Editing': [
    'Research Support',
    'Writing Support',
    'Career Support',
  ],
  'Academic Support': [
    'Assignment Support',
    'Research Support',
    'Proofreading and Editing',
  ],
  'Subject Support': [
    'Learning Support',
    'Tutoring',
    'Assignment Support',
  ],
  'Career Support': [
    'Proofreading and Editing',
    'Writing Support',
    'Learning Support',
  ],
  'Learning Support': [
    'Subject Support',
    'Tutoring',
    'Writing Support',
  ],
  Tutoring: [
    'Subject Support',
    'Learning Support',
    'Assignment Support',
  ],
}

const serviceContent = {
  'assignment-help': {
    sectionTitle: 'Comprehensive University Assignment Support',
    sectionDescription:
      'University assignments require a clear understanding of assessment instructions, subject concepts, research and academic presentation. Explore support designed around your course requirements.',
    approach: [
      {
        title: 'Understand the Brief',
        description:
          'Review assignment instructions, learning outcomes and marking criteria to understand what your assessment requires.',
      },
      {
        title: 'Plan Your Approach',
        description:
          'Identify relevant concepts, academic sources and a logical structure for developing your own work.',
      },
      {
        title: 'Review and Improve',
        description:
          'Use constructive feedback to improve clarity, organisation, referencing and academic presentation.',
      },
    ],
  },

  'essay-guidance': {
    sectionTitle: 'Academic Essay Planning and Writing Skills',
    sectionDescription:
      'Strong academic essays communicate a clear argument supported by relevant evidence. Develop your understanding of essay structure, critical analysis and academic writing conventions.',
    approach: [
      {
        title: 'Interpret the Question',
        description:
          'Identify the main instruction, topic boundaries and expectations within your essay question.',
      },
      {
        title: 'Develop an Argument',
        description:
          'Organise your ideas, evaluate academic sources and build a logical argument supported by evidence.',
      },
      {
        title: 'Improve Your Essay',
        description:
          'Review paragraph flow, academic expression, referencing and the connection between your ideas.',
      },
    ],
  },

  'coursework-guidance': {
    sectionTitle: 'Guidance for University Coursework',
    sectionDescription:
      'Coursework can involve reports, written assessments, practical tasks and research activities. Understand the requirements and organise your approach effectively.',
    approach: [
      {
        title: 'Review Requirements',
        description:
          'Understand the coursework brief, assessment objectives and expected submission format.',
      },
      {
        title: 'Organise Your Work',
        description:
          'Plan research, identify relevant subject concepts and organise the different parts of your coursework.',
      },
      {
        title: 'Check Your Progress',
        description:
          'Review your work for clarity, structure, consistency and alignment with the assessment requirements.',
      },
    ],
  },

  'case-study-guidance': {
    sectionTitle: 'Develop Better Case Study Analysis',
    sectionDescription:
      'Case study work requires more than describing a situation. Understand how to identify key issues, apply relevant theories and develop evidence-based analysis.',
    approach: [
      {
        title: 'Analyse the Scenario',
        description:
          'Identify the central problems, important facts and stakeholders within the case.',
      },
      {
        title: 'Apply Relevant Concepts',
        description:
          'Connect the scenario to academic theories, frameworks and subject knowledge.',
      },
      {
        title: 'Develop Recommendations',
        description:
          'Evaluate possible solutions and organise justified conclusions based on your analysis.',
      },
    ],
  },

  'research-paper-guidance': {
    sectionTitle: 'Research Paper Structure and Development',
    sectionDescription:
      'Academic research papers require focused questions, credible sources, critical evaluation and a clear structure. Develop your understanding of each stage of the research process.',
    approach: [
      {
        title: 'Define Your Research',
        description:
          'Identify a focused research topic, establish relevant questions and clarify the scope of your paper.',
      },
      {
        title: 'Evaluate Sources',
        description:
          'Explore academic literature, assess source credibility and organise relevant research evidence.',
      },
      {
        title: 'Organise Your Paper',
        description:
          'Develop a logical structure and review the presentation of your arguments and supporting evidence.',
      },
    ],
  },

  'thesis-dissertation-guidance': {
    sectionTitle: 'Thesis and Dissertation Research Guidance',
    sectionDescription:
      'Thesis and dissertation projects involve multiple connected research stages. Understand how research questions, literature reviews, methodology and findings fit together.',
    approach: [
      {
        title: 'Plan Your Research',
        description:
          'Clarify your research topic, questions, aims and objectives before developing your research plan.',
      },
      {
        title: 'Understand the Methodology',
        description:
          'Explore suitable research approaches, data collection methods and analytical considerations.',
      },
      {
        title: 'Review Your Chapters',
        description:
          'Improve chapter organisation, academic clarity, consistency and referencing in your own research.',
      },
    ],
  },

  'research-proposal-guidance': {
    sectionTitle: 'Research Proposal Planning and Structure',
    sectionDescription:
      'A focused research proposal explains what you intend to investigate and how you plan to approach it. Develop a clear connection between your research problem, objectives and methodology.',
    approach: [
      {
        title: 'Choose a Research Topic',
        description:
          'Narrow your research interests into a focused and academically relevant topic.',
      },
      {
        title: 'Develop Research Questions',
        description:
          'Connect your problem statement with clear research aims, objectives and questions.',
      },
      {
        title: 'Plan the Methodology',
        description:
          'Understand research design options and identify methods that align with your objectives.',
      },
    ],
  },

  'academic-proofreading': {
    sectionTitle: 'Academic Proofreading for Clearer Writing',
    sectionDescription:
      'Proofreading helps identify language errors and inconsistencies that can affect the presentation of academic documents. Improve the accuracy and readability of your own writing.',
    approach: [
      {
        title: 'Review the Document',
        description:
          'Examine your document for spelling, grammar, punctuation and language consistency.',
      },
      {
        title: 'Check Readability',
        description:
          'Identify unclear sentences and areas where the writing can be easier to follow.',
      },
      {
        title: 'Preserve Your Meaning',
        description:
          'Improve language accuracy while retaining your original ideas and intended meaning.',
      },
    ],
  },

  'academic-editing': {
    sectionTitle: 'Improve Academic Writing and Presentation',
    sectionDescription:
      'Academic editing focuses on the clarity, flow, structure and consistency of your writing. Develop a more coherent document while preserving your original ideas.',
    approach: [
      {
        title: 'Assess Structure',
        description:
          'Review paragraph organisation, section flow and the connection between ideas.',
      },
      {
        title: 'Improve Clarity',
        description:
          'Identify unclear sentences, repetitive language and opportunities to improve academic expression.',
      },
      {
        title: 'Check Consistency',
        description:
          'Review terminology, formatting, tone and presentation throughout the document.',
      },
    ],
  },

  'referencing-formatting': {
    sectionTitle: 'Academic Referencing and Document Formatting',
    sectionDescription:
      'Accurate citations and consistent formatting help present academic work professionally. Understand referencing conventions and improve the organisation of your document.',
    approach: [
      {
        title: 'Identify the Required Style',
        description:
          'Confirm whether your institution requires Harvard, APA, MLA, Chicago or another referencing format.',
      },
      {
        title: 'Review Citations',
        description:
          'Check the consistency of in-text citations and the information included in reference entries.',
      },
      {
        title: 'Improve Formatting',
        description:
          'Review headings, spacing, tables, page layout and other document presentation requirements.',
      },
    ],
  },

  'online-tutoring': {
    sectionTitle: 'Online Subject Learning and Academic Practice',
    sectionDescription:
      'Build subject knowledge through structured explanations, guided practice and discussion of challenging academic topics.',
    approach: [
      {
        title: 'Identify Learning Goals',
        description:
          'Discuss the subject areas and concepts you want to understand more confidently.',
      },
      {
        title: 'Explore Key Concepts',
        description:
          'Work through explanations, examples and subject-focused learning materials.',
      },
      {
        title: 'Practise Your Knowledge',
        description:
          'Use practice questions and revision activities to strengthen your understanding.',
      },
    ],
  },

  'personal-statement-cv-editing': {
    sectionTitle: 'Improve Your Personal Statement and CV',
    sectionDescription:
      'Application documents should communicate your experience, skills and motivation clearly. Improve the structure and presentation of your own personal statement and CV.',
    approach: [
      {
        title: 'Review Your Documents',
        description:
          'Identify areas where structure, language or presentation can be improved.',
      },
      {
        title: 'Improve Your Message',
        description:
          'Strengthen clarity and organisation while preserving your genuine experience and achievements.',
      },
      {
        title: 'Check Presentation',
        description:
          'Review consistency, grammar, formatting and readability before submitting your application.',
      },
    ],
  },

  'thesis-editing': {
    sectionTitle: 'Thesis Editing and Language Review',
    sectionDescription:
      'A well-presented thesis should communicate research clearly and consistently. Improve the language, structure and formatting of chapters you have written yourself.',
    approach: [
      {
        title: 'Review Thesis Chapters',
        description:
          'Identify language issues, inconsistent terminology and areas that need clearer presentation.',
      },
      {
        title: 'Improve Academic Clarity',
        description:
          'Review sentence structure, paragraph flow and academic expression.',
      },
      {
        title: 'Check Consistency',
        description:
          'Review chapter formatting, references and document presentation.',
      },
    ],
  },

  'dissertation-editing': {
    sectionTitle: 'Dissertation Editing and Proofreading',
    sectionDescription:
      'Improve the presentation of your independently written dissertation through language feedback, chapter consistency checks and formatting review.',
    approach: [
      {
        title: 'Review the Document',
        description:
          'Assess language accuracy, structure and consistency across dissertation chapters.',
      },
      {
        title: 'Improve Readability',
        description:
          'Identify opportunities to improve academic expression, clarity and paragraph flow.',
      },
      {
        title: 'Check Final Presentation',
        description:
          'Review formatting, referencing consistency and overall document organisation.',
      },
    ],
  },

  'research-methodology-guidance': {
    sectionTitle: 'Understand Research Methodology and Design',
    sectionDescription:
      'Research methodology explains how a study is designed and conducted. Understand the relationship between research questions, data collection and analytical methods.',
    approach: [
      {
        title: 'Understand Research Design',
        description:
          'Explore how research questions influence the choice of a research approach and design.',
      },
      {
        title: 'Compare Methods',
        description:
          'Understand qualitative, quantitative and mixed-method approaches, including their applications.',
      },
      {
        title: 'Plan Data Collection',
        description:
          'Explore sampling, data collection techniques and the considerations involved in research analysis.',
      },
    ],
  },

  'academic-writing-coaching': {
    sectionTitle: 'Develop Stronger Academic Writing Skills',
    sectionDescription:
      'Improve your ability to communicate ideas through structured academic writing, logical arguments, source evaluation and clear paragraph development.',
    approach: [
      {
        title: 'Understand Writing Structure',
        description:
          'Explore how introductions, paragraphs and conclusions contribute to an organised academic document.',
      },
      {
        title: 'Build Strong Arguments',
        description:
          'Practise evaluating evidence, comparing viewpoints and developing reasoned arguments.',
      },
      {
        title: 'Improve Academic Style',
        description:
          'Develop clearer sentences, appropriate academic language and consistent writing conventions.',
      },
    ],
  },

  'study-skills-support': {
    sectionTitle: 'Build Better Study and Revision Habits',
    sectionDescription:
      'Effective study strategies can help you organise your academic workload, prepare for assessments and develop more independent learning habits.',
    approach: [
      {
        title: 'Organise Your Schedule',
        description:
          'Identify priorities, deadlines and available study time to create a manageable plan.',
      },
      {
        title: 'Use Effective Techniques',
        description:
          'Explore active recall, spaced revision, note-taking and academic reading strategies.',
      },
      {
        title: 'Review Your Progress',
        description:
          'Evaluate your study routine and adjust your approach based on learning goals and progress.',
      },
    ],
  },

  'english-language-tutoring': {
    sectionTitle: 'English Language Learning and Practice',
    sectionDescription:
      'Develop English language skills through guided grammar explanations, vocabulary development, reading practice and writing exercises.',
    approach: [
      {
        title: 'Assess Learning Needs',
        description:
          'Identify your current language level and the skills you want to improve.',
      },
      {
        title: 'Practise Language Skills',
        description:
          'Explore grammar, vocabulary, sentence construction and reading comprehension.',
      },
      {
        title: 'Build Confidence',
        description:
          'Use guided exercises and feedback to strengthen your English communication skills.',
      },
    ],
  },

  'personal-statement-editing': {
    sectionTitle: 'Personal Statement Editing and Review',
    sectionDescription:
      'Present your own academic interests, experiences and motivations more clearly through structured editing and constructive feedback.',
    approach: [
      {
        title: 'Review Your Statement',
        description:
          'Assess the structure, clarity and organisation of your personal statement.',
      },
      {
        title: 'Improve Language',
        description:
          'Review grammar, sentence flow, readability and consistency.',
      },
      {
        title: 'Preserve Your Voice',
        description:
          'Improve presentation while retaining your genuine experiences and personal perspective.',
      },
    ],
  },

  'cv-editing': {
    sectionTitle: 'Professional CV Editing and Presentation',
    sectionDescription:
      'A clear CV makes it easier for readers to understand your qualifications, experience and skills. Improve the organisation and presentation of your own CV.',
    approach: [
      {
        title: 'Review CV Structure',
        description:
          'Assess section organisation, layout and the presentation of your professional experience.',
      },
      {
        title: 'Improve Clarity',
        description:
          'Review grammar, readability, consistency and professional language.',
      },
      {
        title: 'Check Formatting',
        description:
          'Improve headings, spacing, document structure and overall presentation.',
      },
    ],
  },
}

const defaultApproach = [
  {
    title: 'Understand',
    description:
      'Review your subject, instructions and academic requirements to identify the areas where guidance is needed.',
  },
  {
    title: 'Develop',
    description:
      'Explore relevant concepts, research methods, sources and academic conventions.',
  },
  {
    title: 'Improve',
    description:
      'Use explanations and constructive feedback to strengthen your own work and academic skills.',
  },
]

export default function ServiceLandingPage() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) {
    return (
      <>
        <Seo
          title="Service Not Found | Assignment Solution"
          description="Explore our assignment support, research guidance, proofreading and editing services."
          path={`/${slug || ''}`}
          noIndex={true}
        />

        <section className="mx-auto max-w-6xl px-5 pb-32 pt-44 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-wider text-brass-600">
            Not found
          </p>

          <h1 className="mt-2 font-heading text-3xl font-extrabold text-ink-950">
            This service doesn't exist
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-ink-600">
            Browse our services to find guidance relevant to your subject
            and requirements.
          </p>

          <Link
            to="/services"
            className="mt-7 inline-flex rounded-full bg-ink-950 px-6 py-3 text-sm font-medium text-white hover:bg-ink-800"
          >
            Explore our services
          </Link>
        </section>
      </>
    )
  }

  const relatedCategories = categoryRelated[service.category] || []

  const related = allServiceEntries
    .filter(
      (item) =>
        item.slug !== service.slug &&
        (item.category === service.category ||
          relatedCategories.includes(item.category))
    )
    .slice(0, 3)

  const serviceKeywords = Array.isArray(service.keywords)
    ? service.keywords.join(', ')
    : ''

  const pageContent = serviceContent[service.slug] || {
    sectionTitle: `${service.title} and Academic Support`,
    sectionDescription: service.intro,
    approach: defaultApproach,
  }

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/${service.slug}`}
        keywords={serviceKeywords}
      />

      {/* Hero */}
      <section className="border-b border-mist-200">
        <div className="grid lg:grid-cols-2">
          <div className="relative overflow-hidden bg-ink-950">
            <img
              src={img.studentWriting}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />

            <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950/90 to-ink-900/70" />

            <div className="relative px-5 pb-16 pt-32 sm:px-8 sm:pt-36 md:px-10 lg:pb-20">
              <p className="mb-4 text-xs font-medium text-white/50">
                <Link to="/services" className="hover:text-white">
                  Our Services
                </Link>

                <span className="mx-2">/</span>

                <span className="text-white/80">{service.title}</span>
              </p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="max-w-[16ch] font-heading text-[2.1rem] font-extrabold leading-tight tracking-tight text-white md:text-[2.6rem]"
              >
                {service.hero}
              </motion.h1>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/70">
                {service.intro}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center rounded-full bg-brass-400 px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-brass-300"
                >
                  Discuss your requirements
                </Link>

                <Link
                  to="/subjects"
                  className="inline-flex items-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Explore subjects
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center bg-mist-50 px-6 py-14 sm:px-10 lg:px-12">
            <div className="mx-auto max-w-md">
              <span className="text-xs font-bold uppercase tracking-widest text-brass-600">
                {service.category}
              </span>

              <h2 className="mt-4 font-heading text-2xl font-bold text-ink-950">
                What you can get support with
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                {service.intro}
              </p>

              <ul className="mt-7 space-y-4">
                {service.benefits.slice(0, 3).map((benefit) => (
                  <li key={benefit} className="flex gap-3">
                    <Check className="h-5 w-5 shrink-0 text-brass-600" />
                    <span className="text-sm text-ink-700">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Service benefits */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brass-600">
            What this service covers
          </p>

          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
            {pageContent.sectionTitle}
          </h2>

          <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
            {pageContent.sectionDescription}
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {service.benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex gap-3 border border-mist-200 bg-mist-50/60 p-6"
            >
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-brass-600" />

              <span className="text-sm leading-relaxed text-ink-700">
                {benefit}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Service-specific approach */}
      <section className="border-y border-mist-200 bg-mist-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-semibold text-ink-950 sm:text-3xl">
              A structured approach to {service.title.toLowerCase()}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              Explore the main stages involved in understanding your
              requirements, developing your knowledge and improving
              the presentation of your own academic work.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {pageContent.approach.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-mist-200 bg-white p-6"
              >
                <h3 className="font-heading text-lg font-semibold text-ink-950">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services and FAQ */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {related.length > 0 && (
            <div>
              <h2 className="mb-6 font-heading text-xl font-semibold text-ink-950">
                Related academic services
              </h2>

              <div className="space-y-3">
                {related.map((item, index) => {
                  const photo =
                    servicePhotos[index % servicePhotos.length]

                  return (
                    <Link
                      key={item.slug}
                      to={`/${item.slug}`}
                      className="group flex items-center gap-4 rounded-2xl border border-mist-200 bg-white p-3 pr-5 transition-all hover:border-mist-300 hover:bg-mist-50"
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden bg-ink-900">
                        <img
                          src={photo.src}
                          alt=""
                          loading="lazy"
                          className="img-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-ink-950">
                          {item.title}
                        </h3>

                        <p className="mt-1 line-clamp-1 text-xs text-ink-600">
                          {item.hero}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={16}
                        className="shrink-0 text-ink-300 transition-colors group-hover:text-brass-600"
                      />
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

          <div>
            <h2 className="mb-4 font-heading text-xl font-semibold text-ink-950">
              Frequently asked questions about {service.title.toLowerCase()}
            </h2>

            <Accordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-ink-950 px-5 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Need support with {service.title.toLowerCase()}?
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Tell us about your subject, academic level and requirements.
            Our team can discuss the available guidance and support
            relevant to your needs.
          </p>

          <Link
            to="/contact-us"
            className="mt-8 inline-flex rounded-full bg-brass-400 px-7 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-brass-300"
          >
            Contact our team
          </Link>
        </div>
      </section>
    </>
  )
}
