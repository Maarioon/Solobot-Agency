'use client'

import { useState, useRef, useEffect } from 'react'

/* ─── FAQ data ─── */
const FAQS = [
  {
    id: 'pricing',
    question: '💰 What are your pricing plans?',
    answer:
      'We offer three plans:\n\n• **Starter** — £29/mo · 20 daily runs · 1 thread\n• **Pro** — £99/mo · 150 daily runs · 3 threads\n• **Pro Max** — £249/mo · 600 daily runs · 10 threads\n\nAll plans include a 7-day free trial — no credit card required.',
  },
  {
    id: 'bots',
    question: '🤖 How do bots work?',
    answer:
      'Bots are pre-trained agents you deploy to handle specific tasks — lead scraping, CRM syncing, email outreach, Slack notifications, and more.\n\nYou chain them together in Automation Workflows to create powerful pipelines that run 24/7 without a team.',
  },
  {
    id: 'trial',
    question: '🎁 How does the free trial work?',
    answer:
      'Every plan includes a 7-day free trial. You get full access to all features of your chosen plan — no credit card needed to start.\n\nIf you decide not to continue, just cancel before day 7 and you will never be charged.',
  },
  {
    id: 'security',
    question: '🔒 Is my data secure?',
    answer:
      'Yes. Solobot Agency is built with enterprise-grade security:\n\n• Two-factor authentication enabled by default\n• 99.1% uptime SLA\n• Real-time monitoring and instant failure alerts\n• Human-in-the-loop controls on all bot actions',
  },
  {
    id: 'agent',
    question: '🧑‍💼 Talk to a human agent',
    answer: '__AGENT_FORM__',
  },
]

/* ─── Helpers ─── */
function formatAnswer(text: string) {
  return text.split('\n').map((line, i) => {
    const bold = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    return (
      <p
        key={i}
        className="leading-relaxed text-[13px] text-slate-300"
        dangerouslySetInnerHTML={{ __html: bold || '&nbsp;' }}
      />
    )
  })
}

