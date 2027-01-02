import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Check,
  ArrowUpRight,
  FileText,
  MessageSquare,
  RefreshCw,
  CheckCircle2,
  Clock,
} from 'lucide-react'
import Seo from '../components/Seo'
import Accordion from '../components/Accordion'
import { SITE, ORG_ID, breadcrumbs, faqPage } from '../utils/schema'
import { img, servicePhotos, imageSize } from '../data/images'
import { allServiceEntries } from '../data/servicesContent'

const SEO_TITLE = 'Academic Proofreading'
const SEO_DESC =
  'Professional academic proofreading for essays, dissertations, theses and coursework. We check grammar, spelling, punctuation and consistency while preserving your ideas and voice.'

const faqs = [
  {
    q: 'What is the difference between proofreading and editing?',
    a: 'Proofreading focuses on surface-level errors: grammar, spelling, punctuation, capitalisation and typographical mistakes. Editing goes deeper, addressing sentence structure, clarity, flow and academic tone. The free guide Proofreading vs editing explains which stage comes first. We offer both as separate services so you can choose the level of feedback you need.',
  },
  {
    q: 'Will you change the meaning or arguments in my work?',
    a: 'No. Our proofreaders correct language errors and improve readability, but they never alter your ideas, arguments or conclusions. Every change preserves your original meaning. You receive a tracked-changes document so you can review and accept each correction.',
  },
  {
    q: 'What document types can you proofread?',
    a: 'We proofread essays, dissertations, theses, coursework, research papers, lab reports, reflective journals, case studies, literature reviews and personal statements. If your document type is not listed, contact us and we will let you know whether we can help.',
  },
  {
    q: 'How long does proofreading take?',
    a: 'Standard turnaround is 24 to 48 hours for documents up to 5,000 words. Longer documents such as dissertations typically take 3 to 5 working days. We also offer an urgent service with same-day or next-day delivery for shorter pieces. Exact timelines are confirmed when you place your order.',
  },
  {
    q: 'Do you check referencing during proofreading?',
    a: 'Basic proofreading covers in-text citation formatting consistency (for example, ensuring all APA citations follow the same pattern). A full referencing check, including verifying your reference list against in-text citations, is part of our Referencing and Formatting service, which you can add alongside proofreading.',
  },
]

const steps = [
  {
    icon: FileText,
    title: 'Submit your document',
    description:
      'Upload your work through our contact form or WhatsApp. Tell us your deadline, word count and referencing style so we can confirm availability and pricing.',
  },
  {
    icon: MessageSquare,
    title: 'Proofreader assigned',
    description:
      'We match your document with a proofreader experienced in your subject area and academic level. They read the full document before making any changes.',
  },
  {
    icon: RefreshCw,
    title: 'Line-by-line review',
    description:
      'Your proofreader works through every sentence, correcting grammar, spelling, punctuation and consistency errors. Changes are tracked so you can see exactly what was adjusted.',
  },
  {
    icon: CheckCircle2,
    title: 'Delivery and review',
    description:
      'You receive the proofread document with tracked changes and a short summary of the most common errors found. Accept or reject each change before submitting your work.',
  },
]

const whoCards = [
  {
    heading: 'Undergraduate students',
    text: 'Submitting essays, reports or coursework and want a final language check before the deadline.',
  },
  {
    heading: 'Postgraduate researchers',
    text: 'Working on a dissertation or thesis chapter and need grammar and consistency polished across a long document.',
  },
  {
    heading: 'International students',
    text: 'Writing in English as a second language and want to make sure grammar, article usage and phrasing read naturally.',
  },
  {
    heading: 'Returning learners',
    text: 'Coming back to academic study after time away and want confidence that their writing meets current university standards.',
  },
]

const related = allServiceEntries
  .filter(
    (s) =>
      s.category === 'Proofreading and Editing' &&
      s.slug !== 'academic-proofreading'
  )
  .slice(0, 3)

