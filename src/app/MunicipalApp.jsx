import { useMemo, useState } from 'react'
import {
  Bell,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Inbox,
  Map as MapIcon,
  RefreshCw,
  Route,
  Truck,
} from 'lucide-react'
import CityMap from './CityMap.jsx'
import { StatusPill, Timeline } from './parts.jsx'
import {
  ALERTS,
  HISTORY,
  STATUS_FLOW,
  STATUS_META,
  VEHICLES,
  categoryById,
  formatDate,
} from './store.js'

/* ------------------------------------------------------------------ */
/*  Estilos por tono (legibles en fondos claros y oscuros)             */
/* ------------------------------------------------------------------ */

const VEHICLE_TONE = {
  brand: {
    dot: 'bg-[#2B6BFF]',
    pill: 'bg-velia/10 text-velia-700',
    bar: 'bg-[#2B6BFF]',
    ring: 'border-velia/45 bg-velia/[0.06]',
  },
  amber: {
    dot: 'bg-[#F2B33D]',
    pill: 'bg-[#F2B33D]/18 text-[#8a5a00] dark:text-[#F5C15E]',
    bar: 'bg-[#F2B33D]',
    ring: 'border-ink/10 bg-surface',
  },
  blue: {
    dot: 'bg-[#3B8BFF]',
    pill: 'bg-[#3B8BFF]/12 text-[#0F5DA8] dark:text-[#8CC2FF]',
    bar: 'bg-[#3B8BFF]',
    ring: 'border-ink/10 bg-surface',
  },
}

const CARD_CLASS =
  'rounded-[22px] border border-ink/[0.08] bg-surface p-4 shadow-[0_1px_2px_rgba(16,17,20,0.04),0_18px_40px_-30px_rgba(16,17,20,0.25)] sm:p-5'

const VIEWS = [
  { id: 'panel', label: 'Panel', icon: MapIcon },
  { id: 'vehiculos', label: 'Vehículos', icon: Truck },
  { id: 'avisos', label: 'Avisos', icon: Inbox },
  { id: 'alertas', label: 'Alertas', icon: Bell },
]

/* ------------------------------------------------------------------ */
/*  Piezas pequeñas                                                    */
/* ------------------------------------------------------------------ */

