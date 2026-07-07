const programas = [
  {
    nombre: 'One Team',
    tipo: 'Alineación',
    aplica: 'Desorden, prioridades confusas, roles poco claros, equipo desalineado.',
    trabaja: 'Alineación, foco, indicadores y acuerdos operativos claros.',
  },
  {
    nombre: 'PAG',
    tipo: 'Delegación',
    aplica: 'Dependencia del dueño, dificultad para delegar, crecimiento frenado, operación centralizada.',
    trabaja: 'Procesos, flujos, indicadores y delegación para crecer sin sostener todo desde una sola persona.',
  },
  {
    nombre: 'Team Building',
    tipo: 'Cohesión',
    aplica: 'Conflictos humanos, tensión interna, baja cohesión, problemas culturales.',
    trabaja: 'Cohesión, comunicación y capacidad de respuesta del equipo.',
  },
]

const tipoColor = {
  Alineación: 'bg-brand-100 text-brand-700',
  Delegación: 'bg-purple-100 text-purple-700',
  Cohesión:   'bg-emerald-100 text-emerald-700',
}

export default function ProgramasView() {
  return (
    <div className="max-w-4xl px-6 py-8">
      <p className="eyebrow">Oferta de HCG</p>
      <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900">Programas</h2>
      <p className="mt-1 text-ink-500">
        UNO presenta uno solo de estos tres, según el dolor operativo que detecta en la conversación.
      </p>

      <div className="mt-8 space-y-3">
        {programas.map(p => (
          <div key={p.nombre} className="rounded-2xl border border-ink-200 bg-white p-5 transition-all hover:border-brand-300 hover:shadow-soft">
            <div className="flex items-center justify-between">
              <p className="font-serif text-lg font-bold text-ink-900">{p.nombre}</p>
              <span className={`chip text-xs ${tipoColor[p.tipo]}`}>{p.tipo}</span>
            </div>
            <p className="mt-2 text-sm text-ink-600"><strong className="text-ink-700">Cuándo aplica:</strong> {p.aplica}</p>
            <p className="mt-1 text-sm text-ink-600"><strong className="text-ink-700">Qué trabaja:</strong> {p.trabaja}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex gap-3 rounded-2xl border border-brand-200 bg-brand-50 px-5 py-4 text-sm text-ink-700">
        <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-500 text-white">
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7" /></svg>
        </span>
        <p><strong>UNO nunca presenta los tres juntos.</strong> Primero explora el contexto real de la empresa
        y recién cuando el dolor está claro, presenta el programa que mejor encaja.</p>
      </div>
    </div>
  )
}
