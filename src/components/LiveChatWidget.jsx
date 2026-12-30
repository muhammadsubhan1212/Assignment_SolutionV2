import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send } from 'lucide-react'
import { brand } from '../data/brand'
import { getSmartReply, whatsappOptions } from '../utils/smartReply'

const SUGGESTIONS = ['What can you help me with?', 'How much does it cost?', 'My deadline is close']

export default function LiveChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'agent', text: `Hi! I'm the ${brand.name} AI assistant. What are you working on?` },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    const handler = () => setOpen(true)
    window.addEventListener('as-open-chat', handler)
    return () => window.removeEventListener('as-open-chat', handler)
  }, [])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, open, typing])

  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const ask = async (question) => {
    const text = question.trim()
    if (!text || typing) return
    const next = [...messages, { from: 'user', text }]
    setMessages(next)
    setInput('')
    setTyping(true)
    const reply = await getSmartReply(next)
    setTyping(false)
    setMessages((m) => [...m, { from: 'agent', ...reply }])
  }

  const send = (e) => {
    e.preventDefault()
    ask(input)
  }

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.3 }}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-4 left-4 z-[45] flex h-14 w-14 items-center justify-center rounded-full bg-ink-950 text-white ring-1 ring-white/20 shadow-xl shadow-ink-950/30 transition-colors hover:bg-ink-800 active:scale-95 sm:bottom-6 sm:left-6 sm:h-12 sm:w-12 lg:bottom-6"
        aria-label={open ? 'Close live chat' : 'Open live chat'}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={20} />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <MessageCircle size={20} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-24 z-[60] flex max-h-[min(70vh,520px)] w-auto flex-col overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-[0_24px_64px_-16px_rgba(12,22,32,0.28)] sm:inset-x-auto sm:bottom-24 sm:left-6 sm:w-[340px] lg:bottom-24"
          >
            <div className="flex items-center gap-3 bg-ink-950 px-5 py-4">
              <div className="flex h-9 w-9 items-center justify-center bg-white/10">
                <img src="/logo-mark-white.png" alt="" className="h-5 w-auto" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold tracking-tight text-white">{brand.name}</p>
                <p className="flex items-center gap-1.5 text-[11px] text-white/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-brass-400" /> AI assistant · replies in seconds
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center text-white/60 transition-colors hover:text-white sm:hidden"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            <div ref={scrollRef} role="log" aria-live="polite" className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto bg-mist-50 px-4 py-4 sm:max-h-80">
              {messages.map((m, i) => (
                <div key={i} className={`flex flex-col gap-2 ${m.from === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[85%] whitespace-pre-line break-words px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      m.from === 'user'
                        ? 'bg-ink-950 text-white'
                        : 'border border-mist-200 bg-white text-ink-700'
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.page && (
                    <Link to={m.page.path} onClick={() => setOpen(false)} className="text-[13px] font-semibold text-ink-950 underline underline-offset-2">
                      {m.page.label}
                    </Link>
                  )}
                  {m.whatsapp && (
                    <div className="flex flex-col items-start gap-2">
                      <span className="text-[12px] text-ink-500">Continue on WhatsApp</span>
                      {whatsappOptions(messages, m.whatsapp).map((w, n) => (
                        <a
                          key={w.id}
                          href={w.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`rounded-full border border-[#0f7a3d] px-4 py-2.5 text-[13px] font-semibold transition-colors ${n === 0 ? 'bg-[#0f7a3d] text-white hover:bg-[#0b6231]' : 'bg-white text-[#0f7a3d] hover:bg-mist-100'}`}
                        >
                          {w.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-mist-200 bg-white px-3 py-2 text-[12.5px] font-medium text-ink-700 transition-colors hover:border-ink-400">
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 border border-mist-200 bg-white px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-ink-400"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={send} className="flex items-center gap-2 border-t border-mist-100 bg-white p-3">
              <input
                aria-label="Your message"
                maxLength={1000}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                className="min-w-0 flex-1 bg-mist-100 px-4 py-2.5 text-[13px] text-ink-800 outline-none placeholder:text-ink-400 focus:ring-2 focus:ring-brass-200"
              />
              <button
                type="submit"
                disabled={typing || !input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink-950 text-brass-300 transition-colors hover:bg-ink-800 disabled:opacity-40"
                aria-label="Send message"
              >
                <Send size={15} />
              </button>
            </form>
            <p className="bg-white px-4 pb-3 text-[11px] leading-snug text-ink-500">
              AI can make mistakes. Don&apos;t share passwords or ID numbers.{' '}
              WhatsApp a person:{' '}
              {whatsappOptions(messages).map((w, n) => (
                <span key={w.id}>
                  {n > 0 && ' or '}
                  <a href={w.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline">{w.label}</a>
                </span>
              ))}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
