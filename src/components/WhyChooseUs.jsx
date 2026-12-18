import { motion } from 'framer-motion'
import {
  GraduationCap,
  BookOpen,
  MessageSquareText,
  Lightbulb,
  Target,
} from 'lucide-react'
import { whyPhotos, img } from '../data/images'
import SectionHeading from './SectionHeading'

const items = [
  {
    icon: GraduationCap,
    title: 'Multiple subject areas',
    body: 'Explore services across business, accounting, finance, computing, engineering, healthcare, law, social sciences and more.',
  },
  {
    icon: BookOpen,
    title: 'A broad range of services',
    body: 'Find support for assignments, essays, coursework, case studies, research papers, dissertations, proofreading and editing.',
  },
  {
    icon: MessageSquareText,
    title: 'Clear communication',
    body: 'Discuss your requirements, share project instructions and receive updates throughout the agreed service process.',
  },
  {
    icon: Lightbulb,
    title: 'Attention to requirements',
    body: 'Our approach focuses on understanding your instructions, agreed scope, formatting preferences and project expectations.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="section-y bg-white">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-2 lg:order-1"
        >
          <div className="grid grid-cols-5 gap-3 sm:gap-4">
            <div className="col-span-3 overflow-hidden rounded-[22px]">
              <img
                src={whyPhotos[0] || img.studentConsulting}
                alt="Academic study and research materials"
                loading="lazy"
                className="aspect-[3/4] img-cover"
              />
            </div>

            <div className="col-span-2 flex flex-col gap-3 pt-10 sm:gap-4">
              <div className="overflow-hidden rounded-[22px]">
                <img
                  src={whyPhotos[2] || img.editorDocs}
                  alt="Academic documents and editing materials"
                  loading="lazy"
                  className="aspect-square img-cover"
                />
              </div>

              <div className="overflow-hidden rounded-[22px]">
                <img
                  src={img.studentConsulting2}
                  alt="Academic consultation and project discussion"
                  loading="lazy"
                  className="aspect-[4/5] img-cover"
                />
              </div>
            </div>
          </div>

          {/* Service approach card */}
          <div className="absolute -bottom-6 left-4 right-4 mx-auto flex max-w-sm items-center gap-4 rounded-2xl border border-mist-200 bg-white p-4 shadow-[var(--shadow-lift)] sm:left-8 sm:right-auto">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink-950 text-brass-300">
              <Target size={23} />
            </span>

            <div>
              <p className="font-heading text-lg font-semibold text-ink-950">
                Your requirements matter
              </p>
              <p className="mt-1 text-[12.5px] text-ink-500">
                Services aligned with your project needs
              </p>
            </div>
          </div>
        </motion.div>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Why Choose Assignment Solution"
            title="Academic services built around your requirements"
            intro="From assignment and coursework guidance to research assistance, proofreading and editing, explore a range of academic services supported by clear communication and attention to your project requirements."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {items.map((item, i) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: 0.07 * i }}
                  className="rounded-2xl border border-mist-200/80 bg-[#fbfaf7] p-5"
                >
                  <span className="icon-chip h-10 w-10">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>

                  <h3 className="mt-4 text-[16px] font-bold text-ink-950">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-600">
                    {item.body}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
