import { motion } from 'framer-motion'
import {
  GraduationCap,
  BookOpen,
  MessageCircle,
  Lightbulb,
} from 'lucide-react'
import SectionHeading from './SectionHeading'

const supportPrinciples = [
  {
    icon: GraduationCap,
    title: 'Subject-focused guidance',
    description:
      'Get explanations and learning support relevant to your subject, study level and individual learning goals.',
  },
  {
    icon: BookOpen,
    title: 'Your work stays yours',
    description:
      'Our proofreading and editing approach preserves your ideas, arguments and authorship while helping improve presentation.',
  },
  {
    icon: MessageCircle,
    title: 'Clear communication',
    description:
      'Discuss your requirements, ask questions and understand the support available before getting started.',
  },
  {
    icon: Lightbulb,
    title: 'Independent development',
    description:
      'Build practical academic skills and confidence that you can apply to future university work.',
  },
]

export default function Writers() {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Approach"
          title="Support that helps you grow independently"
          intro="Effective educational support is about more than answering questions. It is about building understanding, developing skills and helping students become more confident learners."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {supportPrinciples.map(({ icon: Icon, title, description }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: 0.06 * i }}
              className="card card-hover flex flex-col p-6"
            >
              <span className="icon-chip">
                <Icon size={22} strokeWidth={1.8} />
              </span>

              <h3 className="mt-5 font-heading text-[19px] font-semibold text-ink-950">
                {title}
              </h3>

              <p className="mt-3 text-[14px] leading-relaxed text-ink-600">
                {description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
