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
  ShieldCheck,
  Database,
} from 'lucide-react'

import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { subjectAreas } from '../data/servicesContent'
import { img } from '../data/images'

const subjectIcons = {
  'business-management': BriefcaseBusiness,
  'accounting-finance': Calculator,
  'computer-science-it': Code2,
  cybersecurity: ShieldCheck,
  'data-analytics': BarChart3,
  programming: Code2,
  engineering: Cog,
  'nursing-healthcare': HeartPulse,
  law: Scale,
  marketing: Megaphone,
  economics: TrendingUp,
  'psychology-social-sciences': Brain,
  education: GraduationCap,
  'data-science-statistics': Database,
  'science-mathematics': FlaskConical,
}

export default function SubjectsPage() {
  return (
    <>
      <Seo
        title="Academic and Technical Support by Subject | Assignment Solution"
        description="Explore academic and technical project support across cybersecurity, programming, data analytics, business, accounting, engineering, healthcare and more."
        path="/subjects"
      />

      <PageHeader
        eyebrow="Our Subject Areas"
        title="Academic and Technical Support Across Multiple Disciplines"
        description="Explore subject-specific academic, research and technical project services, including programming, cybersecurity, data analytics, business, engineering and more."
        image={img.researcherAnalyzing}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Explore Our Subjects
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Find the Right Support for Your Subject
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Explore our subject areas to find relevant academic,
              research, technical and project support. From programming
              and data analytics to business, finance and engineering,
              our services cover a broad range of disciplines.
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
                    Discuss Your Project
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
            Academic, Research and Technical Project Services
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Explore support across programming, cybersecurity,
            data analysis, software development, assignments,
            research, dissertations, proofreading and referencing.
            Share your project requirements with our team to discuss
            the available services.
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
              Discuss Your Requirements
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
