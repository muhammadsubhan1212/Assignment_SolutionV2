
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import Accordion from '../components/Accordion'
import { ArticleSections } from '../components/ArticleBody'
import { SITE, ORG_ID, breadcrumbs, faqPage } from '../utils/schema'
import { getServiceBySlug, allServiceEntries } from '../data/servicesContent'
import { serviceGuides } from '../data/serviceGuides'
import { img, servicePhotos, imageSize } from '../data/images'

export default function ServiceLandingPage() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) {
    return (
      <>
        <Seo
          title="Service Not Found"
          description="Explore our educational guidance, tutoring, proofreading and editing resources."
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

          <Link
            to="/services"
            className="mt-7 inline-flex rounded-full bg-ink-950 px-6 py-3 text-sm font-medium text-white hover:bg-ink-800"
          >
            Explore educational services
          </Link>
        </section>
      </>
    )
  }

  const guide = serviceGuides[service.slug]
  const faqs = guide?.faqs ?? service.faqs
  const related = guide
    ? guide.related.map(getServiceBySlug)
    : allServiceEntries
        .filter(
          (item) =>
            item.category === service.category &&
            item.slug !== service.slug
        )
        .slice(0, 3)

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/${service.slug}`}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            serviceType: service.category,
            description: service.seoDescription,
            url: `${SITE}/${service.slug}`,
            provider: { '@id': ORG_ID },
            areaServed: 'Worldwide',
            audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
          },
          breadcrumbs([
            { name: 'Services', path: '/services' },
            { name: service.title, path: `/${service.slug}` },
          ]),
          faqPage(faqs),
        ]}
      />

      {/* Hero */}
      <section className="border-b border-mist-200">
        <div className="grid lg:grid-cols-2">
          <div className="relative overflow-hidden bg-ink-950">
            <img
              src={img.studentWriting}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-30"
              {...imageSize(img.studentWriting)}
            />

            <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950/90 to-ink-900/70" />

            <div className="relative px-5 pb-16 pt-32 sm:px-8 sm:pt-36 md:px-10 lg:pb-20">
              <p className="mb-4 text-xs font-medium text-white/50">
                <Link to="/services" className="hover:text-white">
                  Educational Services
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
                {guide?.heading ?? service.hero}
              </motion.h1>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/70">
                {guide?.intro ?? service.intro}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center rounded-full bg-brass-400 px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-brass-300"
                >
                  Ask about this service
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Explore services
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center bg-mist-50 px-6 py-14 sm:px-10 lg:px-12">
            <div className="mx-auto max-w-md">
              <span className="text-xs font-bold uppercase tracking-widest text-brass-600">
                Learning and development
              </span>

              <h2 className="mt-4 font-heading text-2xl font-bold text-ink-950">
                {guide?.asideHeading ?? 'Develop your skills with the right guidance'}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                {guide?.asideText ??
                  'Every learner has different goals. Explore the available support, understand the process, and choose the learning guidance that suits your needs.'}
              </p>

              <ul className="mt-7 space-y-4">
                {(guide?.highlights ?? service.benefits.slice(0, 3)).map((benefit) => (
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

      {guide ? (
        <div className="mx-auto max-w-3xl px-5 pb-16 pt-4 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8">
          <ArticleSections sections={guide.sections} />
        </div>
      ) : (
        <>
          {/* Service benefits */}
          <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-brass-600">
                How we support learning
              </p>

              <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
                Support designed around {service.title.toLowerCase()}
              </h2>

              <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
                Our approach focuses on helping learners understand concepts,
                develop independent skills, and improve their own work.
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

          {/* Learning approach */}
          <section className="border-y border-mist-200 bg-mist-50 py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="font-heading text-2xl font-semibold text-ink-950 sm:text-3xl">
                  A focus on independent learning
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-ink-600">
                  Educational support should help you build knowledge and
                  confidence. Our learning approach emphasises understanding,
                  constructive feedback, and your own academic development.
                </p>
              </div>

              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {[
                  {
                    title: 'Understand',
                    description:
                      'Develop a clearer understanding of concepts, methods, and subject requirements.',
                  },
                  {
                    title: 'Practise',
                    description:
                      'Build skills through independent practice, explanations, and constructive feedback.',
                  },
                  {
                    title: 'Improve',
                    description:
                      'Apply what you learn to strengthen your own knowledge and work.',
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
        </>
      )}

      {/* Related services and FAQ */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {related.length > 0 && (
            <div>
              <h2 className="mb-6 font-heading text-xl font-semibold text-ink-950">
                Related educational services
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
                          {...imageSize(photo.src)}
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

            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-ink-950 px-5 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            {guide?.cta.heading ??
              `Have questions about ${service.title.toLowerCase()}?`}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/65">
            {guide?.cta.text ??
              'Contact our team to discuss your learning goals and find out whether suitable educational support is available.'}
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
