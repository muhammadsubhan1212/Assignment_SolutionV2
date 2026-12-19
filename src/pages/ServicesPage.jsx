import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { servicesContent } from '../data/servicesContent'
import { img, servicePhotos } from '../data/images'

const serviceGroups = [
  {
    title: 'Assignment & Writing Support',
    description:
      'Explore academic assignment guidance, essay planning, coursework support and case study analysis across different university subjects.',
    slugs: [
      'assignment-help',
      'essay-guidance',
      'coursework-guidance',
      'case-study-guidance',
    ],
  },
  {
    title: 'Research & Dissertation Support',
    description:
      'Find guidance with academic research, research proposals, thesis structure, dissertation planning and research methods.',
    slugs: [
      'research-paper-guidance',
      'thesis-dissertation-guidance',
      'research-proposal-guidance',
    ],
  },
  {
    title: 'Proofreading & Academic Support',
    description:
      'Explore academic proofreading, editing, referencing, formatting and subject-focused learning support.',
    slugs: [
      'academic-proofreading',
      'academic-editing',
      'referencing-formatting',
      'online-tutoring',
    ],
  },
  {
    title: 'Career & Application Support',
    description:
      'Get feedback on the structure, clarity and presentation of university application documents and professional CVs.',
    slugs: [
      'personal-statement-cv-editing',
    ],
  },
]

const tilePhotos = [
  ...servicePhotos,
  { src: img.studentPlanning, alt: 'Student planning academic work' },
  { src: img.editorDocs, alt: 'Academic document editing' },
  { src: img.consultantDesk, alt: 'Academic consultation workspace' },
  { src: img.workspace2, alt: 'Study workspace with notes' },
  { src: img.resumeReview, alt: 'CV and application document review' },
  { src: img.officeDesk, alt: 'Professional workspace' },
  { src: img.studentReading, alt: 'Student reading study materials' },
]

export default function ServicesPage() {
  let photoIndex = 0

  return (
    <>
      <Seo
        title="Assignment & Academic Support Services | Assignment Solution"
        description="Explore assignment guidance, essay and coursework support, case study guidance, research paper and dissertation support, academic proofreading, editing and referencing services."
        path="/services"
        keywords="assignment support services, academic assignment guidance, essay guidance, coursework support, case study guidance, research paper support, dissertation guidance, academic proofreading, academic editing"
      />

      <PageHeader
        eyebrow="Our Academic Services"
        title="Assignment and academic support across different fields"
        subtitle="Explore assignment-related guidance, research support, academic proofreading, editing and subject-focused assistance for your university studies."
        crumbs={[{ label: 'Services' }]}
        image={img.bookLaptop}
      />

      <section className="border-b border-mist-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-2xl font-semibold text-ink-950">
              Find the Right Academic Support
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              From assignment and coursework guidance to research,
              dissertation support, proofreading and referencing,
              explore services designed around different academic
              requirements and subject areas.
            </p>

            <Link
              to="/subjects"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink-950 hover:text-brass-600"
            >
              Browse all academic subjects
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-mist-50">
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          {serviceGroups.map((group, groupIndex) => {
            const availableServices = group.slugs
              .map((slug) => servicesContent[slug])
              .filter(Boolean)

            if (!availableServices.length) return null

            return (
              <section key={group.title}>
                <div className="mb-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-600">
                    0{groupIndex + 1} · Service category
                  </p>

                  <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
                    {group.title}
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-600">
                    {group.description}
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {availableServices.map((service, index) => {
                    const photo =
                      tilePhotos[photoIndex % tilePhotos.length]

                    photoIndex += 1

                    return (
                      <motion.div
                        key={service.slug}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{
                          duration: 0.45,
                          delay: (index % 3) * 0.06,
                        }}
                      >
                        <Link
                          to={`/${service.slug}`}
                          className="group block"
                          aria-label={`Explore ${service.title}`}
                        >
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-ink-900">
                            <img
                              src={photo.src}
                              alt={photo.alt}
                              loading="lazy"
                              className="img-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/25 to-transparent" />

                            <div className="absolute inset-x-0 bottom-0 p-5">
                              <div className="flex items-end justify-between gap-3">
                                <h3 className="font-heading text-lg font-semibold text-white">
                                  {service.title}
                                </h3>

                                <ArrowUpRight
                                  size={16}
                                  className="mb-0.5 shrink-0 text-brass-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                              </div>

                              <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-white/70">
                                {service.hero}
                              </p>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    )
                  })}
                </div>
              </section>
            )
          })}

          <section className="rounded-2xl border border-mist-200 bg-white p-7 sm:p-9">
            <h2 className="font-heading text-2xl font-semibold text-ink-950">
              Academic Support Across Different Subjects
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-600">
              Our academic support covers a broad range of disciplines,
              including business, accounting, finance, computer science,
              engineering, nursing, law, psychology, economics, marketing,
              education, data science and more.
            </p>

            <Link
              to="/subjects"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-950 transition-colors hover:text-brass-600"
            >
              Explore all academic subjects
              <ArrowUpRight size={16} />
            </Link>
          </section>
        </div>
      </div>

      <section className="bg-ink-950 px-5 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Not Sure Which Service You Need?
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Share your subject, academic level and requirements.
            Our team can discuss the available academic guidance
            and support relevant to your needs.
          </p>

          <Link
            to="/contact-us"
            className="mt-8 inline-flex rounded-full bg-brass-400 px-7 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-brass-300"
          >
            Contact our team
          </Link>
        </div>
      </section>
    </>
  )
}
