import { Link } from 'react-router-dom'
import LegalLayout, { LegalList } from '../../components/LegalLayout'
import { brand } from '../../data/brand'

export default function AcademicIntegrityPage() {
  return (
    <LegalLayout
      title="Academic Integrity Policy"
      description="How Assignment Solution supports learning within university rules: what our tutors and editors do, what we never do, and how to use our help responsibly."
      path="/academic-integrity"
      updated="December 2026"
    >
      <p>
        Assignment Solution helps students learn and improve their own work. Our tutors and editors explain
        concepts, give feedback on drafts you have written, and proofread or edit your writing for clarity,
        grammar, structure and referencing. The ideas, arguments and final submission stay yours.
      </p>

      <h2 className="pt-4 font-heading text-2xl font-semibold text-ink-950">What we do</h2>
      <LegalList
        items={[
          'One-to-one online tutoring that explains topics, methods and assignment briefs.',
          'Feedback on your own drafts: structure, argument, use of evidence and marking criteria.',
          'Proofreading and editing of your own text for language, clarity, consistency and formatting.',
          'Referencing help: showing you how APA, Harvard, MLA, Chicago or IEEE work, and checking your list.',
          'Exam preparation through explanations, practice questions and revision planning.',
        ]}
      />

      <h2 className="pt-4 font-heading text-2xl font-semibold text-ink-950">What we never do</h2>
      <LegalList
        items={[
          'Write, complete or submit assessed work for students.',
          'Take live exams, quizzes or tests, or log in to university systems on your behalf.',
          'Add new arguments, research or content that you then submit as your own.',
          'Help anyone get around plagiarism or AI-detection checks.',
        ]}
      />

      <h2 className="pt-4 font-heading text-2xl font-semibold text-ink-950">Your responsibilities</h2>
      <p>
        Universities set different rules on proofreading, editing and the use of AI tools. Check your
        institution&apos;s academic integrity and proofreading policy before you ask for help, and tell us if it
        limits what an editor may change. We will work within those limits. Where your university requires it,
        declare that you received proofreading or tutoring support.
      </p>

      <h2 className="pt-4 font-heading text-2xl font-semibold text-ink-950">If a request crosses the line</h2>
      <p>
        If we receive a request to produce work for submission or to sit an assessment, we decline it and
        explain what support we can offer instead. Questions about this policy can be sent to{' '}
        <a href={`mailto:${brand.email}`} className="font-semibold text-ink-950 underline">
          {brand.email}
        </a>
        . See also our <Link to="/terms-and-conditions" className="font-semibold text-ink-950 underline">Terms &amp; Conditions</Link>.
      </p>
    </LegalLayout>
  )
}
