import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, MessageCircle } from 'lucide-react'
import { brand } from '../data/brand'
import SectionHeading from './SectionHeading'

const faqs = [
  {
    question: 'What academic services does Assignment Solution provide?',
    answer:
      'We provide a wide range of paid academic support services, including assignment and coursework guidance, essay support, case study guidance, research paper and proposal guidance, thesis and dissertation support, proofreading, editing, formatting, referencing and subject-specific academic assistance.',
  },
  {
    question: 'Can you help with university assignments and coursework?',
    answer:
      'Yes. We provide assignment and coursework support tailored to your subject and requirements. This can include understanding the assignment brief, research direction, planning, structuring, academic guidance and feedback on your own work.',
  },
  {
    question: 'Do you provide essay, research paper and dissertation support?',
    answer:
      'Yes. We support students with essay planning, research direction, literature review guidance, research proposals, methodology guidance, thesis and dissertation editing, and academic feedback.',
  },
  {
    question: 'Do you offer proofreading, editing and formatting?',
    answer:
      'Yes. Our editorial services include grammar and spelling checks, sentence clarity, academic style, structure, consistency, formatting and referencing. We aim to preserve your original ideas and academic voice.',
  },
  {
    question: 'Can you help with different subjects and academic levels?',
    answer:
      'We support a range of academic subjects and learning requirements. Share your subject, academic level and specific requirements with our team so we can discuss the appropriate support available.',
  },
  {
    question: 'Do you provide help with quizzes and examinations?',
    answer:
      'We offer exam preparation, practice questions, revision support and explanations of difficult topics. We do not take live examinations or complete graded assessments on behalf of students.',
  },
  {
    question: 'How much do your academic services cost?',
    answer:
      'Pricing depends on the service, subject, scope of work, academic level, requirements and deadline. Contact us with your details to receive a quotation before proceeding.',
  },
  {
    question: 'How can I place an order?',
    answer:
      'Contact our team through WhatsApp or the website contact form. Share your requirements, subject, instructions and deadline. We will review your enquiry, discuss the available service and provide the next steps.',
  },
  {
    question: 'Do you accept international clients?',
    answer:
      'Yes. We welcome enquiries from students in the UK, Ireland, Europe, Australia, the UAE, Saudi Arabia, Qatar and other international locations. Contact us to discuss your requirements and available online support.',
  },
  {
    question: 'Can you work with specific university guidelines and referencing styles?',
    answer:
      'Yes. You can share your university guidelines, assignment brief and preferred referencing style, such as APA, Harvard, MLA, Chicago or IEEE. We will review the requirements when discussing your service.',
  },
  {
    question: 'How do you handle deadlines and urgent requests?',
    answer:
      'Please provide your deadline when contacting us. We review the scope and timeframe before confirming availability. Urgent requests are subject to availability.',
  },
  {
    question: 'How do you protect my personal information?',
    answer:
      'We aim to handle customer enquiries and shared information responsibly. Please read our Privacy Policy to understand how personal information is collected, used and protected.',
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
            intro="Explore our assignment, coursework, essay, research, dissertation, proofreading and editing services. Find out how to get started, request a quotation and discuss your requirements."
          />

          <div className="mt-8 rounded-[22px] border border-mist-200 bg-[#fbfaf7] p-6">
            <p className="text-[15px] font-bold text-ink-950">
              Have a project or assignment in mind?
            </p>

            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-600">
              Share your requirements with our team and receive information
              about available services and pricing.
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
                Request a quotation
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
