import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { img } from '../data/images'
import { brand } from '../data/brand'
import { breadcrumbs, faqPage } from '../utils/schema'

// Rates are set in PKR per word. Other currencies are rough conversions, shown per 1,000 words.
const STANDARD = { min: 3, max: 4 }
const URGENT = 5

const currencies = [
  { code: 'USD', label: 'US dollar', symbol: '$', perPkr: 1 / 280 },
  { code: 'GBP', label: 'British pound', symbol: '£', perPkr: 1 / 355 },
  { code: 'EUR', label: 'Euro', symbol: '€', perPkr: 1 / 305 },
  { code: 'AED', label: 'UAE dirham', symbol: 'AED ', perPkr: 1 / 76 },
  { code: 'SAR', label: 'Saudi riyal', symbol: 'SAR ', perPkr: 1 / 75 },
  { code: 'QAR', label: 'Qatari riyal', symbol: 'QAR ', perPkr: 1 / 77 },
  { code: 'AUD', label: 'Australian dollar', symbol: 'A$', perPkr: 1 / 185 },
  { code: 'CAD', label: 'Canadian dollar', symbol: 'C$', perPkr: 1 / 205 },
]

const per1000 = (pkrPerWord, perPkr) => Math.round(pkrPerWord * 1000 * perPkr)
const fmt = (n) => n.toLocaleString('en-US')

const faqs = [
  {
    question: 'How much does academic support cost at Assignment Solution?',
    answer:
      'Standard support costs PKR 3 to 4 per word, which is PKR 3,000 to 4,000 per 1,000 words (about USD 11 to 14 or GBP 8 to 11). Urgent work costs PKR 5 per word, about USD 18 or GBP 14 per 1,000 words. These rates are not fixed: large or bulk orders get a lower price and we are happy to discuss it.',
  },
  {
    question: 'Do you give discounts on bulk or long orders?',
    answer:
      'Yes. Dissertations, long projects, several assignments at once and semester-long tutoring are priced as a bulk package, which works out cheaper than the per-word rate. Send the details on WhatsApp and we will suggest a package.',
  },
  {
    question: 'What counts as urgent?',
    answer:
      'Urgent means you need it within 24 to 48 hours. Anything with a longer deadline is charged at the standard rate.',
  },
  {
    question: 'Can I pay in my own currency?',
    answer:
      'Yes. Rates are set in Pakistani rupees, and we can quote in US dollars, pounds, euros, dirhams, riyals and other currencies. Converted prices on this page are approximate and the exact amount is confirmed in your quote.',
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
        description="Simple, low pricing for academic support: PKR 3 to 4 per word standard, PKR 5 per word urgent, with bulk packages. Approx prices in USD, GBP, AED, SAR and more."
        path="/pricing"
        schema={[breadcrumbs([{ name: 'Pricing', path: '/pricing' }]), faqPage(faqs)]}
      />
      <PageHeader eyebrow="Pricing" title="Simple, affordable pricing" crumbs={[{ label: 'Pricing' }]} image={img.organized} />

      <section className="bg-mist-50">
        <div className="mx-auto max-w-4xl space-y-12 px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="space-y-4 text-[15px] leading-[1.8] text-ink-600">
            <p className="text-[17px] text-ink-950">
              Standard support costs <strong>PKR 3 to 4 per word</strong>, and urgent work costs{' '}
              <strong>PKR 5 per word</strong>. Bulk orders get a lower package price.
            </p>
            <p>
              These prices are a starting guide, not a fixed rate card. Long projects, dissertations and bigger
              orders are priced as a bulk package, and specialist work may be quoted differently. Whatever your
              budget, message us and we can talk about it.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {[
              { name: 'Standard', price: `PKR ${STANDARD.min} to ${STANDARD.max}`, unit: 'per word', note: `PKR ${fmt(STANDARD.min * 1000)} to ${fmt(STANDARD.max * 1000)} per 1,000 words. Deadlines longer than 48 hours.` },
              { name: 'Urgent', price: `PKR ${URGENT}`, unit: 'per word', note: `PKR ${fmt(URGENT * 1000)} per 1,000 words. Needed within 24 to 48 hours.` },
              { name: 'Bulk package', price: 'Lower price', unit: 'on request', note: 'Dissertations, long projects, several assignments or semester tutoring. Ask for a package quote.' },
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
            <h2 className="font-heading text-2xl font-semibold text-ink-950">Prices in your currency (per 1,000 words)</h2>
            <p className="text-[14px] text-ink-500">
              Approximate conversions from PKR, December 2026. Your quote confirms the exact amount.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-ink-100 bg-white">
              <table className="w-full min-w-[480px] text-left text-[14.5px]">
                <thead className="bg-mist-100 text-ink-950">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">Currency</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Standard</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Urgent</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-ink-100">
                    <td className="px-5 py-3 font-medium text-ink-950">PKR (Pakistani rupee)</td>
                    <td className="px-5 py-3">PKR {fmt(STANDARD.min * 1000)} – {fmt(STANDARD.max * 1000)}</td>
                    <td className="px-5 py-3">PKR {fmt(URGENT * 1000)}</td>
                  </tr>
                  {currencies.map((c) => (
                    <tr key={c.code} className="border-t border-ink-100">
                      <td className="px-5 py-3 font-medium text-ink-950">{c.code} ({c.label})</td>
                      <td className="px-5 py-3">
                        approx {c.symbol}{per1000(STANDARD.min, c.perPkr)} – {per1000(STANDARD.max, c.perPkr)}
                      </td>
                      <td className="px-5 py-3">approx {c.symbol}{per1000(URGENT, c.perPkr)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
