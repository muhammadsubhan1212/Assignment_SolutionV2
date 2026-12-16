import { Clock, ShieldCheck, MessageCircle } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import ContactForm from '../components/ContactForm'
import { ContactChannels } from '../components/Contact'
import { socialLinks } from '../data/brand'
import { img } from '../data/images'

const promises = [
  {
    icon: MessageCircle,
    title: 'Personalised enquiries',
    body: 'Tell us about your learning goals and the support you are looking for.',
  },
  {
    icon: Clock,
    title: 'Flexible communication',
    body: 'Contact us through the channel that works best for you.',
  },
  {
    icon: ShieldCheck,
    title: 'Respect for privacy',
    body: 'Your contact details are handled with care.',
  },
]

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us | Educational Support Enquiries"
        description="Contact Assignment Solution to enquire about online tutoring, academic proofreading, editing, research methodology guidance and study support."
        path="/contact-us"
      />

      <PageHeader
        eyebrow="Get in touch"
        title="Let's discuss your learning goals"
        subtitle="Tell us what you are working towards and what kind of educational support would be helpful."
        crumbs={[{ label: 'Contact Us' }]}
        image={img.consultantOnline2}
      />

      <section className="bg-[#fbfaf7] pb-20 pt-12 sm:pb-28 sm:pt-16">
        <div className="container-x grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          <aside className="space-y-6">
            <div className="relative overflow-hidden rounded-[26px] bg-ink-950 p-6 sm:p-8">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 70% 50% at 0% 0%, rgba(184,149,106,0.22), transparent 60%)',
                }}
              />

              <div className="relative">
                <p className="eyebrow eyebrow-light">Direct channels</p>

                <h2 className="mt-3 font-heading text-3xl font-semibold text-white">
                  Talk to our team
                </h2>

                <p className="mb-7 mt-3 text-[14.5px] leading-relaxed text-white/60">
                  Contact us by phone, WhatsApp or email to discuss your
                  educational support needs.
                </p>

                <ContactChannels />

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-6">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/15 px-3.5 py-1.5 text-[12px] font-semibold text-white/70 transition-colors hover:border-brass-400 hover:text-brass-300"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {promises.map(({ icon: Icon, title, body }) => (
                <div key={title} className="card flex items-start gap-4 p-5">
                  <span className="icon-chip h-10 w-10 shrink-0">
                    <Icon size={18} />
                  </span>

                  <div>
                    <p className="text-[15px] font-bold text-ink-950">
                      {title}
                    </p>

                    <p className="mt-0.5 text-[13.5px] text-ink-600">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <div className="card p-6 sm:p-10">
            <p className="eyebrow">Send an enquiry</p>

            <h2 className="mt-3 font-heading text-3xl font-semibold text-ink-950">
              How can we support you?
            </h2>

            <p className="mb-8 mt-2 text-[14.5px] text-ink-600">
              Share your learning goals or describe the educational service
              you are interested in. Our team will review your enquiry.
            </p>

            <ContactForm idPrefix="page" />
          </div>
        </div>
      </section>
    </>
  )
}
