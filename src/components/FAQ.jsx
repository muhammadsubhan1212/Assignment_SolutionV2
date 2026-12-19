import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, MessageCircle } from 'lucide-react'
import { brand } from '../data/brand'
import SectionHeading from './SectionHeading'

const faqs = [
  {
    question: 'What academic services does Assignment Solution offer?',
    answer:
      'Assignment Solution offers a range of academic services, including assignment and coursework guidance, essay and case study support, research paper assistance, thesis and dissertation guidance, proofreading, academic editing, referencing, formatting and subject-specific academic support.',
  },
  {
    question: 'Which academic subjects and disciplines do you cover?',
    answer:
      'Our subject areas include business management, accounting and finance, computer science, information technology, engineering, nursing, healthcare, law, marketing, economics, psychology, education, data science, statistics and mathematics. Contact us to discuss your specific subject requirements.',
  },
  {
    question: 'What kind of assignment and coursework support is available?',
    answer:
      'We offer support with understanding assignment briefs, interpreting requirements, planning, research guidance, academic structure, referencing and feedback to help you develop your own work.',
  },
  {
    question: 'Can you provide essay and case study guidance?',
    answer:
      'Yes. Available support includes essay planning, academic structure, research approaches, case study analysis, argument development, referencing and editorial feedback.',
  },
  {
    question: 'Do you offer research paper, thesis and dissertation support?',
    answer:
      'Yes. Our research-related services include research question development, methodology guidance, literature review support, research organisation, dissertation structure, proofreading and academic editing.',
  },
  {
    question: 'What is the difference between proofreading and academic editing?',
    answer:
      'Proofreading focuses on spelling, grammar, punctuation, consistency and readability. Academic editing can also address clarity, organisation, coherence, academic style and presentation while preserving your original ideas.',
  },
  {
    question: 'Can you help me prepare for online quizzes and examinations?',
    answer:
      'We offer exam preparation, subject explanations, revision assistance, practice questions and mock quizzes to help you strengthen your subject knowledge and prepare for assessments.',
  },
  {
    question: 'Do you support international students?',
    answer:
      'Yes. Customers can contact us from the UK, Ireland, Australia, Germany, France, the Netherlands, Spain, Italy, Sweden, Denmark, Belgium, UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman and other locations to discuss service availability.',
  },
  {
    question: 'How much does assignment or academic support cost?',
    answer:
      'Pricing depends on the service, subject, project complexity, length, requirements and deadline. Share your project details with our team to receive a quotation based on your requirements.',
  },
  {
    question: 'How can I request a quotation?',
    answer:
      'Visit our Services page or contact our team. Share your subject, required service, project instructions, expected scope and deadline. We will review your enquiry and explain the available options, quotation and next steps.',
  },
  {
    question: 'How do you protect customer information?',
    answer:
      'We aim to handle customer enquiries and personal information responsibly. Please review our Privacy Policy for details about how information is collected, used and protected.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section-y bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Answers to your academic service questions"
            intro="Learn more about our assignment and coursework support, research services, proofreading, editing, subject coverage, exam preparation and pricing."
          />

          <div className="mt-8 rounded-[22px] border border-mist-200 bg-[#fbfaf7] p-6">
            <p className="text-[15px] font-bold text-ink-950">
              Not sure which service you need?
            </p>

            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-600">
              Tell us about your academic requirements and our team can explain
              the available services and quotation process.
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
