const pasos = [
  {
    n: 1,
    titulo: 'Conectamos UNO al WhatsApp de HCG',
    desc: 'Usamos el número que ya tienen. Los prospectos escriben al mismo WhatsApp de siempre.',
  },
  {
    n: 2,
    titulo: 'UNO conversa, detecta el dolor y califica, 24/7',
    desc: 'Explora el contexto real de cada empresa antes de proponer nada, y detecta quién tiene fit real.',
  },
  {
    n: 3,
    titulo: 'Cada lead queda en el CRM',
    desc: 'Nombre, empresa, programa de interés y estado se guardan automáticamente.',
  },
  {
    n: 4,
    titulo: 'El equipo de HCG solo atiende reuniones ya calificadas',
    desc: 'UNO agenda con criterio y le pasa al equipo el contexto completo. Cero tiempo perdido en consultas repetitivas.',
  },
]

const waConvo = [
  { from: 'user', text: 'Hola, todo pasa por mí en mi empresa y no doy más' },
  { from: 'bot',  text: 'Entiendo. ¿Hace cuánto venís sintiéndote así?' },
  { from: 'user', text: 'Hace como un año, desde que crecimos' },
  { from: 'bot',  text: 'Y cuando todo termina pasando por una sola persona, el crecimiento se vuelve difícil de sostener. ¿Con quién tengo el gusto? 🙌' },
]

const problemas = [
  'Prospectos que escriben fuera de horario y no reciben respuesta.',
  'Horas perdidas contestando siempre las mismas preguntas.',
  'Leads en Excel que se pierden o quedan desactualizados.',
  'El equipo desbordado entre atender clientes y calificar nuevos prospectos.',
]
const soluciones = [
  'Responde al instante, las 24 horas, los 365 días.',
  'Detecta el dolor real y presenta el programa correcto.',
  'Registra cada lead automáticamente en el CRM.',
  'Solo agenda reunión cuando hay fit real.',
]

export default function ComoFuncionaView() {
  return (
    <div className="max-w-3xl px-6 py-8">
      <p className="eyebrow">La idea, en criollo</p>
      <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900">Cómo funciona</h2>
      <p className="mt-1 text-ink-500">Sin tecnicismos: qué es esto y por qué le sirve a HCG.</p>

      <div className="mt-6 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
        <h3 className="mb-3 font-serif text-xl font-bold text-ink-900">¿Qué es esto?</h3>
        <p className="text-sm leading-relaxed text-ink-600">
          UNO es un asistente virtual con inteligencia artificial. Atiende a los prospectos
          que escriben por WhatsApp, entiende qué le pasa a cada empresa, presenta el programa
          de HCG que mejor encaja (One Team, PAG o Team Building) y coordina una reunión
          solo cuando realmente tiene sentido.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-600">
          Lo que estás viendo es una demo: podés escribirle desde la pestaña "Chat con UNO"
          como si fueras un prospecto y ver cómo respondería en la vida real.
        </p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
          <h3 className="mb-3 text-base font-bold text-ink-800">El problema de todos los días</h3>
          <ul className="space-y-2.5 text-sm text-ink-600">
            {problemas.map(t => (
              <li key={t} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-red-100 text-red-500">
                  <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18M6 6l12 12" /></svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
          <h3 className="mb-3 text-base font-bold text-ink-800">Cómo lo resuelve UNO</h3>
          <ul className="space-y-2.5 text-sm text-ink-600">
            {soluciones.map(t => (
              <li key={t} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6 9 17l-5-5" /></svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-4 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
        <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-gold-grad text-2xl shadow-gold">🤝</span>
        <div>
          <h3 className="font-serif text-lg font-bold text-ink-900">UNO no reemplaza al equipo de HCG: le saca el trabajo pesado</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">
            Se encarga de lo repetitivo — consultas, calificación, primer contacto — y solo agenda
            reunión con quien realmente tiene fit. El resultado: el equipo de HCG libre para hacer
            lo que importa, con reuniones ya calificadas.
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 items-center gap-8 sm:grid-cols-2">
        <div className="mx-auto w-56 rounded-[2rem] bg-ink-900 p-3 shadow-float">
          <div className="overflow-hidden rounded-[1.5rem] bg-[#ECE5DD]">
            <div className="flex items-center gap-3 bg-[#075E54] px-3 py-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-grad text-sm">🧭</div>
              <div>
                <p className="text-xs font-semibold text-white">HCG</p>
                <p className="text-[10px] text-green-300">en línea</p>
              </div>
            </div>
            <div className="space-y-1.5 p-3">
              {waConvo.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className="max-w-[85%] rounded-lg px-2.5 py-1.5 text-[10px] leading-relaxed shadow-sm"
                    style={{ background: m.from === 'user' ? '#DCF8C6' : '#fff' }}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          {pasos.map(p => (
            <div key={p.n} className="mb-5 flex items-start gap-4">
              <div className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white shadow-soft">
                {p.n}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-ink-900">{p.titulo}</h4>
                <p className="mt-0.5 text-xs text-ink-500">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grain relative mt-6 overflow-hidden rounded-3xl bg-ink-grad px-8 py-12 text-center shadow-float">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/25 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-brand-600/20 blur-2xl" />
        <h3 className="relative font-serif text-2xl font-bold text-white">Imaginate esto andando en HCG</h3>
        <p className="relative mx-auto mt-2 max-w-lg text-ink-200">
          Menos leads sin responder, menos tiempo perdido en preguntas repetitivas.
          Más reuniones bien calificadas, sin que el equipo esté pendiente del teléfono.
        </p>
        <a href="mailto:automatizacioneshcg@gmail.com" className="btn-gold relative mt-6 text-sm">
          Hablemos de cómo llevarlo a producción
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
      </div>
    </div>
  )
}
