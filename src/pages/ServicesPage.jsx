import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { servicesContent } from '../data/servicesContent'
import { img, servicePhotos } from '../data/images'

const serviceGroups = [
  {
    title: 'Tutoring and Learning',
    description: 'Build subject knowledge and independent learning skills.',
    slugs: [
      'online-tutoring',
      'english-language-tutoring',
      'study-skills-support',
      'academic-writing-coaching',
    ],
  },
  {
    title: 'Proofreading and Editing',
    description: 'Improve the clarity, grammar and presentation of your own writing.',
    slugs: [
      'academic-proofreading',
      'academic-editing',
      'thesis-editing',
      'dissertation-editing',
      'personal-statement-editing',
      'cv-editing',
    ],
  },
  {
    title: 'Research Guidance',
    description: 'Understand research methods and develop your research skills.',
    slugs: [
      'research-methodology-guidance',
    ],
  },
]

const tilePhotos = [
  ...servicePhotos,
  { src: img.studentPlanning, alt: 'Student planning a learning session' },
  { src: img.editorDocs, alt: 'Document proofreading and editing' },
  { src: img.consultantDesk, alt: 'Professional consultation workspace' },
  { src: img.workspace2, alt: 'Study workspace with notes' },
  { src: img.resumeReview, alt: 'Professional CV review' },
  { src: img.officeDesk, alt: 'Professional office workspace' },
  { src: img.studentReading, alt: 'Student reading learning materials' },
]

export default function ServicesPage() {
  let photoIndex = 0

  return (
    <>
      <Seo
        title="Educational Support Services | Tutoring, Editing & Proofreading"
        description="Explore online tutoring, academic proofreading, editing, research methodology guidance and study skills support. Find educational services designed to develop independent learning."
        path="/services"
        keywords="online tutoring, academic proofreading, academic editing, study skills support, research methodology guidance, English language tutoring"
      />

      <PageHeader
        eyebrow="Educational support"
        title="Learn, improve and develop your skills"
        subtitle="Explore tutoring, proofreading, editing and educational guidance designed to help you become a more confident and independent learner."
        crumbs={[{ label: 'Services' }]}
        image={img.bookLaptop}
      />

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
                    0{groupIndex + 1} · Educational services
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
                    const photo = tilePhotos[photoIndex % tilePhotos.length]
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
        </div>
      </div>

      <section className="bg-ink-950 px-5 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Need help choosing the right support?
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Tell us about your learning goals and our team can explain
            the available educational support.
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