/* ─── Main component ─── */
export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [phase, setPhase] = useState('home') // home | faq | form | sent | connecting | live
  const [activeFaq, setActiveFaq] = useState<any>(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<any>({})
  const [agentTyping, setAgentTyping] = useState(false)
  const [unread, setUnread] = useState(1)
  const bodyRef = useRef<HTMLDivElement>(null)

  /* scroll to bottom whenever phase / activeFaq changes */
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [phase, activeFaq, agentTyping])

  /* show unread badge after 3s if widget hasn't been opened */
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setUnread(1), 3000)
      return () => clearTimeout(t)
    } else {
      setUnread(0)
    }
  }, [open])

  function handleOpen() {
    setOpen(true)
    setUnread(0)
  }

  function handleFaq(faq: any) {
    setActiveFaq(faq)
    if (faq.answer === '__AGENT_FORM__') {
      setPhase('form')
    } else {
      setPhase('faq')
    }
  }

  function validate() {
    const e: any = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.message.trim()) e.message = 'Please enter a message'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit() {
    if (!validate()) return
    setPhase('connecting')
    setAgentTyping(true)
    /* Simulate agent connecting after 2.5s */
    setTimeout(() => {
      setAgentTyping(false)
      setPhase('sent')
    }, 2500)
  }

  function handleBack() {
    setPhase('home')
    setActiveFaq(null)
    setForm({ name: '', email: '', message: '' })
    setErrors({})
  }

  return (
    <>
      {/* ── Floating button ── */}
      <button
        aria-label="Open chat support"
        onClick={handleOpen}
        className={`
          fixed bottom-6 right-6 z-50
          w-14 h-14 rounded-full
          flex items-center justify-center
          shadow-2xl shadow-purple-900/40
          transition-all duration-300
          ${open ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'}
        `}
        style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)' }}
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full animate-ping opacity-20"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }} />

        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>

        {/* Unread badge */}
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-black flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>

      {/* ── Chat panel ── */}
      <div
        className={`
          fixed bottom-6 right-6 z-50
          w-[360px] rounded-2xl overflow-hidden
          shadow-2xl shadow-black/60
          border border-white/10
          flex flex-col
          transition-all duration-300 origin-bottom-right
          ${open ? 'scale-100 opacity-100' : 'scale-75 opacity-0 pointer-events-none'}
        `}
        style={{ maxHeight: '560px', background: '#0a0f1d' }}
      >

        {/* ── Header ── */}
        <div
          className="flex items-center justify-between px-5 py-4 flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)' }}
        >
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-lg">
              🤖
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">Solobot Support</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span className="text-white/80 text-[11px]">
                  {phase === 'connecting' ? 'Agent connecting…' : 'Online · Typically replies instantly'}
                </span>
              </div>
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={() => setOpen(false)}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            </svg>
          </button>
        </div>

        {/* ── Body ── */}
        <div
          ref={bodyRef}
          className="flex-1 overflow-y-auto px-4 py-5 space-y-4"
          style={{ scrollbarWidth: 'thin', scrollbarColor: '#1e293b transparent' }}
        >

          {/* ── PHASE: HOME ── */}
          {phase === 'home' && (
            <>
              {/* Bot greeting bubble */}
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs flex-shrink-0">🤖</div>
                <div className="bg-[#161d2a] border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[260px]">
                  <p className="text-[13px] text-slate-200 leading-relaxed">
                    👋 Hi there! I'm the Solobot support assistant.
                  </p>
                  <p className="text-[13px] text-slate-400 mt-1 leading-relaxed">
                    How can I help you today? Pick a topic or ask anything.
                  </p>
                </div>
              </div>

              {/* FAQ quick reply buttons */}
              <div className="space-y-2 pl-9">
                {FAQS.map((faq) => (
                  <button
                    key={faq.id}
                    onClick={() => handleFaq(faq)}
                    className="w-full text-left px-4 py-3 rounded-xl border border-white/10 bg-[#111827] hover:border-purple-500/50 hover:bg-[#1a1f35] transition-all duration-200 text-[13px] text-slate-300 font-medium"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* ── PHASE: FAQ ANSWER ── */}
          {phase === 'faq' && activeFaq && (
            <>
              {/* User bubble */}
              <div className="flex justify-end">
                <div
                  className="px-4 py-3 rounded-2xl rounded-br-sm max-w-[240px] text-[13px] text-white"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }}
                >
                  {activeFaq.question}
                </div>
              </div>

              {/* Bot answer bubble */}
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs flex-shrink-0">🤖</div>
                <div className="bg-[#161d2a] border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[270px] space-y-1">
                  {formatAnswer(activeFaq.answer)}
                </div>
              </div>

              {/* Follow-up prompt */}
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs flex-shrink-0">🤖</div>
                <div className="bg-[#161d2a] border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[270px]">
                  <p className="text-[13px] text-slate-400">Was that helpful? Anything else I can help with?</p>
                </div>
              </div>

              {/* Back + Talk to agent */}
              <div className="pl-9 flex flex-col gap-2">
                <button onClick={handleBack}
                  className="w-full text-left px-4 py-3 rounded-xl border border-white/10 bg-[#111827] hover:border-purple-500/50 hover:bg-[#1a1f35] transition-all text-[13px] text-slate-300 font-medium">
                  ← Back to topics
                </button>
                <button onClick={() => handleFaq(FAQS[4])}
                  className="w-full text-left px-4 py-3 rounded-xl border border-white/10 bg-[#111827] hover:border-blue-500/50 hover:bg-[#1a1f35] transition-all text-[13px] text-slate-300 font-medium">
                  🧑‍💼 Talk to a human agent
                </button>
              </div>
            </>
          )}

          {/* ── PHASE: AGENT FORM ── */}
          {phase === 'form' && (
            <>
              {/* User bubble */}
              <div className="flex justify-end">
                <div
                  className="px-4 py-3 rounded-2xl rounded-br-sm max-w-[240px] text-[13px] text-white"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }}
                >
                  🧑‍💼 Talk to a human agent
                </div>
              </div>

              {/* Bot reply */}
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs flex-shrink-0">🤖</div>
                <div className="bg-[#161d2a] border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[270px]">
                  <p className="text-[13px] text-slate-200 leading-relaxed">
                    Sure! Fill in your details below and a member of our team will get back to you shortly. ⚡
                  </p>
                </div>
              </div>

              {/* Form card */}
              <div className="pl-9">
                <div className="bg-[#111827] border border-white/10 rounded-2xl p-4 space-y-3">

                  {/* Name */}
                  <div>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={`w-full bg-[#0a0f1d] border ${errors.name ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-[13px] text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors`}
                    />
                    {errors.name && <p className="text-red-400 text-[11px] mt-1">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <input
                      type="email"
                      placeholder="Your email address"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={`w-full bg-[#0a0f1d] border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-[13px] text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors`}
                    />
                    {errors.email && <p className="text-red-400 text-[11px] mt-1">{errors.email}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <textarea
                      placeholder="How can we help you?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={3}
                      className={`w-full bg-[#0a0f1d] border ${errors.message ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-[13px] text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors resize-none`}
                    />
                    {errors.message && <p className="text-red-400 text-[11px] mt-1">{errors.message}</p>}
                  </div>

                  {/* Submit */}
                  <button
                    onClick={handleSubmit}
                    className="w-full py-3 rounded-xl text-white font-bold text-[13px] uppercase tracking-wide transition-all active:scale-95"
                    style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)' }}
                  >
                    Send Message →
                  </button>

                  <button onClick={handleBack} className="w-full text-center text-[11px] text-slate-500 hover:text-slate-300 transition-colors">
                    ← Back to topics
                  </button>
                </div>
              </div>
            </>
          )}

          {/* ── PHASE: CONNECTING ── */}
          {phase === 'connecting' && (
            <>
              {/* Confirm bubble */}
              <div className="flex justify-end">
                <div
                  className="px-4 py-3 rounded-2xl rounded-br-sm max-w-[240px] text-[13px] text-white"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }}
                >
                  Message sent ✓
                </div>
              </div>

              {/* Connecting bubble */}
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs flex-shrink-0">🤖</div>
                <div className="bg-[#161d2a] border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3">
                  <p className="text-[13px] text-slate-200">Connecting you to an agent…</p>
                  {/* Typing dots */}
                  <div className="flex gap-1 mt-2">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-purple-400"
                        style={{ animation: `bounce 1s ease-in-out ${i * 0.2}s infinite` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <style>{`
                @keyframes bounce {
                  0%, 100% { transform: translateY(0); opacity: 0.4; }
                  50% { transform: translateY(-4px); opacity: 1; }
                }
              `}</style>
            </>
          )}

          {/* ── PHASE: SENT / AGENT REPLY ── */}
          {phase === 'sent' && (
            <>
              {/* Agent status card */}
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-xs flex-shrink-0">👤</div>
                <div className="bg-[#0d1f1a] border border-emerald-500/20 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[270px] space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-emerald-400 text-[11px] font-bold uppercase tracking-widest">Agent Connected</span>
                  </div>
                  <p className="text-[13px] text-slate-200 leading-relaxed">
                    Hi <strong>{form.name || 'there'}</strong>! 👋 I've received your message and I'm looking into it now.
                  </p>
                  <p className="text-[13px] text-slate-400 leading-relaxed">
                    You'll also receive a follow-up at <strong className="text-slate-300">{form.email || 'your email'}</strong> within a few hours.
                  </p>
                </div>
              </div>

              {/* Second agent message */}
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-xs flex-shrink-0">👤</div>
                <div className="bg-[#0d1f1a] border border-emerald-500/20 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[270px]">
                  <p className="text-[13px] text-slate-400 leading-relaxed">
                    In the meantime, feel free to explore our{' '}
                    <a href="/pricing" className="text-purple-400 hover:underline font-medium">pricing plans</a>{' '}
                    or check the{' '}
                    <a href="/marketplace" className="text-blue-400 hover:underline font-medium">marketplace</a>.
                  </p>
                </div>
              </div>

              {/* Start over */}
              <div className="pl-9">
                <button
                  onClick={handleBack}
                  className="w-full text-left px-4 py-3 rounded-xl border border-white/10 bg-[#111827] hover:border-purple-500/50 hover:bg-[#1a1f35] transition-all text-[13px] text-slate-300 font-medium"
                >
                  ← Ask another question
                </button>
              </div>
            </>
          )}

        </div>

        {/* ── Footer ── */}
        <div className="flex-shrink-0 px-4 py-3 border-t border-white/5 flex items-center justify-center gap-1">
          <span className="text-[10px] text-slate-600">Powered by</span>
          <span className="text-[10px] font-bold text-transparent bg-clip-text"
            style={{ backgroundImage: 'linear-gradient(90deg, #8b5cf6, #3b82f6)' }}>
            SOLOBOTAGENCY
          </span>
        </div>

      </div>
    </>
  )
}
