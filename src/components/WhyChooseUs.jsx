import { motion } from 'framer-motion'
import {
  GraduationCap,
  BookOpen,
  MessageSquareText,
  Lightbulb,
  Target,
} from 'lucide-react'
import { whyPhotos, img, imageSize } from '../data/images'
import SectionHeading from './SectionHeading'

const items = [
  {
    icon: GraduationCap,
    title: 'Learning-focused support',
    body: 'Get guidance designed to strengthen your understanding and help you develop your own academic skills.',
  },
  {
    icon: BookOpen,
    title: 'Subject-specific guidance',
    body: 'Explore challenging topics through structured explanations, practical examples and guided learning.',
  },
  {
    icon: MessageSquareText,
    title: 'Constructive feedback',
    body: 'Understand where your writing can improve with clear feedback on grammar, clarity and organisation.',
  },
  {
    icon: Lightbulb,
    title: 'Practical learning strategies',
    body: 'Develop better approaches to research, revision, time management and independent study.',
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
                alt="Student developing academic skills"
                loading="lazy"
                className="aspect-[3/4] img-cover"
                {...imageSize(whyPhotos[0] || img.studentConsulting)}
              />
            </div>

            <div className="col-span-2 flex flex-col gap-3 pt-10 sm:gap-4">
              <div className="overflow-hidden rounded-[22px]">
                <img
                  src={whyPhotos[2] || img.editorDocs}
                  alt="Academic notes and study materials"
                  loading="lazy"
                  className="aspect-square img-cover"
                  {...imageSize(whyPhotos[2] || img.editorDocs)}
                />
              </div>

              <div className="overflow-hidden rounded-[22px]">
                <img
                  src={img.studentConsulting2}
                  alt="Student receiving educational guidance"
                  loading="lazy"
                  className="aspect-[4/5] img-cover"
                  {...imageSize(img.studentConsulting2)}
                />
              </div>
            </div>
          </div>

          {/* Learning approach card */}
          <div className="absolute -bottom-6 left-4 right-4 mx-auto flex max-w-sm items-center gap-4 rounded-2xl border border-mist-200 bg-white p-4 shadow-[var(--shadow-lift)] sm:left-8 sm:right-auto">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink-950 text-brass-300">
              <Target size={23} />
            </span>

            <div>
              <p className="font-heading text-lg font-semibold text-ink-950">
                Your goals come first
              </p>
              <p className="mt-1 text-[12.5px] text-ink-500">
                Support focused on your learning progress
              </p>
            </div>
          </div>
        </motion.div>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Why choose us"
            title="Support that helps you become a more confident learner"
            intro="Academic progress takes understanding, practice and constructive feedback. Our educational support focuses on helping you build the skills to work independently."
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
