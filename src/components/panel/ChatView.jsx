import { useState, useEffect, useRef } from 'react'

const WEBHOOK_URL = 'https://n8n.highcoachinggroup.com/webhook/uno-demo-chat'

function genSessionId() {
  return 'demo-' + Math.random().toString(36).slice(2, 10)
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const SUGERENCIAS = [
  '¿Qué es el PAG?',
  'Tengo un equipo desalineado, ¿me pueden ayudar?',
  'Todo pasa por mí en mi empresa, no doy más',
  '¿Cómo se agenda una reunión?',
]

export default function ChatView() {
  const [sessionId] = useState(genSessionId)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function sendMessage(text) {
    if (!text.trim() || loading) return
    const userMsg = { from: 'user', text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, sessionId }),
      })
      const data = await res.json()
      const bloques = (data.response || '...')
        .split('|||')
        .map(b => b.trim())
        .filter(b => b.length > 0)
      for (let i = 0; i < bloques.length; i++) {
        if (i > 0) await sleep(500 + Math.random() * 400)
        setMessages(prev => [...prev, { from: 'bot', text: bloques[i] }])
      }
    } catch {
      setMessages(prev => [...prev, { from: 'bot', text: 'Ups, algo salió mal. Intentá de nuevo.' }])
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    sendMessage(input)
  }

  const isEmpty = messages.length === 0

  return (
    <div className="flex h-full flex-col" style={{ minHeight: 0 }}>
      <div className="flex items-center justify-between border-b border-ink-200 bg-white/80 px-6 py-3.5 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-grad text-xl shadow-gold">
            🧭
          </div>
          <div>
            <div className="font-serif text-lg font-semibold text-ink-900">UNO</div>
            <div className="flex items-center gap-1.5 text-xs text-ink-500">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              Asistente virtual de HCG · En línea
            </div>
          </div>
        </div>
        <button className="btn-ghost text-sm" onClick={() => window.location.reload()}>
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 5v14M5 12h14" /></svg>
          Nueva conversación
        </button>
      </div>

      <div className="chat-bg flex-1 space-y-4 overflow-y-auto px-6 py-6">
        {isEmpty && (
          <div>
            <div className="flex justify-start">
              <div
                className="max-w-[80%] bg-white px-4 py-2.5 text-sm leading-relaxed text-ink-700 shadow-sm"
                style={{ borderRadius: '4px 20px 20px 20px' }}
              >
                Hola, bienvenido a HCG 👋 Soy UNO, el asistente virtual del equipo. ¿Con quién tengo el gusto?
              </div>
            </div>
            <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
              Probá con...
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SUGERENCIAS.map(s => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="rounded-2xl border border-ink-200 bg-white px-4 py-3 text-left text-sm text-ink-700 transition-all hover:border-brand-300 hover:bg-brand-50 hover:shadow-soft"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className="max-w-[80%] px-4 py-2.5 text-sm leading-relaxed shadow-sm"
              style={{
                borderRadius: m.from === 'user' ? '20px 4px 20px 20px' : '4px 20px 20px 20px',
                background: m.from === 'user' ? '#1C1917' : '#fff',
                color: m.from === 'user' ? '#FAF8F5' : '#44403C',
              }}
            >
              {m.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white px-4 py-3 shadow-sm" style={{ borderRadius: '4px 20px 20px 20px' }}>
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <span
                    key={i}
                    className="block h-2 w-2 rounded-full bg-brand-400"
                    style={{ animation: `bounce 1s ${i * 0.15}s infinite` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-ink-200 bg-white/80 px-4 py-3 backdrop-blur">
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Escribile a UNO como si fueras un prospecto..."
            className="flex-1 rounded-full border border-ink-200 bg-ink-50 px-5 py-3 text-sm text-ink-900 outline-none transition-all focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-gold-grad text-ink-900 shadow-gold transition-all hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-40 disabled:shadow-none"
            aria-label="Enviar mensaje"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="m22 2-7 20-4-9-9-4 20-7z" /><path d="M22 2 11 13" />
            </svg>
          </button>
        </form>
        <p className="mt-2 text-center text-xs text-ink-400">
          Demo. En producción, UNO atiende desde el WhatsApp de HCG.
        </p>
      </div>
    </div>
  )
}
