import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { img } from '../data/images'
import { brand } from '../data/brand'
import { breadcrumbs, faqPage } from '../utils/schema'

const faqs = [
  {
    question: 'How much does academic support cost at Assignment Solution?',
    answer:
      'Each piece of work is quoted for the subject, level, length and deadline. As a showcase, document support can start from PKR 3 per word, about PKR 3,000 or USD 11 per 1,000 words. That is a starting example, not a fixed rate. We confirm the price before any work starts.',
  },
  {
    question: 'Do you give discounts on bulk or long orders?',
    answer:
      'Yes. Dissertations, long projects, several assignments at once and semester-long tutoring are priced as a bulk package, which works out cheaper than the per-word rate. Send the details on WhatsApp and we will suggest a package.',
  },
  {
    question: 'What counts as urgent?',
    answer:
      'Urgent means you need it within 24 to 48 hours. A short deadline can change the quote. We tell you the price before any work starts.',
  },
  {
    question: 'Can I pay in my own currency?',
    answer:
      'Yes. We can quote in Pakistani rupees, US dollars, pounds, euros, dirhams, riyals and other currencies. The exact amount is confirmed in your quote.',
  },
  {
    question: 'Are these prices final?',
    answer:
      'No. They are a starting guide, not a fixed price list. Complex subjects, specialist topics or unusual requirements may be quoted differently, and we can always talk about the price before you decide.',
  },
]

export default function PricingPage() {
  return (
    <>
      <Seo
        title="Pricing"
        description="Academic support is quoted for your work. Showcase starting point: from PKR 3 per word. The exact price is confirmed before any work starts."
        path="/pricing"
        schema={[breadcrumbs([{ name: 'Pricing', path: '/pricing' }]), faqPage(faqs)]}
      />
      <PageHeader eyebrow="Pricing" title="A custom price for your work" crumbs={[{ label: 'Pricing' }]} image={img.organized} />

      <section className="bg-mist-50">
        <div className="mx-auto max-w-4xl space-y-12 px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="space-y-4 text-[15px] leading-[1.8] text-ink-600">
            <p className="text-[17px] text-ink-950">
              Prices are made for the work, not taken from a public rate card. As a showcase, document support can start from{' '}
              <strong>PKR 3 per word</strong>.
            </p>
            <p>
              The exact price depends on the subject, level, length and deadline. Long projects and tutoring are quoted as a package. We confirm the amount before any work starts, in the currency you prefer.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { name: 'Document support', price: 'From PKR 3', unit: 'per word', note: 'A showcase starting point, about PKR 3,000 or USD 11 per 1,000 words. Your quote can differ.' },
              { name: 'Custom package', price: 'Quoted for you', unit: 'after we see the brief', note: 'Dissertations, long projects, several pieces of work, or tutoring. Ask and we will price that job.' },
            ].map((plan) => (
              <div key={plan.name} className="rounded-2xl border border-ink-100 bg-white p-6">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-brass-600">{plan.name}</p>
                <p className="mt-3 font-heading text-2xl font-semibold text-ink-950">{plan.price}</p>
                <p className="text-[14px] text-ink-500">{plan.unit}</p>
                <p className="mt-4 text-[14px] leading-relaxed text-ink-600">{plan.note}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-ink-950">Pricing questions</h2>
            {faqs.map((f) => (
              <div key={f.question} className="rounded-2xl border border-ink-100 bg-white p-5">
                <h3 className="font-semibold text-ink-950">{f.question}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-600">{f.answer}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-ink-950 p-8 text-white">
            <p className="font-heading text-xl font-semibold">Not sure what it will cost?</p>
            <p className="mt-2 text-[14.5px] text-white/75">
              Send your word count, subject and deadline and we&apos;ll reply with a price. Nothing is fixed, so ask
              if you need a better deal.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Hi, I would like a price for my work.')}`}
                className="rounded-full bg-brass-400 px-6 py-3 text-sm font-semibold text-ink-950"
              >
                Get a price on WhatsApp
              </a>
              <Link to="/contact-us" className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold">
                Contact form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
