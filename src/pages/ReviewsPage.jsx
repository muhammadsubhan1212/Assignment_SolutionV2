import { motion } from 'framer-motion'
import {
  BookOpen,
  MessageCircle,
  GraduationCap,
  ShieldCheck,
  Lightbulb,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { img, imageSize } from '../data/images'

const principles = [
  {
    icon: GraduationCap,
    title: 'Student-focused guidance',
    description:
      'Educational support should respond to individual learning goals, subject requirements and areas where a student needs additional explanation.',
  },
  {
    icon: BookOpen,
    title: 'Constructive academic feedback',
    description:
      'Proofreading and editing should help students identify language, clarity, structure and presentation improvements while retaining ownership of their work.',
  },
  {
    icon: Lightbulb,
    title: 'Practical learning strategies',
    description:
      'Useful guidance gives students methods and explanations they can apply to future academic tasks independently.',
  },
  {
    icon: MessageCircle,
    title: 'Clear communication',
    description:
      'Students should understand the scope of a service, what support is available and what happens after submitting an enquiry.',
  },
  {
    icon: ShieldCheck,
    title: 'Academic responsibility',
    description:
      "Our approach respects academic integrity. We do not complete assessed assignments, examinations or dissertations for submission on a student's behalf.",
  },
]

export default function ReviewsPage() {
  return (
    <>
      <Seo
        title="Our Educational Support Approach | Assignment Solution"
        description="Discover what to expect from Assignment Solution's online tutoring, academic proofreading, editing and research guidance services."
        path="/reviews"
      />

      <PageHeader
        eyebrow="Our approach"
        title="Support that puts learning first"
        subtitle="Explore the principles behind our educational support services and how we aim to help students become more confident, independent learners."
        crumbs={[{ label: 'Our Approach' }]}
        image={img.library}
      />

      <section className="relative isolate overflow-hidden bg-ink-950 py-16 sm:py-20">
        <img
          src={img.library2}
          alt=""
          className="absolute inset-0 img-cover opacity-30"
          loading="lazy"
          {...imageSize(img.library2)}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/95 to-ink-950/75" />

        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-300">
            Our commitment
          </p>

          <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Helping students build skills they can use independently
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-white/65">
            Our goal is not to replace a student's effort. It is to make
            learning clearer through appropriate guidance, useful feedback
            and practical educational support.
          </p>
        </div>
      </section>

      <section className="bg-mist-50">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-600">
            What matters to us
          </p>

          <h2 className="mt-3 max-w-2xl font-heading text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-ink-950">
            Principles behind our educational services
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-2xl border border-mist-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brass-100 text-brass-700">
                  <Icon size={20} />
                </span>

                <h3 className="mt-5 font-heading text-xl font-semibold text-ink-950">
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

      <section className="bg-[#fbfaf7] py-16 sm:py-20">
        <div className="container-x text-center">
          <p className="eyebrow">Take the next step</p>

          <h2 className="mt-3 font-heading text-3xl font-semibold text-ink-950 sm:text-4xl">
            Find educational support that suits your goals
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[14.5px] leading-relaxed text-ink-600">
            Explore the services available or contact our team to discuss
            your learning requirements.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/services" className="btn btn-primary">
              Explore services
            </Link>

            <Link to="/contact-us" className="btn btn-secondary">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
