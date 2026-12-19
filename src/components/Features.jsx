import { motion } from 'framer-motion'
import {
  BookOpen,
  MessageSquareText,
  GraduationCap,
} from 'lucide-react'
import { img } from '../data/images'
import SectionHeading from './SectionHeading'

const features = [
  {
    n: '01',
    icon: GraduationCap,
    title: 'Assignment & Coursework Services',
    body: 'Explore support for assignments, coursework, essays and case studies, with attention to project instructions, subject requirements and academic structure.',
    image: img.studentConsulting,
    alt: 'Academic consultation and project discussion',
  },
  {
    n: '02',
    icon: BookOpen,
    title: 'Research & Dissertation Support',
    body: 'Explore research paper, research proposal, thesis and dissertation guidance, including research organisation, literature reviews and academic referencing.',
    image: img.researcherAnalyzing2,
    alt: 'Research materials and academic analysis',
  },
  {
    n: '03',
    icon: MessageSquareText,
    title: 'Proofreading & Editorial Services',
    body: 'Improve the clarity, consistency and presentation of academic documents through proofreading, editing, formatting and referencing support.',
    image: img.editorManuscript,
    alt: 'Academic manuscript undergoing editorial review',
  },
]

export default function Features() {
  return (
    <section className="section-y bg-[#fbfaf7]">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Our Service Areas"
          title="Academic services for every stage of your project"
          intro="Whether you are preparing coursework, developing a research project or polishing an academic document, explore services covering a wide range of subjects and requirements."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="card card-hover group overflow-hidden p-2.5"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
                  <img
                    src={feature.image}
                    alt={feature.alt}
                    loading="lazy"
                    className="img-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-wider text-ink-950 backdrop-blur">
                    {feature.n}
                  </span>
                </div>

                <div className="p-4 pb-5 sm:p-5">
                  <span className="icon-chip mb-4 inline-flex h-10 w-10">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>

                  <h3 className="font-heading text-[22px] font-semibold text-ink-950">
                    {feature.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-600">
                    {feature.body}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
