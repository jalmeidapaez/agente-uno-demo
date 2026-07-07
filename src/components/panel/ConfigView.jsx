import { useState } from 'react'

const defaultData = {
  nombre: 'HCG — High Coaching Group',
  direccion: 'Atención remota — todo el país',
  telefono: '+54 9 11 0000-0000',
  email: 'contacto@highcoachinggroup.com',
  apertura: '08:30',
  cierre: '17:30',
  descripcion:
    'HCG acompaña a PyMEs a ordenar su operación, delegar con criterio y construir equipos capaces de responder sin depender constantemente del dueño. Trabaja estructura operativa: procesos, roles, indicadores, comunicación, delegación funcional y hábitos de gestión, a través de tres programas: One Team, PAG y Team Building.',
}

export default function ConfigView() {
  const [data, setData] = useState(defaultData)
  const [saved, setSaved] = useState(false)

  function handleSave(e) {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-3xl px-6 py-8">
      <p className="eyebrow">Base de conocimiento</p>
      <h1 className="mt-1 font-serif text-3xl font-bold text-ink-900">Configuración de HCG</h1>
      <p className="mt-1 text-ink-500">
        Estos datos los usa UNO para responder. Si cambiás algo, lo va a tener en cuenta.
      </p>

      <form onSubmit={handleSave}>
        <div className="mt-6 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Datos generales</p>
          <div className="space-y-4">
            <Field label="Nombre de la empresa" value={data.nombre} onChange={v => setData(d => ({ ...d, nombre: v }))} />
            <Field label="Dirección" value={data.direccion} onChange={v => setData(d => ({ ...d, direccion: v }))} />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Teléfono" value={data.telefono} onChange={v => setData(d => ({ ...d, telefono: v }))} />
              <Field label="Email" value={data.email} onChange={v => setData(d => ({ ...d, email: v }))} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Horario apertura" value={data.apertura} onChange={v => setData(d => ({ ...d, apertura: v }))} type="time" />
              <Field label="Horario cierre"   value={data.cierre}   onChange={v => setData(d => ({ ...d, cierre: v }))}   type="time" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink-700">Descripción general</label>
              <textarea
                value={data.descripcion}
                onChange={e => setData(d => ({ ...d, descripcion: e.target.value }))}
                rows={4}
                className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm text-ink-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>
        </div>

        <button type="submit" className="mt-6 btn-primary">
          {saved ? '✓ Guardado' : 'Guardar cambios'}
        </button>
      </form>

      <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-6">
        <div className="mb-2 flex items-center gap-2 font-semibold text-red-600">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          ZONA DE PELIGRO
        </div>
        <p className="text-sm text-ink-600">
          Borra todas las conversaciones de la demo y vuelve al estado inicial.
          Usalo para dejar la demo limpia antes de mostrársela a alguien nuevo.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-red-200 bg-white px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
            <path d="M8 16H3v5" />
          </svg>
          Resetear demo
        </button>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, type = 'text' }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-ink-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full rounded-xl border border-ink-200 px-4 py-3 text-sm text-ink-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
      />
    </div>
  )
}
