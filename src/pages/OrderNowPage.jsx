import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { ArrowRight, ShieldCheck, Clock, RefreshCw } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { Field, Input, Select, Textarea } from '../components/Field'
import { useFare } from '../hooks/useFare'
import { useCurrency } from '../context/CurrencyContext'
import { submitOrder } from '../services/fareService'
import { isValidEmail } from '../utils/helpers'
import {
  paperTypes,
  academicLevels,
  deadlines,
  wordOptions,
  WORDS_PER_PAGE,
  referenceStyles,
  subjectGroups,
  countryList,
} from '../data/orderOptions'
import { img } from '../data/images'

const trustItems = [
  { icon: ShieldCheck, text: 'Confidential customer enquiries' },
  { icon: RefreshCw, text: 'Revision support within agreed terms' },
  { icon: Clock, text: 'Deadline-focused service' },
]

export default function OrderNowPage() {
  const [submitting, setSubmitting] = useState(false)
  const { formatPrice, currencyCode } = useCurrency()

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      country: 'United Kingdom',
      paperType: paperTypes[0],
      academicLevel: 1,
      subject: 'Business',
      deadline: 1,
      words: 1250,
      referenceStyle: 'Harvard',
      paperTopic: '',
      instructions: '',
      website: '',
    },
  })

  const levelId = Number(watch('academicLevel'))
  const deadlineId = Number(watch('deadline'))
  const words = Number(watch('words'))
  const paperType = watch('paperType')

  const quote = useFare(levelId, deadlineId, words, paperType, 'words')

  const {
    total,
    writingGross,
    deskFee,
    volumeSaved,
    urgencyFee,
    pages,
    loading,
  } = quote

  const onSubmit = async (values) => {
    setSubmitting(true)

    try {
      const result = await submitOrder({
        ...values,
        academicLevelLabel: academicLevels.find(
          (l) => l.id === Number(values.academicLevel)
        )?.label,
        deadlineLabel: deadlines.find(
          (d) => d.id === Number(values.deadline)
        )?.label,
        pages: values.words / WORDS_PER_PAGE,
        amountUSD: total.toFixed(2),
        currency: currencyCode,
      })

      if (!result.success) {
        toast.error(result.message)
        return
      }

      toast.success(result.message, { duration: 7000 })
      reset()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Seo
        title="Order Academic Services | Assignment Solution"
        description="Request assignment and coursework guidance, essay support, research assistance, dissertation editing, proofreading and academic services. Get an estimated price based on your requirements."
        path="/order-now"
        keywords="assignment help, coursework guidance, essay support, research paper guidance, dissertation support, academic proofreading, academic editing, academic services, Assignment Solution"
      />

      <PageHeader
        eyebrow="Our academic services"
        title="Tell us about your requirements"
        subtitle="Select your service, subject, academic level and deadline. Your estimated price updates automatically. The initial payment is 50%, with the remaining balance due according to the agreed service terms."
        crumbs={[{ label: 'Order Now' }]}
        image={img.orderLaptop2}
      />

      <div className="bg-[#fbfaf7]">
        <div className="container-x py-12 sm:py-16">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start lg:gap-10"
            noValidate
          >
            <div className="space-y-6">
              <div
                aria-hidden
                className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
              >
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <fieldset className="card p-5 sm:p-8">
                <legend className="float-left mb-2 w-full font-heading text-xl font-semibold text-ink-950">
                  Service details
                </legend>

                <div className="clear-both grid gap-5 pt-2">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Service type" htmlFor="paperType">
                      <Select id="paperType" {...register('paperType')}>
                        {paperTypes.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </Select>
                    </Field>

                    <Field label="Academic level" htmlFor="academicLevel">
                      <Select
                        id="academicLevel"
                        {...register('academicLevel')}
                      >
                        {academicLevels.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.label}
                          </option>
                        ))}
                      </Select>
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Subject" htmlFor="subject">
                      <Select id="subject" {...register('subject')}>
                        {subjectGroups.map((g) => (
                          <optgroup key={g.label} label={g.label}>
                            {g.options.map((o) => (
                              <option key={o} value={o}>
                                {o}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </Select>
                    </Field>

                    <Field
                      label="Referencing style"
                      htmlFor="referenceStyle"
                    >
                      <Select
                        id="referenceStyle"
                        {...register('referenceStyle')}
                      >
                        {referenceStyles.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </Select>
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Deadline" htmlFor="deadline">
                      <Select id="deadline" {...register('deadline')}>
                        {deadlines.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.label}
                          </option>
                        ))}
                      </Select>
                    </Field>

                    <Field label="Length (words)" htmlFor="words">
                      <Select id="words" {...register('words')}>
                        {wordOptions.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </Select>
                    </Field>
                  </div>

                  <Field
                    label="Topic / title"
                    error={errors.paperTopic?.message}
                    htmlFor="paperTopic"
                  >
                    <Input
                      id="paperTopic"
                      placeholder="e.g. The impact of remote work on team productivity"
                      invalid={!!errors.paperTopic}
                      {...register('paperTopic', {
                        required: 'Please add a topic or title',
                      })}
                    />
                  </Field>

                  <Field
                    label="Instructions"
                    hint="Add your requirements, research questions, sources, rubric notes or formatting preferences."
                    htmlFor="instructions"
                  >
                    <Textarea
                      id="instructions"
                      rows={5}
                      placeholder="Describe the service and support you require..."
                      {...register('instructions')}
                    />
                  </Field>
                </div>
              </fieldset>

              <fieldset className="card p-5 sm:p-8">
                <legend className="float-left mb-2 w-full font-heading text-xl font-semibold text-ink-950">
                  Your contact details
                </legend>

                <div className="clear-both grid gap-5 pt-2">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Full name"
                      error={errors.name?.message}
                      htmlFor="name"
                    >
                      <Input
                        id="name"
                        invalid={!!errors.name}
                        {...register('name', {
                          required: 'Name is required',
                        })}
                      />
                    </Field>

                    <Field
                      label="Email"
                      error={errors.email?.message}
                      htmlFor="email"
                    >
                      <Input
                        id="email"
                        type="email"
                        invalid={!!errors.email}
                        {...register('email', {
                          required: 'Email is required',
                          validate: (v) =>
                            isValidEmail(v) || 'Enter a valid email',
                        })}
                      />
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Phone"
                      error={errors.phone?.message}
                      htmlFor="phone"
                    >
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+44 …"
                        invalid={!!errors.phone}
                        {...register('phone', {
                          required: 'Phone is required',
                        })}
                      />
                    </Field>

                    <Field label="Country" htmlFor="country">
                      <Select id="country" {...register('country')}>
                        {countryList.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </Select>
                    </Field>
                  </div>
                </div>
              </fieldset>
            </div>

            <aside className="lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-[24px] bg-ink-950 shadow-[0_30px_70px_-24px_rgba(21,37,54,0.55)]">
                <div className="border-b border-white/10 px-6 py-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-300">
                    Price estimate
                  </p>

                  <h2 className="mt-1 font-heading text-lg font-bold tracking-tight text-white">
                    Service summary
                  </h2>

                  <p className="mt-1 text-[13px] text-white/50">
                    Live price estimate based on your selected requirements.
                  </p>
                </div>

                <div className="space-y-3 px-6 py-5 text-sm">
                  <Row label="Service" value={paperType} />

                  <Row
                    label="Length"
                    value={`${Number(words).toLocaleString()} words · ${pages} pages`}
                  />

                  <Row
                    label="Level"
                    value={
                      academicLevels.find((l) => l.id === levelId)?.label
                    }
                  />

                  <Row
                    label="Deadline"
                    value={deadlines.find((d) => d.id === deadlineId)?.label}
                  />

                  <div className="my-1 border-t border-white/10" />

                  <Row
                    label={`Service (${formatPrice(quote.ratePer100)}/100 words)`}
                    value={loading ? '…' : formatPrice(writingGross)}
                  />

                  {volumeSaved > 0 && (
                    <Row
                      label="Volume adjustment"
                      value={`−${formatPrice(volumeSaved)}`}
                    />
                  )}

                  <Row
                    label="Desk & QA"
                    value={loading ? '…' : formatPrice(deskFee)}
                  />

                  {urgencyFee > 0 && (
                    <Row
                      label="Urgency"
                      value={`+${formatPrice(urgencyFee)}`}
                    />
                  )}

                  <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-4">
                    <span className="text-[13px] font-medium text-white/50">
                      Estimated total
                    </span>

                    <motion.span
                      key={loading ? 'l' : total}
                      initial={{ opacity: 0.4, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-heading text-2xl font-bold tabular-nums tracking-tight text-brass-300"
                    >
                      {loading ? '—' : formatPrice(total)}
                    </motion.span>
                  </div>

                  {currencyCode !== 'USD' && !loading && (
                    <p className="text-[11px] text-white/35">
                      ≈ ${total.toFixed(2)} USD · payment processed in USD.
                    </p>
                  )}
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-brass btn-lg group w-full disabled:opacity-60"
                  >
                    {submitting ? 'Submitting request…' : 'Submit order request'}

                    {!submitting && (
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    )}
                  </button>

                  <div className="mt-5 space-y-2.5">
                    {trustItems.map((t) => {
                      const Icon = t.icon

                      return (
                        <div
                          key={t.text}
                          className="flex items-center gap-2.5 text-[12.5px] text-white/55"
                        >
                          <Icon size={14} className="text-brass-400" />
                          {t.text}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </aside>
          </form>
        </div>
      </div>
    </>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-white/50">{label}</span>
      <span className="text-right font-medium text-white/90">{value}</span>
    </div>
  )
}
