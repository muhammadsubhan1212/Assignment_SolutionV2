import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react'
import { img, imageSize } from '../data/images'

const ease = [0.16, 1, 0.3, 1]

const highlights = [
  { icon: GraduationCap, label: 'Wide range of academic services' },
  { icon: ShieldCheck, label: 'Personalised academic guidance' },
  { icon: CheckCircle2, label: 'Proofreading and expert feedback' },
]

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 85% 20%, rgba(184,149,106,0.22), transparent 60%), radial-gradient(ellipse 60% 60% at 0% 100%, rgba(77,112,137,0.35), transparent 60%)',
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 30%, black, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 30%, black, transparent 75%)',
        }}
      />

      <div className="container-x grid items-center gap-12 pb-20 pt-36 sm:pt-40 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-28 lg:pt-44">
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] py-1.5 pl-1.5 pr-4 text-[12.5px] font-medium text-white/80 backdrop-blur"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brass-400 text-ink-950">
              <BookOpen size={14} />
            </span>
            Your partner for academic support
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease }}
            className="mt-6 font-heading text-[clamp(2.4rem,6.2vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white"
          >
            Academic support.
            <span className="relative mt-2 block italic text-brass-300">
              Built around your needs.
              <svg
                className="absolute -bottom-2 left-0 w-full max-w-[390px] text-brass-400/60"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M2 9c60-6 160-8 296-3"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease }}
            className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/65 sm:text-[17px]"
          >
            One-to-one online tutoring, academic proofreading and editing,
            referencing help and study skills coaching. Get feedback on your
            own work from subject specialists, and learn something with every
            draft.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link to="/services" className="btn btn-brass btn-lg group">
              Explore our services
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>

            <Link to="/contact-us" className="btn btn-ghost-light btn-lg">
              <MessageCircle size={16} />
              Request a quotation
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-7"
          >
            <ul className="flex flex-wrap gap-x-5 gap-y-3">
              {highlights.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-1.5 text-[13px] font-medium text-white/70"
                >
                  <Icon size={15} className="text-brass-300" />
                  {label}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-[520px] lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] sm:aspect-[5/5] lg:aspect-[4/5]">
            <img
              src={img.hero}
              alt="Academic research, study materials and professional educational support"
              className="img-cover ken-burns"
              fetchPriority="high"
              {...imageSize(img.hero)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease }}
            className="absolute -left-3 bottom-8 w-[230px] rounded-2xl border border-white/60 bg-white/95 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)] backdrop-blur sm:-left-8 sm:w-[260px]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <BookOpen size={18} />
              </span>

              <div className="min-w-0">
                <p className="truncate text-[13px] font-bold text-ink-950">
                  Academic support
                </p>
                <p className="text-[11.5px] text-ink-500">
                  Guidance from start to finish
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="h-1.5 flex-1 rounded-full bg-emerald-500" />
              <span className="h-1.5 flex-1 rounded-full bg-emerald-500/70" />
              <span className="h-1.5 flex-1 rounded-full bg-mist-200" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
            className="absolute -right-2 top-8 rounded-2xl border border-white/10 bg-ink-900/90 px-4 py-3 text-white shadow-2xl backdrop-blur sm:-right-6"
          >
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/50">
              Assignment Solution
            </p>
            <p className="mt-0.5 font-heading text-xl font-semibold text-brass-300">
              Learn. Improve.{' '}
            </p>
            <p className="text-[11px] text-white/60">
              Progress with confidence.
            </p>
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </section>
  )
}
