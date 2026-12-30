import LegalLayout, { LegalList } from '../../components/LegalLayout'
import { brand } from '../../data/brand'

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy | Assignment Solution"
      description="Read the Assignment Solution Privacy Policy to understand how we collect, use, store and protect personal information, project files and customer data."
      path="/privacy-policy"
      updated="December 2026"
    >
      <p>
        Assignment Solution collects only the information needed to process orders and communicate with you —
        typically your name, email, phone number, and project files.
      </p>

      <LegalList
        items={[
          'We do not sell personal data to third parties.',
          'Each order receives an internal reference ID for support continuity.',
          'Access to files is limited to staff assigned to your brief.',
          'You may request correction or deletion of personal data by contacting support.',
        ]}
      />

      <p>
        We also count visits to understand how people use this website: which pages are viewed, which site or search
        brought the visitor here, and the country, device and browser used. Vercel Web Analytics counts visits without
        using cookies. Google Analytics sets cookies in your browser and processes this information under Google&apos;s
        own privacy policy. You can block or delete these cookies in your browser settings, and the website will still
        work.
      </p>

      <p>
        The chat assistant on this website is an AI. What you type in it is sent to our chat server and to an AI provider
        (Groq, Cloudflare or OpenRouter) to write the answer. We do not save the conversation unless you share contact details. If you ask to contact us, it may ask for your name, email and phone number. You can say no. If you share an email or phone number, it is emailed to our team together with the chat, so that we can reply to you. It is also used to write your WhatsApp message. Please do not type
        passwords, ID numbers or payment details in the chat.
      </p>

      <p>
        Payment providers may process transaction data under their own policies. Contact {brand.email} for privacy
        requests.
      </p>
    </LegalLayout>
  )
}
