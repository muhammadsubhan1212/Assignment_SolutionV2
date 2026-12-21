import { lazy, Suspense } from 'react'
import Seo from '../components/Seo'
import Hero from '../components/Hero'
import TrustIndicators from '../components/TrustIndicators'
import { homeFaqs } from '../data/faqs'
import { faqPage } from '../utils/schema'

const Services = lazy(() => import('../components/Services'))
const WhyChooseUs = lazy(() => import('../components/WhyChooseUs'))
const HowItWorks = lazy(() => import('../components/HowItWorks'))
const Features = lazy(() => import('../components/Features'))
const Statistics = lazy(() => import('../components/Statistics'))
const Testimonials = lazy(() => import('../components/Testimonials'))
const FAQ = lazy(() => import('../components/FAQ'))
const CTABanner = lazy(() => import('../components/CTABanner'))
const Contact = lazy(() => import('../components/Contact'))

function SectionFallback() {
  return <div className="py-24" />
}

export default function Home() {
  return (
    <>
      <Seo
        title="Online Tutoring & Academic Editing | Assignment Solution"
        description="One-to-one online tutoring, academic proofreading and editing, and study skills coaching. Get feedback on your own work from subject specialists."
        path="/"
        schema={faqPage(homeFaqs)}
      />

      <Hero />

      <TrustIndicators />

      <Suspense fallback={<SectionFallback />}>
        <Services />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <HowItWorks />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <WhyChooseUs />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Features />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Testimonials />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <FAQ />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <CTABanner />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Contact />
      </Suspense>
    </>
  )
}
