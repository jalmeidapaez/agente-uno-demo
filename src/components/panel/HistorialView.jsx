export default function HistorialView() {
  return (
    <div className="max-w-4xl px-6 py-8">
      <p className="eyebrow">Actividad en vivo</p>
      <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900">Historial de conversaciones</h2>
      <p className="mt-1 text-ink-500">
        Todo lo que se habló con UNO, en vivo. Se actualiza solo.
      </p>

      <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
        Conversaciones recientes
      </p>

      <div className="mt-4 rounded-2xl border border-dashed border-ink-200 bg-white/60 px-6 py-14 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
        </div>
        <p className="mt-4 text-sm text-ink-500">
          Todavía no hay conversaciones. Iniciá una desde la pestaña Chat.
        </p>
        <p className="mt-1 text-xs text-ink-400">
          En producción, este panel muestra en tiempo real cada lead que contacta a HCG.
        </p>
      </div>
    </div>
  )
}
