import { motion } from 'framer-motion'
import { Check, BookOpen, GraduationCap, Lightbulb, ShieldCheck } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { Link } from 'react-router-dom'
import { img, whyPhotos, imageSize } from '../data/images'

const values = [
  'Helping students understand challenging academic concepts',
  'Supporting independent learning and critical thinking',
  'Providing constructive feedback on student-written work',
  'Respecting academic integrity and student ownership',
  'Communicating clearly and treating personal information carefully',
]

const principles = [
  {
    icon: BookOpen,
    title: 'Learning comes first',
    description:
      'Our support is designed to strengthen understanding, develop academic skills and help students approach their studies with greater confidence.',
  },
  {
    icon: GraduationCap,
    title: 'Student ownership',
    description:
      'Students remain responsible for their own academic work. We provide guidance, tutoring and editorial feedback rather than completing assessed work for submission.',
  },
  {
    icon: Lightbulb,
    title: 'Practical guidance',
    description:
      'From research methodology to writing development, we focus on useful explanations and feedback that students can apply independently.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible support',
    description:
      'We aim to provide transparent communication, appropriate educational assistance and respectful handling of enquiries.',
  },
]

const mosaic = [
  whyPhotos[0],
  whyPhotos[1],
  whyPhotos[2],
  whyPhotos[3],
]

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Assignment Solution"
        description="Learn about Assignment Solution and our approach to online tutoring, academic proofreading, editing, research methodology guidance and independent student learning."
        path="/about-us"
      />

      <PageHeader
        eyebrow="Who we are"
        title="Supporting learning with purpose"
        subtitle="Educational guidance that helps students build knowledge, improve academic skills and approach their studies with confidence."
        crumbs={[{ label: 'About Us' }]}
        image={img.writers}
      />

      <section className="bg-mist-50">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-600">
                Our story
              </p>

              <h2 className="mt-3 font-heading text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-ink-950">
                Making educational support more accessible
              </h2>

              <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-ink-600">
                <p>
                  Every student has different learning goals, academic
                  challenges and ways of understanding new concepts.
                  Sometimes, additional explanation, constructive feedback
                  or guidance from an experienced tutor can make the learning
                  process clearer.
                </p>

                <p>
                  Assignment Solution focuses on educational support that
                  encourages students to develop their own knowledge and
                  academic abilities. Our services include online tutoring,
                  academic proofreading, editing, research methodology
                  guidance and study skills support.
                </p>

                <p>
                  We aim to make these services accessible to learners
                  internationally, including students in the UK, Ireland,
                  Germany, France, the Netherlands and other European
                  countries.
                </p>

                <p>
                  Our approach is straightforward: understand the student's
                  needs, identify appropriate support and provide practical
                  guidance that can be applied to their own academic work.
                </p>
              </div>

              <div className="mt-10 border-t border-mist-200 pt-8">
                <h3 className="font-heading text-lg font-semibold tracking-tight text-ink-950">
                  What we stand for
                </h3>

                <ul className="mt-5 space-y-3.5">
                  {values.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-b border-mist-200 pb-3.5 text-[14px] leading-relaxed text-ink-600 last:border-0 last:pb-0"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-3 self-start"
            >
              <div className="space-y-3 pt-8">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[22px]">
                  <img
                    src={mosaic[0]}
                    alt="Educational learning and study support"
                    loading="lazy"
                    className="img-cover"
                    {...imageSize(mosaic[0])}
                  />
                </div>

                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={mosaic[1]}
                    alt="Academic study environment"
                    loading="lazy"
                    className="img-cover"
                    {...imageSize(mosaic[1])}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={mosaic[2]}
                    alt="Student learning resources"
                    loading="lazy"
                    className="img-cover"
                    {...imageSize(mosaic[2])}
                  />
                </div>

                <div className="relative aspect-[3/4] overflow-hidden rounded-[22px]">
                  <img
                    src={mosaic[3]}
                    alt="Academic learning environment"
                    loading="lazy"
                    className="img-cover"
                    {...imageSize(mosaic[3])}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-ink-950 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-300">
            Our approach
          </p>

          <h2 className="mx-auto mt-3 max-w-2xl text-center font-heading text-3xl font-semibold text-white sm:text-4xl">
            Education built around understanding
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-center text-[14px] leading-relaxed text-white/55">
            We believe useful academic support should help students become
            more confident and independent learners.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brass-400 text-ink-950">
                  <Icon size={20} />
                </span>

                <h3 className="mt-5 font-heading text-xl font-semibold text-white">
                  {title}
                </h3>

                <p className="mt-3 text-[14px] leading-relaxed text-white/60">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fbfaf7] py-16 sm:py-20">
        <div className="container-x text-center">
          <p className="eyebrow">Explore our services</p>

          <h2 className="mt-3 font-heading text-3xl font-semibold text-ink-950 sm:text-4xl">
            Find the right educational support
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[14.5px] leading-relaxed text-ink-600">
            Explore our tutoring, proofreading, editing and research
            guidance services, or contact us to discuss your learning goals.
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
