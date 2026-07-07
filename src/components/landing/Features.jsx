import useReveal from '../../hooks/useReveal'

const features = [
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
      </svg>
    ),
    title: 'Detecta dolores operativos reales',
    desc: 'No presupone problemas: explora primero, con preguntas genuinas, y recién después interpreta qué le pasa a cada empresa.',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
    title: 'Califica antes de ofrecer reunión',
    desc: 'Prioriza dueños, gerentes y líderes con operación activa. No fuerza agenda si no hay fit real.',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2 2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Presenta el programa correcto',
    desc: 'Según el dolor detectado, presenta One Team, PAG o Team Building — nunca los tres juntos como catálogo.',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4.5" width="18" height="16" rx="2.5" /><path d="M3 9h18M8 2.5v4M16 2.5v4" />
      </svg>
    ),
    title: 'Coordina reuniones con criterio',
    desc: 'Pide día y horario, confirma con una pregunta explícita y recién ahí cierra la agenda.',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    ),
    title: 'Sabe manejar objeciones y emociones',
    desc: 'Si hay frustración o desborde, baja el ritmo antes de seguir. Nunca improvisa respuestas vacías.',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: 'Habla como un consultor, no como un bot',
    desc: 'Mensajes cortos, una idea por vez, cero interrogatorios. Indistinguible de una persona del equipo.',
  },
]

function FeatureCard({ f, i }) {
  const [ref, shown] = useReveal()
  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'is-visible' : ''} group relative overflow-hidden rounded-3xl border border-ink-200/70 bg-white/70 p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card`}
      style={{ animationDelay: `${i * 90}ms` }}
    >
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-100/60 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-brand-200 bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
        {f.icon}
      </div>
      <h3 className="relative mt-5 text-xl font-bold text-ink-900">{f.title}</h3>
      <p className="relative mt-2 text-sm leading-relaxed text-ink-600">{f.desc}</p>
    </div>
  )
}

export default function Features() {
  const [headRef, headShown] = useReveal()
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={headRef} className={`reveal ${headShown ? 'is-visible' : ''} mx-auto max-w-2xl text-center`}>
          <div className="rule-title">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Lo que <span className="gold-text">UNO</span> hace por HCG
            </h2>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-ink-600">
            Menos tiempo respondiendo lo mismo de siempre. Más leads bien atendidos,
            calificados y listos para una reunión con sentido.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FeatureCard key={f.title} f={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
