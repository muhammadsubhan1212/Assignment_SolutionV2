import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, MessageCircle } from 'lucide-react'
import { brand } from '../data/brand'
import SectionHeading from './SectionHeading'

const faqs = [
  {
    question: 'What services does Assignment Solution provide?',
    answer:
      'Assignment Solution offers a range of academic services, including assignment and coursework guidance, essay support, case study assistance, research paper and dissertation guidance, proofreading, academic editing, referencing, formatting and subject-specific academic support.',
  },
  {
    question: 'Which subjects do you cover?',
    answer:
      'We cover a wide range of academic disciplines, including business management, accounting and finance, computer science, information technology, engineering, nursing, healthcare, law, marketing, economics, psychology, education, data science, statistics and mathematics.',
  },
  {
    question: 'Do you provide assignment and coursework support?',
    answer:
      'Yes. We provide academic assistance tailored to assignment briefs, coursework requirements and subject areas. Our support can include understanding requirements, planning, research guidance, feedback and improving your own academic work.',
  },
  {
    question: 'Can you help with essays and case studies?',
    answer:
      'Yes. We offer support with essay planning, academic structure, research approaches, case study analysis, argument development, referencing and editorial feedback.',
  },
  {
    question: 'Do you provide research paper and dissertation support?',
    answer:
      'Yes. Our research-related services include research question development, methodology guidance, literature review support, research organisation, dissertation structure, proofreading and academic editing.',
  },
  {
    question: 'Do you offer proofreading and academic editing?',
    answer:
      'Yes. Proofreading focuses on spelling, grammar, punctuation, consistency and readability. Academic editing can also address clarity, organisation, coherence, academic style and presentation while preserving your original ideas.',
  },
  {
    question: 'Can you help me prepare for quizzes and examinations?',
    answer:
      'Yes. We can provide exam preparation, subject explanations, revision assistance, practice questions and mock quizzes to help you strengthen your understanding and prepare for assessments.',
  },
  {
    question: 'Do you provide support to international students?',
    answer:
      'Yes. Students can contact us from the UK, Ireland, Australia, Germany, France, the Netherlands, UAE, Saudi Arabia, Qatar and other locations to discuss service availability and their requirements.',
  },
  {
    question: 'How much do your academic services cost?',
    answer:
      'Pricing depends on the service, subject, project complexity, length, requirements and deadline. Contact our team with your project details to discuss a suitable quotation.',
  },
  {
    question: 'How do I request a service?',
    answer:
      'Visit our Services page or contact our team. Share your subject, service requirements, project details and deadline. We will review your enquiry and explain the available options and next steps.',
  },
  {
    question: 'How do you handle my personal information?',
    answer:
      'We aim to handle enquiries and personal information responsibly. Please review our Privacy Policy for further information about how your information is collected, used and protected.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section-y bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="Everything you need to know about our academic services"
            intro="Find answers about our assignment support, research services, proofreading, editing, subject coverage, exam preparation and pricing."
          />

          <div className="mt-8 rounded-[22px] border border-mist-200 bg-[#fbfaf7] p-6">
            <p className="text-[15px] font-bold text-ink-950">
              Need help choosing a service?
            </p>

            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-600">
              Contact our team to discuss your requirements and receive
              information about available services.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={`https://wa.me/${brand.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ink btn-sm"
              >
                <MessageCircle size={15} />
                WhatsApp us
              </a>

              <Link to="/contact-us" className="btn btn-outline btn-sm">
                Send a message
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const open = openIndex === index

            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors ${
                  open
                    ? 'border-brass-200 bg-brass-50/50'
                    : 'border-mist-200 bg-white hover:border-mist-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  aria-expanded={open}
                >
                  <span className="text-[15.5px] font-bold text-ink-950 sm:text-[16.5px]">
                    {faq.question}
                  </span>

                  <motion.span
                    animate={{ rotate: open ? 45 : 0 }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      open
                        ? 'bg-ink-950 text-white'
                        : 'bg-mist-100 text-ink-700'
                    }`}
                  >
                    <Plus size={16} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 pr-14 text-[14.5px] leading-relaxed text-ink-600 sm:px-6">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
