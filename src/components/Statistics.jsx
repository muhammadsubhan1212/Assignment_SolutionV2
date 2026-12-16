import { motion } from 'framer-motion'
import {
  GraduationCap,
  BookOpen,
  MessageCircle,
  Lightbulb,
} from 'lucide-react'

const benefits = [
  {
    icon: GraduationCap,
    title: 'Personalised guidance',
    description: 'Support shaped around your learning needs.',
  },
  {
    icon: BookOpen,
    title: 'Academic development',
    description: 'Build stronger writing and research skills.',
  },
  {
    icon: MessageCircle,
    title: 'Clear communication',
    description: 'Understand your options and next steps.',
  },
  {
    icon: Lightbulb,
    title: 'Independent learning',
    description: 'Develop skills you can use beyond one task.',
  },
]

export default function Statistics() {
  return (
    <section className="bg-white pb-6 pt-2 sm:pb-10">
      <div className="container-x">
        <div className="grid grid-cols-2 overflow-hidden rounded-[26px] border border-mist-200 bg-gradient-to-b from-brass-50/60 to-white lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className={`px-5 py-7 text-center sm:px-6 sm:py-8 ${
                i < 2 ? 'border-b border-mist-200 lg:border-b-0' : ''
              } ${
                i % 2 === 0 ? 'border-r border-mist-200 lg:border-r-0' : ''
              } ${
                i < 3 ? 'lg:border-r lg:border-mist-200' : ''
              }`}
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brass-100 text-brass-700">
                <Icon size={23} strokeWidth={1.8} />
              </span>

              <h3 className="mt-4 font-heading text-[16px] font-semibold text-ink-950 sm:text-lg">
                {title}
              </h3>

              <p className="mx-auto mt-2 max-w-[220px] text-[13px] leading-relaxed text-ink-600">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
