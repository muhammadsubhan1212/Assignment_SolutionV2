import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Check,
  ArrowUpRight,
  FileText,
  MessageSquare,
  Pencil,
  CheckCircle2,
  Clock,
} from 'lucide-react'
import Seo from '../components/Seo'
import Accordion from '../components/Accordion'
import { SITE, ORG_ID, breadcrumbs, faqPage } from '../utils/schema'
import { img, servicePhotos, imageSize } from '../data/images'
import { allServiceEntries } from '../data/servicesContent'

const SEO_TITLE = 'Academic Editing'
const SEO_DESC =
  'Academic editing improves the clarity, structure, flow and academic tone of your essays, dissertations and coursework. We refine your writing without changing your ideas.'

const faqs = [
  {
    q: 'What is the difference between editing and proofreading?',
    a: 'Proofreading corrects surface-level errors such as grammar, spelling and punctuation. Editing goes deeper: it addresses sentence structure, clarity, word choice, paragraph flow and academic tone. If your ideas are strong but your writing feels unclear or disjointed, editing is the service you need. We offer both separately so you can choose the level of feedback that fits your work.',
  },
  {
    q: 'How is academic editing different from thesis or dissertation guidance?',
    a: 'Thesis and dissertation guidance helps with the research process — planning chapters, choosing a methodology, organising your argument across a long document. Academic editing focuses on the writing itself: making sentences clearer, improving transitions, tightening academic tone and ensuring each paragraph communicates its point effectively. You might use both services at different stages of your project.',
  },
  {
    q: 'Will you rewrite my work or change my arguments?',
    a: 'No. Our editors improve how your ideas are expressed, not what those ideas are. Your arguments, conclusions and evidence stay exactly as you wrote them. Every change is tracked so you can see what was adjusted and why, and you accept or reject each edit before submitting.',
  },
  {
    q: 'What types of documents can you edit?',
    a: 'We edit essays, dissertations, thesis chapters, coursework, research papers, literature reviews, case studies, lab reports, reflective writing and personal statements. If your document type is not listed, get in touch and we will confirm whether we can help.',
  },
  {
    q: 'Can I request editing and proofreading together?',
    a: 'Yes. Many students choose a combined edit-and-proofread package. The editor first addresses clarity, structure and tone, then makes a second pass for grammar, spelling and punctuation. This gives you the deepest level of feedback in a single turnaround.',
  },
  {
    q: 'How long does academic editing take?',
    a: 'Standard turnaround is 48 to 72 hours for documents up to 5,000 words. Longer documents such as dissertation chapters typically take 4 to 7 working days. We also offer an urgent service for shorter pieces. Exact timelines are confirmed when you place your order.',
  },
]

const steps = [
  {
    icon: FileText,
    title: 'Submit your document',
    description:
      'Upload your work through our contact form or WhatsApp. Let us know your deadline, word count, subject area and any specific concerns — for example, feedback from a supervisor that you want addressed.',
  },
  {
    icon: MessageSquare,
    title: 'Editor assigned',
    description:
      'We match your document with an editor experienced in your discipline and academic level. They read the full document before making any changes so they understand your argument and structure.',
  },
  {
    icon: Pencil,
    title: 'In-depth editing',
    description:
      'Your editor works through every paragraph, improving sentence clarity, tightening word choice, strengthening transitions and ensuring the academic tone is consistent. Changes are tracked and marginal comments explain the reasoning behind significant edits.',
  },
  {
    icon: CheckCircle2,
    title: 'Delivery and review',
    description:
      'You receive the edited document with tracked changes, marginal comments and a short editorial summary highlighting patterns in your writing. Accept or reject each change before submitting your work.',
  },
]

const whoCards = [
  {
    heading: 'Undergraduate students',
    text: 'Submitting essays or coursework and want feedback beyond basic grammar — clearer sentences, better flow and a stronger academic voice.',
  },
  {
    heading: 'Postgraduate researchers',
    text: 'Working on a dissertation or thesis chapter where clarity and precision matter as much as the research itself.',
  },
  {
    heading: 'International students',
    text: 'Writing in English as a second language and need help with phrasing, sentence structure and academic register, not just spelling.',
  },
  {
    heading: 'Students repeating or resubmitting',
    text: 'Received feedback about unclear writing, poor structure or weak academic tone and want targeted improvements before resubmission.',
  },
]

const editingChecklist = [
  { category: 'Clarity and readability', items: ['Sentence clarity and conciseness', 'Removal of unnecessary repetition', 'Word choice and precision'] },
  { category: 'Structure and flow', items: ['Paragraph transitions and logical flow', 'Topic sentences and paragraph unity', 'Argument progression across sections'] },
  { category: 'Academic tone', items: ['Formal register and hedging language', 'Objective phrasing and passive/active balance', 'Consistent terminology throughout'] },
]

