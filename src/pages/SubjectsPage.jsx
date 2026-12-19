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
import { subjectAreas } from '../data/servicesContent'
import { img } from '../data/images'

const subjectIcons = {
  'business-management': BriefcaseBusiness,
  'accounting-finance': Calculator,
  'computer-science-it': Code2,
  engineering: Cog,
  'nursing-healthcare': HeartPulse,
  law: Scale,
  marketing: Megaphone,
  economics: TrendingUp,
  'psychology-social-sciences': Brain,
  education: GraduationCap,
  'data-science-statistics': BarChart3,
  'science-mathematics': FlaskConical,
}

export default function SubjectsPage() {
  return (
    <>
      <Seo
        title="Academic Subjects & Assignment Support | Assignment Solution"
        description="Explore academic assignment support across Business, Accounting, Finance, Computer Science, IT, Engineering, Nursing, Law, Marketing, Economics, Psychology and more."
        keywords="academic assignment support, subject-specific academic support, business assignment support, accounting assignment support, computer science academic support, engineering academic support"
        path="/subjects"
      />

      <PageHeader
        eyebrow="Our Subject Areas"
        title="Academic Support Across Every Field of Study"
        description="Explore subject-focused assignment guidance, research support, coursework assistance, proofreading and academic feedback across a wide range of disciplines."
        image={img.researcherAnalyzing}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Explore Our Subjects
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Find Academic Support in Your Subject
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Academic requirements vary between disciplines. Explore
              our subject areas to find relevant guidance with assignments,
              coursework, research, academic writing and subject-specific
              concepts.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subjectAreas.map((subject, index) => {
              const Icon = subjectIcons[subject.slug] || GraduationCap

              return (
                <motion.article
                  key={subject.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: (index % 3) * 0.08,
                  }}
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
                    Discuss This Subject
                    <ArrowUpRight size={17} />
                  </Link>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Academic Support for Different Types of Work
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Whether you need guidance with an assignment, essay, coursework,
            case study, research paper, thesis, dissertation, proofreading
            or referencing, explore our available academic services.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Explore Services
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-7 py-3 font-semibold text-gray-800 transition hover:bg-gray-100"
            >
              Contact Us
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
