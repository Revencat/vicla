import { Check } from 'lucide-react'
import { STATUS_FLOW, STATUS_META, categoryById } from './store.js'

/** Etiqueta de estado del aviso (Recibido / En revisión / Programado / Resuelto). */
export function StatusPill({ status, className = '' }) {
  const meta = STATUS_META[status] || STATUS_META.recibido
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11.5px] font-medium leading-none ${meta.pill} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden="true" />
      {meta.label}
    </span>
  )
}

/** Seguimiento visual del aviso: cuatro hitos en orden. */
export function Timeline({ report, showHint = false }) {
  const currentIndex = Math.max(0, STATUS_FLOW.indexOf(report.status))
  const currentMeta = STATUS_META[report.status] || STATUS_META.recibido

  return (
    <div>
      <ol className="flex items-start" aria-label="Seguimiento del aviso">
        {STATUS_FLOW.map((status, index) => {
          const meta = STATUS_META[status]
          const done = index <= currentIndex
          const isCurrent = index === currentIndex
          return (
            <li key={status} className="relative flex-1">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute right-1/2 top-[7px] h-[2px] w-full -translate-y-1/2 ${
                    index <= currentIndex ? 'bg-velia' : 'bg-ink/10'
                  }`}
                />
              )}
              <span className="relative flex flex-col items-center gap-1.5 text-center">
                <span
                  className={`relative z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                    done ? 'border-velia bg-velia text-white' : 'border-ink/15 bg-surface'
                  } ${isCurrent ? 'ring-4 ring-velia/15' : ''}`}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  {done && <Check className="h-2.5 w-2.5" strokeWidth={3.2} aria-hidden="true" />}
                </span>
                <span
                  className={`text-[10.5px] font-medium leading-tight ${
                    isCurrent ? 'text-ink' : done ? 'text-graphite/75' : 'text-graphite/40'
                  }`}
                >
                  {meta.label}
                </span>
              </span>
            </li>
          )
        })}
      </ol>
      {showHint && (
        <p className="mt-3 rounded-xl bg-mist/70 px-3 py-2 text-[13px] leading-snug text-graphite/75">
          <span className="font-medium text-ink">{currentMeta.label}:</span> {currentMeta.hint}
        </p>
      )}
    </div>
  )
}

/** Icono + nombre de la categoría de suciedad. */
export function CategoryBadge({ categoryId }) {
  const category = categoryById(categoryId)
  const Icon = category.icon
  return (
    <span className="inline-flex items-center gap-1.5 text-[12.5px] text-graphite/65">
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {category.label}
    </span>
  )
}
