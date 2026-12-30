import { brand } from '../data/brand'

// The shared chat backend. The AI keys live there, never in this website.
const CHAT_API =
  import.meta.env.VITE_CHAT_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:4000' : 'https://websites-chat-api.vercel.app')

/** Sends the conversation and returns { text, whatsapp, page }. Never throws. */
export async function getSmartReply(messages, retry = true) {
  try {
    const res = await fetch(`${CHAT_API}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        site: 'assignment-solution',
        messages: messages.slice(-30).map((m) => ({ role: m.from === 'user' ? 'user' : 'assistant', content: m.text })),
      }),
      signal: AbortSignal.timeout(30000),
    })
    const data = await res.json()
    if (!data.reply) throw new Error('No reply')
    return {
      text: data.reply,
      whatsapp: data.whatsapp,
      message: data.message,
      page: data.page && { label: data.page.label, path: new URL(data.page.url).pathname },
    }
  } catch {
    if (retry) {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      return getSmartReply(messages, false)
    }
    return { text: "Sorry, I can't answer right now. Message us on WhatsApp and the team will help you.", whatsapp: 'sales' }
  }
}

/** Both WhatsApp numbers, the better one for this chat first, with a message that is already written from the chat. */
export function whatsappOptions(messages, first = 'sales', message = '') {
  const asked = messages.filter((m) => m.from === 'user').map((m) => m.text).join(' / ').slice(0, 400)
  const text = message || (asked ? `Hi, I was chatting on your website. ${asked}` : 'Hi, I would like some help with my studies.')
  const link = (number) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`
  const options = [
    { id: 'sales', label: 'Quotes and support', href: link(brand.whatsapp) },
    { id: 'technical', label: 'Technical help', href: link(brand.whatsappTechnical) },
  ]
  return first === 'technical' ? options.reverse() : options
}