const related = allServiceEntries
  .filter(
    (s) =>
      (s.category === 'Proofreading and Editing' ||
        s.slug === 'thesis-dissertation-guidance') &&
      s.slug !== 'academic-editing'
  )
  .slice(0, 3)

export default function AcademicEditingPage() {
  return (
    <>
      <Seo
        title="Academic Editing Services for Students & Researchers"
        description={SEO_DESC}
        path="/academic-editing"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: SEO_TITLE,
            serviceType: 'Proofreading and Editing',
            description: SEO_DESC,
            url: `${SITE}/academic-editing`,
            provider: { '@id': ORG_ID },
            areaServed: 'Worldwide',
            audience: {
              '@type': 'EducationalAudience',
              educationalRole: 'student',
            },
          },
          breadcrumbs([
            { name: 'Services', path: '/services' },
            { name: SEO_TITLE, path: '/academic-editing' },
          ]),
          faqPage(faqs),
        ]}
      />

      {/* ───── Hero ───── */}
      <section className="border-b border-mist-200">
        <div className="grid lg:grid-cols-2">
          <div className="relative overflow-hidden bg-ink-950">
            <img
              src={img.editorDocs}
              alt="Editor reviewing an academic document on screen"
              className="absolute inset-0 h-full w-full object-cover opacity-30"
              {...imageSize(img.editorDocs)}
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
                className="max-w-[18ch] font-heading text-[2.1rem] font-extrabold leading-tight tracking-tight text-white md:text-[2.6rem]"
              >
                Academic editing that sharpens your writing
              </motion.h1>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/70">
                Your ideas deserve writing that does them justice. Academic
                editing improves sentence clarity, paragraph flow, word choice
                and academic tone — without changing what you are saying. You
                keep full control through tracked changes and editorial comments.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center rounded-full bg-brass-400 px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-brass-300"
                >
                  Get an editing quote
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
                Deeper than proofreading
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold text-ink-950">
                Editing goes beyond grammar
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                Proofreading catches surface errors. Editing addresses the way
                your ideas are communicated — restructuring tangled sentences,
                choosing more precise words, smoothing transitions between
                paragraphs and ensuring the whole document reads in a consistent
                academic voice. The result is writing that is not only correct
                but clear and confident.
              </p>
              <ul className="mt-7 space-y-4">
                {[
                  'Sentence clarity and word choice',
                  'Paragraph flow and transitions',
                  'Academic tone and register',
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

      {/* ───── Editing vs proofreading vs guidance ───── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brass-600">
            Understanding the difference
          </p>
          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
            Editing, proofreading or guidance — which do you need?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
            Each service targets a different stage of your writing. Choosing the
            right one saves time and gets you the feedback that matters most.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-mist-200 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-mist-200 bg-mist-50">
                <th className="px-5 py-3 text-left font-semibold text-ink-950">
                  Service
                </th>
                <th className="px-5 py-3 text-left font-semibold text-ink-950">
                  Focus
                </th>
                <th className="px-5 py-3 text-left font-semibold text-ink-950">
                  Best when
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-mist-100">
              <tr className="bg-brass-50/40">
                <td className="px-5 py-3 font-semibold text-ink-900">
                  Academic Editing
                </td>
                <td className="px-5 py-3 text-ink-700">
                  Sentence clarity, flow, word choice, academic tone, transitions
                </td>
                <td className="px-5 py-3 text-ink-700">
                  Your draft is complete but reads unclearly or has been flagged
                  for weak academic writing
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-semibold text-ink-900">
                  <Link
                    to="/academic-proofreading"
                    className="underline decoration-mist-300 underline-offset-2 hover:decoration-brass-400"
                  >
                    Proofreading
                  </Link>
                </td>
                <td className="px-5 py-3 text-ink-700">
                  Grammar, spelling, punctuation, typographical errors
                </td>
                <td className="px-5 py-3 text-ink-700">
                  Your writing is clear and well-structured but needs a final
                  language check
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-semibold text-ink-900">
                  <Link
                    to="/thesis-dissertation-guidance"
                    className="underline decoration-mist-300 underline-offset-2 hover:decoration-brass-400"
                  >
                    Thesis / Dissertation Guidance
                  </Link>
                </td>
                <td className="px-5 py-3 text-ink-700">
                  Research planning, methodology, chapter organisation, argument
                  structure
                </td>
                <td className="px-5 py-3 text-ink-700">
                  You need help planning or structuring a long research document
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mx-auto mt-4 max-w-3xl text-center text-xs text-ink-500">
          Not sure which service suits your work?{' '}
          <Link
            to="/contact-us"
            className="text-brass-600 underline underline-offset-2"
          >
            Send us your document
          </Link>{' '}
          and we will recommend the right option.
        </p>
      </section>

      {/* ───── Who is this for? ───── */}
      <section className="border-y border-mist-200 bg-mist-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-brass-600">
              Who it's for
            </p>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Academic editing for every stage of study
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
              Whether you are refining a first-year essay or polishing a doctoral
              thesis chapter, editing helps your writing meet the standard your
              research deserves.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whoCards.map((card) => (
              <div
                key={card.heading}
                className="border border-mist-200 bg-white p-6"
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
        </div>
      </section>

      {/* ───── How it works ───── */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-semibold text-ink-950 sm:text-3xl">
              How our editing process works
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              A four-step process that fits around your deadline. You see every
              change and decide what stays.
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
      <section className="border-y border-mist-200 bg-mist-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-brass-600">
              Sample edit
            </p>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
              Before and after editing
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
              The example below shows how academic editing improves clarity and
              flow without changing the writer's argument. Notice the difference
              is not grammar — both versions are grammatically correct — but how
              easily the reader follows the point.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-6 sm:p-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-amber-700">
                Before editing
              </p>
              <p className="text-sm leading-relaxed text-ink-700">
                The study looked at how social media use affects the mental
                health of university students. The results showed that there is a
                relationship between social media use and anxiety levels. The
                research also found that the relationship is stronger in students
                who use social media more than three hours a day. The findings
                are important because they suggest that universities should
                consider the impact of social media on student wellbeing.
              </p>
            </div>

            <div className="rounded-2xl border border-green-200 bg-green-50/40 p-6 sm:p-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-green-700">
                After editing
              </p>
              <p className="text-sm leading-relaxed text-ink-700">
                This study examined the relationship between social media use
                and anxiety levels among university students.{' '}
                <strong className="text-green-700">
                  A significant positive correlation emerged
                </strong>
                , with the association{' '}
                <strong className="text-green-700">
                  proving strongest among participants who reported more than
                  three hours of daily use
                </strong>
                .{' '}
                <strong className="text-green-700">These findings carry</strong>{' '}
                practical implications:{' '}
                <strong className="text-green-700">
                  institutions may benefit from integrating digital-wellbeing
                  awareness
                </strong>{' '}
                into existing student support frameworks.
              </p>
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-2xl rounded-xl border border-mist-200 bg-white p-5">
            <p className="text-sm leading-relaxed text-ink-600">
              <strong className="text-ink-800">What changed:</strong> vague
              phrasing replaced with precise academic language (
              <em>looked at</em> → <em>examined</em>, <em>there is a
              relationship</em> → <em>a significant positive correlation
              emerged</em>), repetitive sentence openings varied, weak hedging
              strengthened (<em>should consider the impact</em> →{' '}
              <em>may benefit from integrating</em>), and four flat sentences
              merged into three with clearer logical progression.
            </p>
          </div>
        </div>
      </section>

      {/* ───── What we improve ───── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brass-600">
            What we improve
          </p>
          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
            Every sentence reviewed, your ideas preserved
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
            Our editors work through three layers of your writing. Each layer
            targets a different dimension of academic quality.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {editingChecklist.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-mist-200 bg-mist-50/60 p-6"
            >
              <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-brass-600">
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brass-600" />
                    <span className="text-sm leading-relaxed text-ink-700">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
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
              Editing takes longer than proofreading because every sentence is
              reviewed for clarity, not just correctness. We work around your
              deadline.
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
                  <td className="px-6 py-3 text-ink-700">48 hours</td>
                  <td className="px-6 py-3 text-ink-700">24 hours</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 text-ink-700">
                    2,000 – 5,000 words
                  </td>
                  <td className="px-6 py-3 text-ink-700">48 – 72 hours</td>
                  <td className="px-6 py-3 text-ink-700">48 hours</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 text-ink-700">
                    5,000 – 10,000 words
                  </td>
                  <td className="px-6 py-3 text-ink-700">4 – 7 working days</td>
                  <td className="px-6 py-3 text-ink-700">3 working days</td>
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
            Urgent requests depend on editor availability.
          </p>
        </div>
      </section>

      {/* ───── Related + FAQ ───── */}
      <section className="bg-white">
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
            Ready to sharpen your academic writing?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Send us your document, deadline and any supervisor feedback you
            want addressed. We will confirm turnaround, pricing and return your
            edited copy on time.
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
