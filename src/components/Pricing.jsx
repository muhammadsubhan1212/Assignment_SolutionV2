import { motion } from 'framer-motion'
import {
  GraduationCap,
  BookOpen,
  MessageSquareText,
  Lightbulb,
  ArrowUpRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from './SectionHeading'

const supportOptions = [
  {
    icon: GraduationCap,
    title: 'Online tutoring',
    body: 'Get personalised explanations and subject guidance to strengthen your understanding of challenging topics.',
  },
  {
    icon: BookOpen,
    title: 'Proofreading and editing',
    body: 'Improve clarity, grammar, structure and academic presentation while keeping your original ideas and work.',
  },
  {
    icon: MessageSquareText,
    title: 'Research guidance',
    body: 'Understand research questions, methodology, academic sources and the process of developing your own research.',
  },
  {
    icon: Lightbulb,
    title: 'Study skills support',
    body: 'Develop practical approaches to time management, revision planning, note-taking and independent learning.',
  },
]

export default function Pricing() {
  return (
    <section
      id="support-approach"
      className="section-y relative overflow-hidden bg-[#fbfaf7]"
    >
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Support Approach"
          title="The right guidance for your learning goals"
          intro="Every student has different learning needs. Explore our educational support options and get in touch to discuss the service that suits your requirements."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {supportOptions.map(({ icon: Icon, title, body }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-mist-200 bg-white p-6"
            >
              <span className="icon-chip">
                <Icon size={21} strokeWidth={1.8} />
              </span>

              <h3 className="mt-5 text-[17px] font-bold text-ink-950">
                {title}
              </h3>

              <p className="mt-3 text-[14px] leading-relaxed text-ink-600">
                {body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[22px] bg-ink-950 p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-300">
              Personalised enquiries
            </p>

            <h3 className="mt-2 font-heading text-xl font-semibold text-white sm:text-2xl">
              Let's discuss your learning goals.
            </h3>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60">
              Tell us what you need help understanding or improving. We can
              discuss the available support and explain the next steps.
            </p>
          </div>

          <Link
            to="/contact-us"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brass-400 px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-brass-300"
          >
            Discuss your needs
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
