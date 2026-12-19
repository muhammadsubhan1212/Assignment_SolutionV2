import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowRight,
  GraduationCap,
  FileSearch,
  PenLine,
  BookOpen,
  Lightbulb,
} from 'lucide-react'
import { getServiceBySlug, allServiceEntries } from '../data/servicesContent'
import { img } from '../data/images'
import SectionHeading from './SectionHeading'

const featuredServiceSlugs = [
  'assignment-help',
  'essay-guidance',
  'coursework-guidance',
  'research-paper-guidance',
  'thesis-dissertation-guidance',
]

const icons = [
  GraduationCap,
  PenLine,
  BookOpen,
  FileSearch,
  Lightbulb,
]

export default function Services() {
  const services = featuredServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean)

  const [lead, ...rest] = services

  if (!lead) return null

  return (
    <section id="services" className="section-y relative bg-[#fbfaf7]">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Assignment & Academic Services"
            title="Assignment and Academic Writing Services"
            intro="Explore assignment and coursework guidance, essay support, case studies, research papers, thesis and dissertation assistance, proofreading, editing and referencing across multiple academic disciplines."
          />

          <Link
            to="/services"
            className="btn btn-outline shrink-0 self-start lg:self-auto"
          >
            Explore all {allServiceEntries.length} services
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 lg:gap-5">
          {/* Featured service */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="sm:col-span-2 lg:col-span-1 lg:row-span-2"
          >
            <Link
              to={`/${lead.slug}`}
              className="group relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-[22px] bg-ink-950 p-7"
            >
              <img
                src={img.studentWriting}
                alt="Academic writing and research study materials"
                loading="lazy"
                className="absolute inset-0 img-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/10" />

              <div className="relative">
                <span className="inline-flex rounded-full bg-brass-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950">
                  Featured Service
                </span>

                <h3 className="mt-4 font-heading text-3xl font-semibold text-white">
                  {lead.title}
                </h3>

                <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-white/70">
                  {lead.intro}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {lead.benefits.slice(0, 3).map((benefit) => (
                    <span
                      key={benefit}
                      className="rounded-full border border-white/20 px-3 py-1 text-[11.5px] font-medium text-white/80"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brass-300">
                  Explore service
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Other featured services */}
          {rest.map((service, i) => {
            const Icon = icons[(i + 1) % icons.length]

            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.6,
                  delay: 0.06 * (i + 1),
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link
                  to={`/${service.slug}`}
                  className="card card-hover group flex h-full flex-col p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between">
                    <span className="icon-chip">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-mist-200 text-ink-400 transition-all group-hover:border-ink-950 group-hover:bg-ink-950 group-hover:text-white">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>

                  <span className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-brass-600">
                    {service.category}
                  </span>

                  <h3 className="mt-2 font-heading text-[22px] font-semibold text-ink-950">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-600">
                    {service.intro}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13px] font-semibold text-ink-700">
                    Learn more
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
