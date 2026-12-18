import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Calculator,
  Code2,
  Cog,
  HeartPulse,
  Scale,
  Megaphone,
  TrendingUp,
  Brain,
  GraduationCap,
  BarChart3,
  FlaskConical,
} from 'lucide-react'

import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { img } from '../data/images'

const subjects = [
  {
    name: 'Business & Management',
    slug: 'business-management',
    icon: BriefcaseBusiness,
    description:
      'Academic guidance for business management, leadership, organisational behaviour, and strategic management topics.',
  },
  {
    name: 'Accounting & Finance',
    slug: 'accounting-finance',
    icon: Calculator,
    description:
      'Support with accounting principles, financial reporting, auditing, budgeting, and financial analysis.',
  },
  {
    name: 'Computer Science & IT',
    slug: 'computer-science-it',
    icon: Code2,
    description:
      'Guidance across programming, databases, software engineering, networking, cybersecurity, and IT concepts.',
  },
  {
    name: 'Engineering',
    slug: 'engineering',
    icon: Cog,
    description:
      'Academic support for engineering concepts, technical reports, calculations, and engineering research.',
  },
  {
    name: 'Nursing & Healthcare',
    slug: 'nursing-healthcare',
    icon: HeartPulse,
    description:
      'Study guidance covering nursing theories, healthcare management, clinical topics, and evidence-based practice.',
  },
  {
    name: 'Law & Legal Studies',
    slug: 'law-legal-studies',
    icon: Scale,
    description:
      'Support with legal research, case analysis, legal concepts, and academic writing in law.',
  },
  {
    name: 'Marketing & Human Resources',
    slug: 'marketing-human-resources',
    icon: Megaphone,
    description:
      'Guidance covering marketing strategy, consumer behaviour, digital marketing, and human resource management.',
  },
  {
    name: 'Economics',
    slug: 'economics',
    icon: TrendingUp,
    description:
      'Academic guidance for microeconomics, macroeconomics, economic analysis, and related research.',
  },
  {
    name: 'Psychology & Social Sciences',
    slug: 'psychology-social-sciences',
    icon: Brain,
    description:
      'Support with psychology concepts, social research, human behaviour, and social science topics.',
  },
  {
    name: 'Education',
    slug: 'education',
    icon: GraduationCap,
    description:
      'Guidance covering educational theories, teaching methods, curriculum development, and education research.',
  },
  {
    name: 'Data Science & Statistics',
    slug: 'data-science-statistics',
    icon: BarChart3,
    description:
      'Support with statistical methods, data analysis, research interpretation, and data science concepts.',
  },
  {
    name: 'Science & Mathematics',
    slug: 'science-mathematics',
    icon: FlaskConical,
    description:
      'Academic guidance across mathematics, scientific principles, calculations, and research topics.',
  },
]

export default function SubjectsPage() {
  return (
    <>
      <Seo
        title="Academic Subjects & Assignment Support | Assignment Solution"
        description="Explore academic support across Business, Accounting, Computer Science, Engineering, Nursing, Law, Psychology, Economics, and other subject areas."
        keywords="academic subjects, assignment support, business assignment help, accounting support, computer science assignment support, engineering academic guidance"
      />

      <PageHeader
        eyebrow="Our Subject Areas"
        title="Academic Support Across Every Field of Study"
        description="Explore subject-specific academic guidance and support across a wide range of disciplines."
        image={img.researcherAnalyzing}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Explore Our Subjects
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Find Support in Your Academic Field
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Every subject has its own requirements. Explore our subject
              areas to find academic guidance, research support, proofreading,
              and help understanding complex topics.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject, index) => {
              const Icon = subject.icon

              return (
                <motion.article
                  key={subject.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
                  className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900">
                    {subject.name}
                  </h3>

                  <p className="mt-3 flex-grow text-sm leading-7 text-gray-600">
                    {subject.description}
                  </p>

                  <Link
                    to="/contact-us"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
                  >
                    Explore Support
                    <ArrowUpRight size={17} />
                  </Link>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Can't Find Your Subject?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            We cover a broad range of academic disciplines. Contact us with
            your subject and requirements so we can understand how to support
            your academic needs.
          </p>

          <Link
            to="/contact-us"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Contact Us
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