export default function AcademicProofreadingPage() {
  return (
    <>
      <Seo
        title="Academic Proofreading for International Students"
        description={SEO_DESC}
        path="/academic-proofreading"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: SEO_TITLE,
            serviceType: 'Proofreading and Editing',
            description: SEO_DESC,
            url: `${SITE}/academic-proofreading`,
            provider: { '@id': ORG_ID },
            areaServed: 'Worldwide',
            audience: {
              '@type': 'EducationalAudience',
              educationalRole: 'student',
            },
          },
          breadcrumbs([
            { name: 'Services', path: '/services' },
            { name: SEO_TITLE, path: '/academic-proofreading' },
          ]),
          faqPage(faqs),
        ]}
      />

      {/* ───── Hero ───── */}
      <section className="border-b border-mist-200">
        <div className="grid lg:grid-cols-2">
          <div className="relative overflow-hidden bg-ink-950">
            <img
              src={img.editorManuscript}
              alt="Proofreader reviewing an academic manuscript"
              className="absolute inset-0 h-full w-full object-cover opacity-30"
              {...imageSize(img.editorManuscript)}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950/90 to-ink-900/70" />

            <div className="relative px-5 pb-16 pt-32 sm:px-8 sm:pt-36 md:px-10 lg:pb-20">
              <p className="mb-4 text-xs font-medium text-white/50">
                <Link to="/services" className="hover:text-white">
                  Educational Services
                </Link>
                <span className="mx-2">/</span>
                <span className="text-white/80">{SEO_TITLE}</span>
              </p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-[16ch] font-heading text-[2.1rem] font-extrabold leading-tight tracking-tight text-white md:text-[2.6rem]"
              >
                Academic proofreading that strengthens your writing
              </motion.h1>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/70">
                Submit work you have written yourself and receive it back with
                every grammar, spelling and punctuation error corrected. Your
                ideas stay exactly as they are — we simply make sure the
                language is clear, consistent and ready for submission.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center rounded-full bg-brass-400 px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-brass-300"
                >
                  Get a proofreading quote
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
                Proofreading and editing
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold text-ink-950">
                Clean, polished writing makes a difference
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                Even strong arguments lose marks when grammar errors,
                inconsistent spelling or missing punctuation distract the
                reader. A professional proofread catches what spell-check
                misses and gives your work the finish it deserves. If the
                structure is still moving, start with editing. The guide{' '}
                <Link to="/blogs/proofreading-vs-editing" className="font-semibold text-brass-700 underline">
                  proofreading vs editing
                </Link>{' '}
                shows which stage comes first.
              </p>
              <ul className="mt-7 space-y-4">
                {[
                  'Grammar, spelling and punctuation corrections',
                  'Consistent formatting and capitalisation',
                  'Tracked changes so you stay in control',
                ].map((b) => (
                  <li key={b} className="flex gap-3">
                    <Check className="h-5 w-5 shrink-0 text-brass-600" />
                    <span className="text-sm text-ink-700">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Who is this for? ───── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brass-600">
            Who it's for
          </p>
          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
            Academic proofreading for every student
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
            Whether you are finishing a first-year essay or polishing a
            doctoral thesis chapter, proofreading helps your writing meet the
            standard your work deserves.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whoCards.map((card) => (
            <div
              key={card.heading}
              className="border border-mist-200 bg-mist-50/60 p-6"
            >
              <h3 className="text-sm font-semibold text-ink-950">
                {card.heading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ───── How it works ───── */}
      <section className="border-y border-mist-200 bg-mist-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-semibold text-ink-950 sm:text-3xl">
              How our proofreading process works
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              A straightforward four-step process designed to fit around your
              deadline. You stay in control of every change.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="rounded-2xl border border-mist-200 bg-white p-6"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brass-100 text-brass-700">
                  <step.icon size={18} />
                </div>
                <p className="mb-1 text-xs font-bold uppercase tracking-widest text-ink-400">
                  Step {i + 1}
                </p>
                <h3 className="font-heading text-lg font-semibold text-ink-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Before / After sample ───── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brass-600">
            Sample correction
          </p>
          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
            Before and after proofreading
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
            Below is a short example showing the kind of corrections our
            proofreaders make. The meaning stays exactly the same; only the
            language is improved.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-red-200 bg-red-50/40 p-6 sm:p-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-600">
              Before proofreading
            </p>
            <p className="text-sm leading-relaxed text-ink-700">
              The researcher have identified several factor which effects the
              outcome of the study, however the data was not sufficient
              enought to draw a definitive conclusion. Their was also a lack
              of consistency in how participant's responded to the survey,
              this made it difficult to establish a clear pattern. Despite
              these limitation, the finding suggest that further research are
              needed in this area of the feild.
            </p>
          </div>

          <div className="rounded-2xl border border-green-200 bg-green-50/40 p-6 sm:p-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-green-700">
              After proofreading
            </p>
            <p className="text-sm leading-relaxed text-ink-700">
              The researcher<strong className="text-green-700"> has</strong>{' '}
              identified several factor<strong className="text-green-700">s</strong>{' '}
              which <strong className="text-green-700">affect</strong> the
              outcome of the study<strong className="text-green-700">;</strong>{' '}
              however<strong className="text-green-700">,</strong> the data{' '}
              <strong className="text-green-700">were</strong> not sufficient{' '}
              <strong className="text-green-700">enough</strong> to draw a
              definitive conclusion.{' '}
              <strong className="text-green-700">There</strong> was also a lack
              of consistency in how{' '}
              <strong className="text-green-700">participants</strong> responded
              to the survey<strong className="text-green-700">,</strong>{' '}
              <strong className="text-green-700">which</strong> made it
              difficult to establish a clear pattern. Despite these{' '}
              <strong className="text-green-700">limitations</strong>, the{' '}
              <strong className="text-green-700">findings</strong> suggest that
              further research <strong className="text-green-700">is</strong>{' '}
              needed in this area of the{' '}
              <strong className="text-green-700">field</strong>.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-2xl rounded-xl border border-mist-200 bg-mist-50 p-5">
          <p className="text-sm leading-relaxed text-ink-600">
            <strong className="text-ink-800">Corrections shown above:</strong>{' '}
            subject–verb agreement (<em>researcher has</em>,{' '}
            <em>data were</em>, <em>research is</em>), commonly confused words
            (<em>affect</em> not <em>effects</em>, <em>there</em> not{' '}
            <em>their</em>), spelling (<em>enough</em>, <em>field</em>),
            pluralisation (<em>factors</em>, <em>limitations</em>,{' '}
            <em>findings</em>, <em>participants</em>), punctuation (semicolon
            and comma placement), and a comma splice corrected with a relative
            clause.
          </p>
        </div>
      </section>

      {/* ───── Turnaround ───── */}
      <section className="border-y border-mist-200 bg-mist-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Clock className="mx-auto mb-3 h-8 w-8 text-brass-600" />
            <h2 className="font-heading text-2xl font-semibold text-ink-950 sm:text-3xl">
              Turnaround times
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              We work around your deadline. Turnaround depends on word count
              and the level of correction needed.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-2xl overflow-hidden rounded-2xl border border-mist-200 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-mist-200 bg-mist-50">
                  <th className="px-6 py-3 text-left font-semibold text-ink-950">
                    Document length
                  </th>
                  <th className="px-6 py-3 text-left font-semibold text-ink-950">
                    Standard
                  </th>
                  <th className="px-6 py-3 text-left font-semibold text-ink-950">
                    Urgent
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mist-100">
                <tr>
                  <td className="px-6 py-3 text-ink-700">Up to 2,000 words</td>
                  <td className="px-6 py-3 text-ink-700">24 hours</td>
                  <td className="px-6 py-3 text-ink-700">Same day</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 text-ink-700">2,000 – 5,000 words</td>
                  <td className="px-6 py-3 text-ink-700">24 – 48 hours</td>
                  <td className="px-6 py-3 text-ink-700">Next day</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 text-ink-700">5,000 – 10,000 words</td>
                  <td className="px-6 py-3 text-ink-700">3 – 5 working days</td>
                  <td className="px-6 py-3 text-ink-700">48 hours</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 text-ink-700">10,000+ words</td>
                  <td className="px-6 py-3 text-ink-700">Quoted on enquiry</td>
                  <td className="px-6 py-3 text-ink-700">Quoted on enquiry</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mx-auto mt-4 max-w-2xl text-center text-xs text-ink-500">
            Exact delivery times are confirmed when you submit your document.
            Urgent requests depend on proofreader availability.
          </p>
        </div>
      </section>

      {/* ───── What we check ───── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brass-600">
            What we check
          </p>
          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
            Every detail reviewed, nothing rewritten
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
            Our proofreaders follow a systematic checklist so nothing is
            missed. Here is what a standard academic proofread covers.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {[
            'Grammar and subject–verb agreement',
            'Spelling and commonly confused words',
            'Punctuation and sentence boundaries',
            'Capitalisation and abbreviation consistency',
            'Tense consistency throughout the document',
            'Typographical errors and double spaces',
            'Formatting consistency (headings, numbering)',
            'In-text citation formatting consistency',
            'British or American English consistency',
          ].map((item) => (
            <div
              key={item}
              className="flex gap-3 border border-mist-200 bg-mist-50/60 p-5"
            >
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-brass-600" />
              <span className="text-sm leading-relaxed text-ink-700">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ───── Related + FAQ ───── */}
      <section className="border-t border-mist-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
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
        </div>
      </section>

      {/* ───── Contact CTA ───── */}
      <section className="bg-ink-950 px-5 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Ready to polish your academic writing?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Send us your document and deadline. We will confirm turnaround,
            pricing and get your proofread copy back to you on time.
          </p>
          <Link
            to="/contact-us"
            className="mt-8 inline-flex rounded-full bg-brass-400 px-7 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-brass-300"
          >
            Get a free quote
          </Link>
        </div>
      </section>
    </>
  )
}
