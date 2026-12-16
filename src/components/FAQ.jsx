import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, MessageCircle } from 'lucide-react'
import { brand } from '../data/brand'
import SectionHeading from './SectionHeading'

const faqs = [
  {
    question: 'What educational support does Assignment Solution provide?',
    answer:
      'We provide online tutoring, academic proofreading, academic editing, thesis and dissertation editing, research methodology guidance, academic writing coaching, study skills support, English language tutoring, personal statement editing and CV editing.',
  },
  {
    question: 'Can you complete my university assignment or examination?',
    answer:
      'No. We do not complete assessed assignments, examinations, dissertations or other academic work for students to submit as their own. Our services focus on learning, guidance and feedback that help you develop your own skills.',
  },
  {
    question: 'How does online tutoring work?',
    answer:
      'You can contact our team with your subject and learning goals. We can discuss available tutoring arrangements, suitable topics and scheduling before confirming whether support is available.',
  },
  {
    question: 'Can you proofread my own academic writing?',
    answer:
      'Yes. Academic proofreading focuses on grammar, spelling, punctuation, consistency and readability while preserving your original ideas and arguments.',
  },
  {
    question: 'What is the difference between proofreading and editing?',
    answer:
      'Proofreading focuses mainly on language accuracy and presentation. Editing can also provide feedback on sentence clarity, organisation, coherence, academic style and structure.',
  },
  {
    question: 'Do you provide thesis and dissertation support?',
    answer:
      'We offer educational guidance and editorial feedback on work you have written yourself. This may include language, formatting, consistency and clarity reviews. We do not write thesis or dissertation content for submission.',
  },
  {
    question: 'Can you help me understand research methodology?',
    answer:
      'Yes. Research methodology guidance can help you understand research questions, qualitative and quantitative approaches, sampling, data collection and research design.',
  },
  {
    question: 'Can international students use your services?',
    answer:
      'You can contact us from the UK, Ireland, Germany, France, the Netherlands and other locations to discuss available online support and communication arrangements.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Contact our team and explain your subject, learning goals and the type of support you need. We will discuss the available options and next steps.',
  },
  {
    question: 'How do you handle my personal information?',
    answer:
      'We aim to handle enquiries and information responsibly. Please review our Privacy Policy for details about how personal information is collected, used and protected.',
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
            title="Questions about our educational support"
            intro="Learn more about our tutoring, proofreading, editing and academic guidance services."
          />

          <div className="mt-8 rounded-[22px] border border-mist-200 bg-[#fbfaf7] p-6">
            <p className="text-[15px] font-bold text-ink-950">
              Still have a question?
            </p>

            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-600">
              Contact our team to discuss your learning requirements.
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
