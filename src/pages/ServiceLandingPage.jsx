import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ArrowUpRight } from 'lucide-react'

import Seo from '../components/Seo'
import Accordion from '../components/Accordion'
import { getServiceBySlug, allServiceEntries } from '../data/servicesContent'
import { img, servicePhotos } from '../data/images'

export default function ServiceLandingPage() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) {
    return (
      <>
        <Seo
          title="Service Not Found | Assignment Solution"
          description="Explore our academic assignment support, research guidance, proofreading and editing services."
          path={`/${slug || ''}`}
          noIndex={true}
        />

        <section className="mx-auto max-w-6xl px-5 pb-32 pt-44 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-wider text-brass-600">
            Not found
          </p>

          <h1 className="mt-2 font-heading text-3xl font-extrabold text-ink-950">
            This service doesn't exist
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-ink-600">
            Browse our academic support services to find guidance relevant
            to your subject and requirements.
          </p>

          <Link
            to="/services"
            className="mt-7 inline-flex rounded-full bg-ink-950 px-6 py-3 text-sm font-medium text-white hover:bg-ink-800"
          >
            Explore our services
          </Link>
        </section>
      </>
    )
  }

  const related = allServiceEntries
    .filter(
      (item) =>
        item.category === service.category &&
        item.slug !== service.slug
    )
    .slice(0, 3)

  const serviceKeywords = [
    service.title,
    service.category,
    'assignment support',
    'academic guidance',
    'coursework support',
    'academic writing support',
    'research guidance',
    'student academic support',
  ].join(', ')

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/${service.slug}`}
        keywords={serviceKeywords}
      />

      {/* Hero */}
      <section className="border-b border-mist-200">
        <div className="grid lg:grid-cols-2">
          <div className="relative overflow-hidden bg-ink-950">
            <img
              src={img.studentWriting}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />

            <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950/90 to-ink-900/70" />

            <div className="relative px-5 pb-16 pt-32 sm:px-8 sm:pt-36 md:px-10 lg:pb-20">
              <p className="mb-4 text-xs font-medium text-white/50">
                <Link to="/services" className="hover:text-white">
                  Academic Support Services
                </Link>

                <span className="mx-2">/</span>

                <span className="text-white/80">{service.title}</span>
              </p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="max-w-[16ch] font-heading text-[2.1rem] font-extrabold leading-tight tracking-tight text-white md:text-[2.6rem]"
              >
                {service.hero}
              </motion.h1>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/70">
                {service.intro}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center rounded-full bg-brass-400 px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-brass-300"
                >
                  Discuss your requirements
                </Link>

                <Link
                  to="/subjects"
                  className="inline-flex items-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Explore subjects
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center bg-mist-50 px-6 py-14 sm:px-10 lg:px-12">
            <div className="mx-auto max-w-md">
              <span className="text-xs font-bold uppercase tracking-widest text-brass-600">
                Academic support
              </span>

              <h2 className="mt-4 font-heading text-2xl font-bold text-ink-950">
                Guidance for your academic requirements
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                Academic tasks require subject knowledge, careful research,
                clear structure and accurate referencing. Explore the support
                available and discuss the requirements of your work with our
                team.
              </p>

              <ul className="mt-7 space-y-4">
                {service.benefits.slice(0, 3).map((benefit) => (
                  <li key={benefit} className="flex gap-3">
                    <Check className="h-5 w-5 shrink-0 text-brass-600" />
                    <span className="text-sm text-ink-700">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Service benefits */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brass-600">
            What this service covers
          </p>

          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
            Academic support for {service.title.toLowerCase()}
          </h2>

          <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
            Get guidance relevant to your subject, academic requirements
            and learning objectives. Our support focuses on research,
            understanding, constructive feedback and improving your
            independent academic skills.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {service.benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex gap-3 border border-mist-200 bg-mist-50/60 p-6"
            >
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-brass-600" />

              <span className="text-sm leading-relaxed text-ink-700">
                {benefit}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Academic support approach */}
      <section className="border-y border-mist-200 bg-mist-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-semibold text-ink-950 sm:text-3xl">
              A structured approach to academic support
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              Different academic tasks require different approaches.
              We focus on understanding your requirements and providing
              relevant guidance to help you develop your own knowledge
              and work.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Understand',
                description:
                  'Review your subject, instructions and academic requirements to identify the areas where guidance is needed.',
              },
              {
                title: 'Research',
                description:
                  'Develop your understanding of relevant concepts, research methods, sources and academic conventions.',
              },
              {
                title: 'Improve',
                description:
                  'Use explanations and constructive feedback to strengthen your own work and academic skills.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-mist-200 bg-white p-6"
              >
                <h3 className="font-heading text-lg font-semibold text-ink-950">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services and FAQ */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {related.length > 0 && (
            <div>
              <h2 className="mb-6 font-heading text-xl font-semibold text-ink-950">
                Related academic services
              </h2>

              <div className="space-y-3">
                {related.map((item, index) => {
                  const photo =
                    servicePhotos[index % servicePhotos.length]

                  return (
                    <Link
                      key={item.slug}
                      to={`/${item.slug}`}
                      className="group flex items-center gap-4 rounded-2xl border border-mist-200 bg-white p-3 pr-5 transition-all hover:border-mist-300 hover:bg-mist-50"
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden bg-ink-900">
                        <img
                          src={photo.src}
                          alt=""
                          loading="lazy"
                          className="img-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-ink-950">
                          {item.title}
                        </h3>

                        <p className="mt-1 line-clamp-1 text-xs text-ink-600">
                          {item.hero}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={16}
                        className="shrink-0 text-ink-300 transition-colors group-hover:text-brass-600"
                      />
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

          <div>
            <h2 className="mb-4 font-heading text-xl font-semibold text-ink-950">
              Frequently asked questions
            </h2>

            <Accordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-ink-950 px-5 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Need academic support with {service.title.toLowerCase()}?
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Tell us about your subject and academic requirements.
            Our team can discuss the available guidance and support
            relevant to your needs.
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
