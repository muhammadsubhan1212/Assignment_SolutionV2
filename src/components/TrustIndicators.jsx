import {
  GraduationCap,
  ShieldCheck,
  Clock,
  Globe2,
  RefreshCw,
  Headphones,
  BookMarked,
  BadgeCheck,
} from 'lucide-react'

const trustItems = [
  { icon: GraduationCap, label: 'Support across academic disciplines' },
  { icon: ShieldCheck, label: 'Careful handling of client information' },
  { icon: Clock, label: 'Clear agreed timelines' },
  { icon: Globe2, label: 'Quotes in available currencies' },
  { icon: RefreshCw, label: 'Transparent revision policy' },
  { icon: Headphones, label: 'Responsive customer support' },
  { icon: BookMarked, label: 'APA · MLA · Harvard · Chicago' },
  { icon: BadgeCheck, label: 'Quality-focused academic services' },
]

export default function TrustIndicators() {
  return (
    <section
      aria-label="Assignment Solution service benefits"
      className="relative w-full overflow-hidden border-b border-mist-200/70 bg-white"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />

      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />

      <div className="py-5">
        <div className="trust-ticker flex w-max gap-12 whitespace-nowrap px-6">
          {[...trustItems, ...trustItems].map(
            ({ icon: Icon, label }, i) => (
              <span
                key={`${label}-${i}`}
                className="flex items-center gap-2.5 text-[13.5px] font-semibold text-ink-700"
                aria-hidden={i >= trustItems.length}
              >
                <Icon
                  size={17}
                  className="text-brass-500"
                  strokeWidth={1.8}
                />
                {label}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  )
}