function SectionCard({ title, hint, action, children }) {
  return (
    <section className={CARD_CLASS}>
      {(title || action) && (
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[15.5px] font-bold leading-snug tracking-[-0.015em] text-ink">{title}</h3>
            {hint && <p className="mt-0.5 text-[12.5px] leading-snug text-graphite/55">{hint}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  )
}

function VehicleStatusPill({ vehicle }) {
  const tone = VEHICLE_TONE[vehicle.tone] || VEHICLE_TONE.brand
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-medium leading-none ${tone.pill}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} aria-hidden="true" />
      {vehicle.status}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Vehículos                                                          */
/* ------------------------------------------------------------------ */

function VehicleCard({ vehicle, selected, onSelect, detailed = false }) {
  const tone = VEHICLE_TONE[vehicle.tone] || VEHICLE_TONE.brand
  return (
    <button
      type="button"
      onClick={() => onSelect(vehicle.id)}
      aria-pressed={selected}
      aria-label={`${vehicle.id} · ${vehicle.name} · ${vehicle.status} · batería ${vehicle.battery}%`}
      className={`w-full rounded-2xl border p-3 text-left transition-all duration-200 hover:border-velia/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-velia/20 ${
        selected ? tone.ring : 'border-ink/[0.08] bg-surface'
      }`}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2">
          <span className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-graphite/55">
            {vehicle.id}
          </span>
          <span className="truncate text-[13.5px] font-bold leading-snug text-ink">{vehicle.name}</span>
        </span>
        {selected && (
          <span className="inline-flex shrink-0 items-center gap-1 text-[10.5px] font-medium text-velia-700">
            <Check className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
            En mapa
          </span>
        )}
      </span>

      <span className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <VehicleStatusPill vehicle={vehicle} />
        <span className="font-mono text-[10.5px] text-graphite/55">{vehicle.route}</span>
      </span>

      <span className="mt-2.5 flex items-center gap-2">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-graphite/45">Bat.</span>
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/[0.08]">
          <span className={`block h-full rounded-full ${tone.bar}`} style={{ width: `${vehicle.battery}%` }} />
        </span>
        <span className="w-8 text-right font-mono text-[11px] font-medium text-graphite">
          {vehicle.battery}%
        </span>
      </span>

      {detailed && (
        <span className="mt-3 block border-t border-ink/[0.07] pt-3 text-[12.5px] leading-relaxed text-graphite/65">
          <span className="font-semibold text-ink">{vehicle.zone}</span> · {vehicle.note}
        </span>
      )}
    </button>
  )
}

function SelectedVehicleCard({ vehicle, onOpenFleet }) {
  const tone = VEHICLE_TONE[vehicle.tone] || VEHICLE_TONE.brand
  return (
    <section aria-label={`Vehículo seleccionado: ${vehicle.id}`} className={CARD_CLASS}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${tone.pill}`}>
            <Truck className="h-[21px] w-[21px]" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-graphite/55">
              {vehicle.id} · {vehicle.zone}
            </p>
            <h3 className="mt-0.5 text-[17px] font-bold leading-tight tracking-[-0.02em] text-ink">
              {vehicle.name}
            </h3>
            <p className="mt-1 text-[12.5px] leading-snug text-graphite/60">{vehicle.note}</p>
          </div>
        </div>
        <VehicleStatusPill vehicle={vehicle} />
      </div>

      <div className="mt-4 grid gap-3 border-t border-ink/[0.07] pt-4 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] sm:items-center">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-graphite/55">
            <span className="font-mono uppercase tracking-[0.14em]">Batería</span>
            <span className="font-mono text-[12px] font-semibold text-ink">{vehicle.battery}%</span>
          </div>
          <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-ink/[0.08]">
            <span className={`block h-full rounded-full ${tone.bar}`} style={{ width: `${vehicle.battery}%` }} />
          </span>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-graphite/45">Ruta</p>
          <p className="mt-0.5 text-[13.5px] font-medium text-ink">{vehicle.route}</p>
        </div>
        <button
          type="button"
          onClick={onOpenFleet}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-ink/12 px-4 text-[13px] font-medium text-ink transition-colors duration-200 hover:border-velia hover:bg-velia hover:text-white"
        >
          Ver ficha
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Alertas técnicas                                                   */
/* ------------------------------------------------------------------ */

function AlertCard({ alert, read, onToggle, detailed = false }) {
  const amber = alert.tone === 'amber'
  const Icon = amber ? CircleAlert : CheckCircle2
  return (
    <div
      className={`flex items-start gap-2.5 rounded-2xl border p-2.5 transition-colors duration-200 ${
        read ? 'border-ink/[0.06] bg-mist/40' : 'border-ink/[0.08] bg-surface'
      }`}
    >
      <span
        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
          amber ? 'bg-[#F2B33D]/18 text-[#8a5a00] dark:text-[#F5C15E]' : 'bg-velia/10 text-velia-700'
        }`}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className={`text-[12.5px] font-semibold leading-snug text-ink ${read ? 'opacity-60' : ''}`}>
          {alert.vehicle} · {alert.title}
        </p>
        <p className="mt-0.5 text-[12px] leading-snug text-graphite/65">{alert.text}</p>
        <p className="mt-1 font-mono text-[10px] text-graphite/40">
          {alert.time}
          {read ? ' · revisada' : ''}
        </p>
        {detailed && (
          <p className="mt-2 rounded-xl bg-mist/60 px-3 py-2 text-[12px] leading-relaxed text-graphite/65">
            {amber
              ? 'Aviso de mantenimiento preventivo: conviene comprobar el sensor antes de la siguiente ruta.'
              : 'Intervención completada por el equipo técnico. No requiere más acciones en esta demo.'}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => onToggle(alert.id)}
        aria-pressed={read}
        aria-label={
          read
            ? `Marcar como pendiente: ${alert.vehicle} ${alert.title}`
            : `Marcar como revisada: ${alert.vehicle} ${alert.title}`
        }
        title={read ? 'Volver a marcar como pendiente' : 'Marcar como revisada'}
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
          read
            ? 'border-velia/30 bg-velia/10 text-velia-700 hover:border-velia/60'
            : 'border-ink/10 bg-surface text-graphite hover:border-velia/50 hover:text-velia-700'
        }`}
      >
        {read ? (
          <CheckCircle2 className="h-[18px] w-[18px]" aria-hidden="true" />
        ) : (
          <Check className="h-[18px] w-[18px]" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Historial                                                          */
/* ------------------------------------------------------------------ */

function HistoryList() {
  return (
    <ul className="overflow-hidden rounded-2xl border border-ink/[0.08]">
      {HISTORY.map((row, index) => (
        <li
          key={row.zone}
          className={`flex items-center justify-between gap-3 px-3 py-2.5 ${
            index > 0 ? 'border-t border-ink/[0.07]' : ''
          }`}
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-velia/10 text-velia-700">
              <Check className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[12.5px] font-medium text-ink">{row.zone}</span>
              <span className="mt-0.5 block font-mono text-[10px] text-graphite/50">{row.time}</span>
            </span>
          </span>
          <span className="shrink-0 font-mono text-[10px] font-medium text-velia-700">{row.state}</span>
        </li>
      ))}
    </ul>
  )
}

/* ------------------------------------------------------------------ */
/*  Bandeja de avisos ciudadanos                                       */
/* ------------------------------------------------------------------ */

function ReportInboxCard({ report, onStatusChange }) {
  const category = categoryById(report.category)
  const Icon = category.icon
  return (
    <article className={CARD_CLASS}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[12px] font-semibold tracking-[0.08em] text-ink">{report.id}</span>
          <span
            className={`rounded-full border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] ${
              report.demo
                ? 'border-ink/10 bg-mist text-graphite/60'
                : 'border-velia/30 bg-velia/10 text-velia-700'
            }`}
          >
            {report.demo ? 'Ejemplo' : 'Enviado desde la app'}
          </span>
        </div>
        <StatusPill status={report.status} />
      </div>

      <div className="mt-3.5 flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-ink">
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[15px] font-bold leading-snug text-ink">
            {report.streetName}
            {report.number ? <span className="font-medium text-graphite/65"> · {report.number}</span> : null}
          </p>
          <p className="mt-0.5 text-[12.5px] text-graphite/60">
            {category.label} · {formatDate(report.createdAt)}
          </p>
        </div>
      </div>

      <p className="mt-3 text-[14px] leading-relaxed text-graphite/80">{report.note}</p>

      {report.photo && (
        <img
          src={report.photo}
          alt={`Foto adjunta del aviso en ${report.streetName}`}
          className="mt-3 h-32 w-auto max-w-full rounded-xl border border-ink/10 object-cover"
          loading="lazy"
        />
      )}

      <div className="mt-4 rounded-2xl border border-ink/[0.07] bg-mist/40 p-3.5">
        <Timeline report={report} showHint />
      </div>

      <div className="mt-4 grid gap-3 border-t border-ink/[0.07] pt-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <label className="block">
          <span className="field-label !mb-1.5">Cambiar estado del aviso</span>
          <select
            value={report.status}
            onChange={(event) => onStatusChange(report.id, event.target.value)}
            className="field-input min-h-[48px] !py-3 !text-[16px] sm:!text-[14.5px]"
          >
            {STATUS_FLOW.map((status) => (
              <option key={status} value={status}>
                {STATUS_META[status].label}
              </option>
            ))}
          </select>
        </label>
        <p className="text-[12px] leading-snug text-graphite/55 sm:pb-2 sm:text-right">
          Actualizado: {formatDate(report.updatedAt)}
        </p>
      </div>
    </article>
  )
}

function ReportsInbox({
  reports,
  filter,
  onFilterChange,
  onStatusChange,
  resetArmed,
  onArmReset,
  onCancelReset,
  onConfirmReset,
}) {
  const sorted = useMemo(
    () => [...reports].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [reports],
  )
  const counts = useMemo(() => {
    const base = { todos: sorted.length }
    for (const status of STATUS_FLOW) base[status] = sorted.filter((report) => report.status === status).length
    return base
  }, [sorted])
  const visible = filter === 'todos' ? sorted : sorted.filter((report) => report.status === filter)
  const filterOptions = [['todos', 'Todos'], ...STATUS_FLOW.map((status) => [status, STATUS_META[status].label])]

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="eyebrow text-velia-700">
            <span className="eyebrow-dot" aria-hidden="true" />
            Bandeja municipal
          </p>
          <h2 className="mt-2 text-[clamp(1.45rem,3vw,1.9rem)] font-bold leading-tight tracking-[-0.03em] text-ink">
            Avisos ciudadanos
          </h2>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-graphite/65">
            Avisos de suciedad enviados desde el modo Ciudadanía. Cambia su estado y el seguimiento se
            actualizará también en la vista ciudadana.
          </p>
        </div>

        <div className="shrink-0">
          {resetArmed ? (
            <div
              role="group"
              aria-label="Confirmar restablecimiento de datos"
              className="flex flex-wrap items-center gap-2 rounded-2xl border border-ink/10 bg-surface p-2"
            >
              <span className="px-1 text-[12px] text-graphite/70">¿Borrar avisos y cambios?</span>
              <button
                type="button"
                onClick={onConfirmReset}
                className="inline-flex min-h-[44px] items-center rounded-full bg-ink px-3.5 text-[12.5px] font-medium text-surface transition-opacity hover:opacity-85"
              >
                Sí, restablecer
              </button>
              <button
                type="button"
                onClick={onCancelReset}
                className="inline-flex min-h-[44px] items-center rounded-full border border-ink/12 px-3.5 text-[12.5px] font-medium text-ink transition-colors hover:bg-mist"
              >
                Cancelar
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onArmReset}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/12 bg-surface px-4 text-[13px] font-medium text-graphite transition-colors duration-200 hover:border-ink/30 hover:text-ink"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Restablecer demo
            </button>
          )}
        </div>
      </div>

      <div role="group" aria-label="Filtrar avisos por estado" className="mt-5 flex flex-wrap gap-2">
        {filterOptions.map(([id, label]) => {
          const selected = filter === id
          return (
            <button
              key={id}
              type="button"
              aria-pressed={selected}
              onClick={() => onFilterChange(id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 text-[13px] font-medium transition-all duration-200 ${
                selected
                  ? 'border-velia bg-velia text-white shadow-[0_8px_20px_-10px_rgba(43,107,255,0.85)]'
                  : 'border-ink/10 bg-surface text-graphite hover:border-velia/45 hover:text-ink'
              }`}
            >
              {label}
              <span
                className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 font-mono text-[10.5px] font-semibold ${
                  selected ? 'bg-white/20 text-white' : 'bg-mist text-graphite/65'
                }`}
              >
                {counts[id] ?? 0}
              </span>
            </button>
          )
        })}
      </div>

      {visible.length > 0 ? (
        <div className="mt-4 grid gap-4 xl:grid-cols-2">
          {visible.map((report) => (
            <ReportInboxCard key={report.id} report={report} onStatusChange={onStatusChange} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-[22px] border border-dashed border-ink/15 bg-surface p-8 text-center">
          <p className="text-[15px] font-medium text-ink">
            {filter === 'todos'
              ? 'Todavía no hay avisos.'
              : `No hay avisos en estado «${STATUS_META[filter]?.label}».`}
          </p>
          {filter !== 'todos' && (
            <button
              type="button"
              onClick={() => onFilterChange('todos')}
              className="btn-outline-dark mt-4 min-h-[44px]"
            >
              Ver todos los avisos
            </button>
          )}
        </div>
      )}

      <p className="mt-4 text-center text-[12px] leading-relaxed text-graphite/50 xl:text-left">
        Los avisos y los cambios de estado se guardan solo en este navegador. «Restablecer demo» recupera los
        cuatro avisos de ejemplo.
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Panel municipal                                                    */
/* ------------------------------------------------------------------ */

export default function MunicipalApp({ reports, setReportStatus, resetDemo, storageError }) {
  const [view, setView] = useState('panel')
  const [selectedVehicleId, setSelectedVehicleId] = useState('V-01')
  const [readAlerts, setReadAlerts] = useState(() => new Set())
  const [filter, setFilter] = useState('todos')
  const [resetArmed, setResetArmed] = useState(false)

  const selectedVehicle = VEHICLES.find((vehicle) => vehicle.id === selectedVehicleId) || VEHICLES[0]
  const openReports = reports.filter((report) => report.status !== 'resuelto').length
  const averageBattery = Math.round(
    VEHICLES.reduce((total, vehicle) => total + vehicle.battery, 0) / VEHICLES.length,
  )
  const pendingAlerts = ALERTS.filter((alert) => !readAlerts.has(alert.id)).length
  const counts = { avisos: openReports, alertas: pendingAlerts }

  const toggleAlert = (id) => {
    setReadAlerts((previous) => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const confirmReset = () => {
    resetDemo()
    setReadAlerts(new Set())
    setResetArmed(false)
    setFilter('todos')
  }

  const navButton = (item, compact = false) => {
    const Icon = item.icon
    const selected = view === item.id
    const count = counts[item.id]
    return (
      <button
        key={item.id}
        type="button"
        aria-current={selected ? 'page' : undefined}
        onClick={() => {
          setView(item.id)
          setResetArmed(false)
        }}
        className={
          compact
            ? `inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-[13px] font-medium transition-all duration-200 ${
                selected
                  ? 'border-velia bg-velia text-white shadow-[0_8px_20px_-10px_rgba(43,107,255,0.85)]'
                  : 'border-ink/10 bg-surface text-graphite hover:border-velia/45 hover:text-ink'
              }`
            : `relative flex min-h-[46px] w-full items-center gap-2.5 rounded-xl px-3 text-[13.5px] font-medium transition-all duration-200 ${
                selected
                  ? 'bg-velia text-white shadow-[0_10px_24px_-12px_rgba(43,107,255,0.9)]'
                  : 'text-graphite/75 hover:bg-mist hover:text-ink'
              }`
        }
      >
        <Icon className="h-[17px] w-[17px] shrink-0" strokeWidth={1.9} aria-hidden="true" />
        {item.label}
        {count > 0 && (
          <span
            className={`ml-auto inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 font-mono text-[10.5px] font-semibold ${
              selected ? 'bg-white/20 text-white' : 'bg-velia/10 text-velia-700'
            }`}
          >
            {count}
          </span>
        )}
      </button>
    )
  }

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 pb-16 pt-4 sm:px-6 sm:pt-6 lg:px-8">
      {/* Cabecera del panel */}
      <div className="grain relative overflow-hidden rounded-[26px] bg-panel p-5 text-white shadow-[0_30px_60px_-36px_rgba(16,17,20,0.6)] sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_120%_at_85%_0%,rgba(43,107,255,0.28),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-blueprint-light opacity-50 [mask-image:linear-gradient(to_right,transparent,black_60%)]"
        />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-white/50">
              <span className="eyebrow-dot" aria-hidden="true" />
              Panel municipal · Demo
            </p>
            <h1 className="mt-3 text-[clamp(1.55rem,4vw,2.15rem)] font-bold leading-[1.05] tracking-[-0.035em] text-white">
              Supervisión de flota
            </h1>
            <p className="mt-1.5 text-[13.5px] text-white/55">Distrito Centro · Turno de mañana</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-velia/35 bg-velia/15 px-3 py-1.5 text-[11.5px] font-medium leading-none text-[#BBD7FF]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6EA8FF] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6EA8FF]" />
              </span>
              En directo
            </span>
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] leading-none text-white/60">
              Mié · 14:32
            </span>
          </div>
        </div>
      </div>

      {storageError && (
        <p
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-2xl border border-[#F2B33D]/40 bg-[#F2B33D]/10 px-4 py-3 text-[13px] leading-relaxed text-graphite"
        >
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B37A12]" aria-hidden="true" />
          Tu navegador no permite guardar datos locales: los cambios se mantendrán solo mientras esta pestaña
          siga abierta.
        </p>
      )}

      {/* Navegación compacta (móvil y tableta) */}
      <nav
        aria-label="Secciones del panel municipal"
        className="no-scrollbar -mx-4 mt-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:hidden"
      >
        <div className="flex w-max gap-2 pb-1">{VIEWS.map((item) => navButton(item, true))}</div>
      </nav>

      <div className="mt-4 grid gap-4 lg:grid-cols-[216px_minmax(0,1fr)] lg:items-start lg:gap-6 xl:gap-7">
        {/* Barra lateral (escritorio) */}
        <aside className="hidden lg:sticky lg:top-24 lg:block">
          <div className="rounded-[24px] border border-ink/[0.08] bg-surface p-3 shadow-[0_1px_2px_rgba(16,17,20,0.04),0_18px_40px_-30px_rgba(16,17,20,0.25)]">
            <p className="px-2 pb-2 pt-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-graphite/40">
              Menú
            </p>
            <div className="flex flex-col gap-1">{VIEWS.map((item) => navButton(item))}</div>

            <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-ink/[0.07] bg-mist/60 p-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-velia/12 font-mono text-[11px] font-bold text-velia-700">
                CC
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block truncate text-[12px] font-semibold text-ink">Centro de control</span>
                <span className="mt-0.5 block truncate text-[11px] text-graphite/55">Operador de turno</span>
              </span>
            </div>
          </div>

          <p className="mt-3 px-2 text-[11.5px] leading-relaxed text-graphite/50">
            Datos de ejemplo. La actividad no procede de vehículos ni de un ayuntamiento real.
          </p>
        </aside>

        {/* Contenido */}
        <div className="min-w-0">
          {/* ---------------------------------------------- Panel */}
          {view === 'panel' && (
            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_336px]">
              <div className="flex min-w-0 flex-col gap-4">
                <div className="rounded-[26px] border border-white/[0.08] bg-[#0C0F12] p-3 text-white sm:p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                        Zona operativa
                      </p>
                      <p className="mt-0.5 text-[14px] font-bold text-white">Distrito Centro</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/55">
                      <Route className="h-3.5 w-3.5 text-[#8CC2FF]" aria-hidden="true" />
                      Toca un vehículo en el mapa
                    </span>
                  </div>

                  <CityMap
                    mode="fleet"
                    selectedVehicle={selectedVehicleId}
                    onSelectVehicle={setSelectedVehicleId}
                  />

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 px-1 text-[11px] text-white/60">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#6EA8FF]" aria-hidden="true" />
                      Vehículo en servicio
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-[2px] w-4 rounded bg-[#5B9BFF]" aria-hidden="true" />
                      Ruta de limpieza
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#F2B33D]" aria-hidden="true" />
                      Requiere atención
                    </span>
                  </div>
                </div>

                <SelectedVehicleCard vehicle={selectedVehicle} onOpenFleet={() => setView('vehiculos')} />

                <dl className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl border border-ink/[0.08] bg-surface p-3 sm:p-4">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.13em] text-graphite/45 sm:text-[10px]">
                      Unidades
                    </dt>
                    <dd className="mt-1.5 text-[1.35rem] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[1.6rem]">
                      {VEHICLES.length}
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-ink/[0.08] bg-surface p-3 sm:p-4">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.13em] text-graphite/45 sm:text-[10px]">
                      Batería media
                    </dt>
                    <dd className="mt-1.5 text-[1.35rem] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[1.6rem]">
                      {averageBattery}%
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-ink/[0.08] bg-surface p-3 sm:p-4">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.13em] text-graphite/45 sm:text-[10px]">
                      Avisos abiertos
                    </dt>
                    <dd className="mt-1.5 text-[1.35rem] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[1.6rem]">
                      {openReports}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Columna derecha */}
              <div className="flex min-w-0 flex-col gap-4">
                <SectionCard
                  title="Vehículos"
                  action={
                    <span className="rounded-full bg-mist px-2.5 py-1 font-mono text-[10.5px] text-graphite/60">
                      {VEHICLES.length} unidades
                    </span>
                  }
                >
                  <div className="flex flex-col gap-2">
                    {VEHICLES.map((vehicle) => (
                      <VehicleCard
                        key={vehicle.id}
                        vehicle={vehicle}
                        selected={vehicle.id === selectedVehicleId}
                        onSelect={setSelectedVehicleId}
                      />
                    ))}
                  </div>
                </SectionCard>

                <SectionCard
                  title="Alertas técnicas"
                  action={
                    <button
                      type="button"
                      onClick={() => setView('alertas')}
                      className="-my-2 inline-flex min-h-[44px] items-center gap-1 px-1 text-[12.5px] font-medium text-velia-700 transition-colors hover:text-ink"
                    >
                      Ver todas
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  }
                >
                  <div className="flex flex-col gap-2">
                    {ALERTS.map((alert) => (
                      <AlertCard
                        key={alert.id}
                        alert={alert}
                        read={readAlerts.has(alert.id)}
                        onToggle={toggleAlert}
                      />
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Historial de recorridos" hint="Últimos recorridos completados · hoy">
                  <HistoryList />
                </SectionCard>
              </div>
            </div>
          )}

          {/* ---------------------------------------------- Vehículos */}
          {view === 'vehiculos' && (
            <div>
              <p className="eyebrow text-velia-700">
                <span className="eyebrow-dot" aria-hidden="true" />
                Flota de demostración
              </p>
              <h2 className="mt-2 text-[clamp(1.45rem,3vw,1.9rem)] font-bold leading-tight tracking-[-0.03em] text-ink">
                Vehículos
              </h2>
              <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-graphite/65">
                Tres barredoras autónomas de ejemplo. Elige una unidad para situarla en el mapa del panel y
                consultar su estado, ruta y batería.
              </p>

              <div className="mt-5 grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
                {VEHICLES.map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    selected={vehicle.id === selectedVehicleId}
                    onSelect={setSelectedVehicleId}
                    detailed
                  />
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12.5px] leading-relaxed text-graphite/55">
                  Vehículo seleccionado: <span className="font-semibold text-ink">{selectedVehicle.id}</span> · los
                  datos de flota son estáticos y sirven para ilustrar la demo.
                </p>
                <button
                  type="button"
                  onClick={() => setView('panel')}
                  className="btn-primary min-h-[44px] shrink-0 px-5"
                >
                  <MapIcon className="h-4 w-4" aria-hidden="true" />
                  Ver en el mapa
                </button>
              </div>
            </div>
          )}

          {/* ---------------------------------------------- Alertas */}
          {view === 'alertas' && (
            <div>
              <p className="eyebrow text-velia-700">
                <span className="eyebrow-dot" aria-hidden="true" />
                Mantenimiento
              </p>
              <h2 className="mt-2 text-[clamp(1.45rem,3vw,1.9rem)] font-bold leading-tight tracking-[-0.03em] text-ink">
                Alertas técnicas
              </h2>
              <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-graphite/65">
                Avisos de ejemplo sobre el estado de los sensores y del software de navegación. Marca una alerta
                como revisada para simular el trabajo del equipo técnico.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2B33D]/45 bg-[#F2B33D]/14 px-3 py-1.5 text-[12px] font-medium text-[#8a5a00] dark:text-[#F5C15E]">
                  <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  {pendingAlerts} pendientes
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-velia/25 bg-velia/10 px-3 py-1.5 text-[12px] font-medium text-velia-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {ALERTS.length - pendingAlerts} revisadas
                </span>
              </div>

              <div className="mt-4 grid gap-3 xl:grid-cols-2">
                {ALERTS.map((alert) => (
                  <div key={alert.id} className={CARD_CLASS}>
                    <AlertCard
                      alert={alert}
                      read={readAlerts.has(alert.id)}
                      onToggle={toggleAlert}
                      detailed
                    />
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[12px] leading-relaxed text-graphite/50">
                Las alertas son datos de ejemplo: marcarlas como revisadas no cambia el estado real de ningún
                vehículo.
              </p>
            </div>
          )}

          {/* ---------------------------------------------- Avisos */}
          {view === 'avisos' && (
            <ReportsInbox
              reports={reports}
              filter={filter}
              onFilterChange={setFilter}
              onStatusChange={setReportStatus}
              resetArmed={resetArmed}
              onArmReset={() => setResetArmed(true)}
              onCancelReset={() => setResetArmed(false)}
              onConfirmReset={confirmReset}
            />
          )}
        </div>
      </div>
    </div>
  )
}
