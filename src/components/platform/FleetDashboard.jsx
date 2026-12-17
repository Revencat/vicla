import {
  Bell,
  Check,
  ChevronRight,
  CircleAlert,
  History,
  LayoutDashboard,
  Map as MapIcon,
  Minus,
  Plus,
  Route,
  Settings,
  Truck,
} from 'lucide-react'
import { VeliaMark } from '../Logo.jsx'

/* ------------------------------------------------------------------ */
/*  Datos de ejemplo de la interfaz (concepto, no datos reales)        */
/* ------------------------------------------------------------------ */

export const demoVehicles = [
  { id: 'V-01', name: 'Barredora · Unidad 01', status: 'Limpiando', tone: 'brand', battery: 62, task: 'Ruta 3 de 5' },
  { id: 'V-02', name: 'Barredora · Unidad 02', status: 'En supervisión', tone: 'amber', battery: 38, task: 'Ruta 1 de 4' },
  { id: 'V-03', name: 'Barredora · Unidad 03', status: 'En carga', tone: 'blue', battery: 84, task: 'Depósito' },
]

export const demoAlerts = [
  { id: 1, tone: 'amber', title: 'V-02 · Sensor trasero', text: 'Revisar limpieza del LiDAR', time: 'hace 6 min' },
  { id: 2, tone: 'brand', title: 'V-01 · Actualización aplicada', text: 'Software de navegación actualizado', time: 'hace 22 min' },
]

export const demoHistory = [
  { id: 1, zone: 'Av. del Parque', time: '06:10 — 07:25', state: 'Completado' },
  { id: 2, zone: 'Casco histórico', time: '05:40 — 06:05', state: 'Completado' },
  { id: 3, zone: 'Ronda Norte', time: '05:10 — 05:35', state: 'Completado' },
]

export const toneStyles = {
  brand: { pill: 'bg-[#2B6BFF]/15 text-[#9CC4FF]', dot: 'bg-[#6EA8FF]', bar: 'bg-[#2B6BFF]' },
  amber: { pill: 'bg-[#F2B33D]/12 text-[#F5C15E]', dot: 'bg-[#F2B33D]', bar: 'bg-[#F2B33D]' },
  blue: { pill: 'bg-[#5AA7FF]/12 text-[#8CC2FF]', dot: 'bg-[#5AA7FF]', bar: 'bg-[#5AA7FF]' },
}

/* ------------------------------------------------------------------ */
/*  Mapa de la ciudad (SVG + marcadores en porcentaje)                */
/* ------------------------------------------------------------------ */

const MARKERS = [
  { id: 'V-01', x: 58.33, y: 45.7, tone: 'brand' },
  { id: 'V-02', x: 16.67, y: 24.6, tone: 'amber' },
  { id: 'V-03', x: 84.2, y: 82.7, tone: 'blue' },
]

const BUILDINGS = [
  [24, 24, 70, 62],
  [110, 30, 64, 52],
  [24, 158, 80, 62],
  [122, 150, 58, 92],
  [30, 222, 48, 34],
  [132, 334, 60, 62],
  [128, 462, 62, 44],
  [250, 20, 82, 72],
  [350, 30, 88, 58],
  [255, 152, 68, 84],
  [345, 142, 88, 66],
  [250, 312, 74, 82],
  [252, 406, 70, 88],
  [490, 20, 82, 72],
  [492, 212, 78, 42],
  [492, 302, 70, 88],
  [392, 462, 78, 46],
  [492, 456, 68, 52],
]

const TREES = [
  [372, 332],
  [394, 348],
  [416, 330],
  [438, 352],
  [380, 384],
  [424, 388],
  [402, 364],
]

export function FleetMap({ compact = false }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#101418]">
      <svg
        viewBox="0 0 600 520"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`map-grid-${compact ? 'c' : 'd'}`} width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M30 0H0V30" fill="none" stroke="rgba(255,255,255,0.028)" strokeWidth="1" />
          </pattern>
          <radialGradient id={`map-glow-${compact ? 'c' : 'd'}`} cx="50%" cy="48%" r="60%">
            <stop offset="0%" stopColor="#2B6BFF" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#2B6BFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Suelo urbano */}
        <rect width="600" height="520" fill="#161B21" />

        {/* Edificaciones */}
        <g fill="#1D242B" stroke="rgba(255,255,255,0.04)" strokeWidth="1">
          {BUILDINGS.map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="6" />
          ))}
        </g>

        {/* Parque */}
        <rect x="350" y="310" width="100" height="100" rx="16" fill="#101C40" />
        <g fill="#182B61">
          {TREES.map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="5.5" />
          ))}
        </g>

        {/* Río */}
        <path d="M545 520 C 562 470 584 424 600 402 L600 520 Z" fill="#0D2130" />
        <path d="M545 520 C 562 470 584 424 600 402" fill="none" stroke="rgba(120,190,235,0.16)" strokeWidth="2" />

        {/* Viario */}
        <g fill="none" stroke="#28313A" strokeLinecap="round">
          <path d="M215 -10 V530" strokeWidth="20" />
          <path d="M465 -10 V530" strokeWidth="16" />
          <path d="M-10 128 H610" strokeWidth="18" />
          <path d="M-10 280 H610" strokeWidth="22" />
          <path d="M-10 430 H610" strokeWidth="16" />
          <path d="M-10 362 L610 148" strokeWidth="30" />
        </g>
        <g fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1.2" strokeDasharray="7 9">
          <path d="M215 -10 V530" />
          <path d="M-10 280 H610" />
          <path d="M-10 362 L610 148" />
        </g>

        {/* Rótulos de vía */}
        <g fontFamily="'IBM Plex Mono', monospace" fill="rgba(255,255,255,0.32)" fontSize="8.5" letterSpacing="1.6">
          <text transform="translate(118 322) rotate(-19.6)">AV. DEL PARQUE</text>
          <text x="262" y="124">PLAZA NORTE</text>
          <text x="28" y="276">C/ MAYOR</text>
          <text x="476" y="275" transform="rotate(-90 476 275)">C/ DEL RÍO</text>
        </g>
        <text
          x="300"
          y="486"
          textAnchor="middle"
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="17"
          letterSpacing="7"
          fill="rgba(255,255,255,0.06)"
        >
          DISTRITO CENTRO
        </text>

        <rect width="600" height="520" fill={`url(#map-grid-${compact ? 'c' : 'd'})`} />
        <rect width="600" height="520" fill={`url(#map-glow-${compact ? 'c' : 'd'})`} />

        {/* Ruta de limpieza programada */}
        <path
          d="M 60 430 H 215 V 283 L 350 237.5 L 465 197 V 128 H 560"
          fill="none"
          stroke="#2B6BFF"
          strokeOpacity="0.16"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 60 430 H 215 V 283 L 350 237.5 L 465 197 V 128 H 560"
          fill="none"
          stroke="#5B9BFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="9 7"
          className="animate-dash-flow"
        />
        {/* Zona ya limpiada */}
        <path
          d="M 60 430 H 215 V 283 L 300 259"
          fill="none"
          stroke="#A8CCFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.85"
        />
      </svg>

      {/* Marcadores de vehículo */}
      {MARKERS.map((marker) => {
        const tone = toneStyles[marker.tone]
        return (
          <div
            key={marker.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
          >
            {marker.id === 'V-01' && !compact && (
              <span className="absolute left-1/2 top-1/2 -z-10 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2B6BFF]/20 blur-md" />
            )}
            <span
              className={`absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 rounded-full ${tone.dot} opacity-30 ${
                compact ? 'h-6 w-6' : 'h-9 w-9'
              } ${marker.id === 'V-01' ? 'animate-ping' : ''}`}
            />
            <span
              className={`relative flex items-center justify-center rounded-full border-2 border-[#0E1114] ${tone.dot} ${
                compact ? 'h-3.5 w-3.5' : 'h-4 w-4'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0E1114]" />
            </span>
            {!compact && (
              <span className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0B0E11]/90 px-1.5 py-0.5 font-mono text-[9px] font-medium tracking-wide text-white/85 shadow-sm">
                {marker.id}
              </span>
            )}
          </div>
        )
      })}

      {/* Ficha del vehículo seleccionado (solo escritorio) */}
      {!compact && (
        <div className="absolute z-10 hidden w-[196px] -translate-x-1/2 -translate-y-full sm:block" style={{ left: '58.33%', top: '45.7%', paddingBottom: 26 }}>
          <div className="rounded-xl border border-white/10 bg-[#0B0E11]/95 p-3 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-white/50">V-01</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2B6BFF]/15 px-2 py-0.5 text-[9.5px] font-medium text-[#9CC4FF]">
                <span className="h-1 w-1 rounded-full bg-[#6EA8FF]" />
                Limpiando
              </span>
            </div>
            <p className="mt-1.5 text-[12px] font-bold text-white">Barredora autónoma</p>
            <p className="text-[10px] text-white/50">Av. del Parque · sentido norte</p>
            <div className="mt-2.5 flex items-center gap-2">
              <span className="text-[9.5px] uppercase tracking-wider text-white/45">Batería</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full w-[62%] rounded-full bg-[#2B6BFF]" />
              </span>
              <span className="font-mono text-[10px] text-white/80">62%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Panel de supervisión (escritorio) — 1120 × 700 px                  */
/* ------------------------------------------------------------------ */

const NAV = [
  { label: 'Resumen', icon: LayoutDashboard },
  { label: 'Mapa', icon: MapIcon, active: true },
  { label: 'Vehículos', icon: Truck },
  { label: 'Rutas', icon: Route },
  { label: 'Alertas', icon: Bell, badge: '2' },
  { label: 'Historial', icon: History },
]

function PanelTitle({ children, action }) {
  return (
    <div className="mb-2.5 flex items-center justify-between">
      <h4 className="text-[12px] font-bold tracking-[-0.01em] text-white">{children}</h4>
      {action}
    </div>
  )
}

export default function FleetDashboard() {
  return (
    <div className="flex h-full w-full overflow-hidden bg-[#0C0F12] text-left text-white [font-family:Satoshi,ui-sans-serif,sans-serif]">
      {/* ------------------------------------------------ Barra lateral */}
      <aside className="flex w-[196px] shrink-0 flex-col border-r border-white/[0.06] bg-[#0A0D10] px-3.5 py-4">
        <div className="flex items-center gap-2 px-1.5">
          <VeliaMark className="h-5 w-5 text-white" />
          <span className="text-[13px] font-black tracking-[0.22em] text-white">VELIA</span>
          <span className="ml-auto rounded-md border border-white/10 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-white/45">
            Demo
          </span>
        </div>

        <p className="mt-6 px-1.5 font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/30">Supervisión</p>
        <nav className="mt-2 flex flex-col gap-0.5">
          {NAV.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className={`relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] ${
                  item.active ? 'bg-white/[0.07] font-medium text-white' : 'text-white/50'
                }`}
              >
                {item.active && <span className="absolute -left-3.5 top-1/2 h-4 w-[2.5px] -translate-y-1/2 rounded-r bg-[#2B6BFF]" />}
                <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                {item.label}
                {item.badge && (
                  <span className="ml-auto rounded-full bg-[#F2B33D]/15 px-1.5 py-0.5 font-mono text-[9px] text-[#F5C15E]">
                    {item.badge}
                  </span>
                )}
              </div>
            )
          })}
        </nav>

        <p className="mt-6 px-1.5 font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/30">Sistema</p>
        <div className="mt-2 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] text-white/50">
          <Settings className="h-3.5 w-3.5" strokeWidth={1.8} />
          Ajustes
        </div>

        <div className="mt-auto flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] p-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2B6BFF]/20 text-[10px] font-bold text-[#9CC4FF]">
            CC
          </span>
          <div className="leading-tight">
            <p className="text-[11px] font-medium text-white">Centro de control</p>
            <p className="text-[10px] text-white/40">Operador de turno</p>
          </div>
        </div>
      </aside>

      {/* ------------------------------------------------ Contenido */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Barra superior */}
        <header className="flex h-[56px] shrink-0 items-center justify-between border-b border-white/[0.06] px-5">
          <div className="flex items-baseline gap-3">
            <h3 className="text-[15px] font-bold tracking-[-0.02em] text-white">Supervisión de flota</h3>
            <span className="text-[11px] text-white/40">Distrito Centro · Turno de mañana</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2B6BFF]/25 bg-[#2B6BFF]/10 px-2.5 py-1 text-[10px] font-medium text-[#9CC4FF]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6EA8FF] opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#6EA8FF]" />
              </span>
              En directo
            </span>
            <span className="rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[10px] text-white/50">
              Mar · 14:32
            </span>
          </div>
        </header>

        <div className="grid min-h-0 flex-1 grid-cols-[1fr_292px]">
          {/* Mapa */}
          <div className="relative min-h-0 p-3">
            <div className="relative h-full overflow-hidden rounded-2xl border border-white/[0.07]">
              <FleetMap />

              {/* Controles del mapa */}
              <div className="absolute inset-x-3 top-3 flex items-start justify-between">
                <div className="rounded-xl border border-white/10 bg-[#0B0E11]/80 px-3 py-2 backdrop-blur">
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/40">Zona operativa</p>
                  <p className="text-[12px] font-bold text-white">Distrito Centro</p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-[#0B0E11]/85 text-white/70 backdrop-blur">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-[#0B0E11]/85 text-white/70 backdrop-blur">
                    <Minus className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              {/* Leyenda */}
              <div className="absolute bottom-3 left-3 flex items-center gap-3 rounded-xl border border-white/10 bg-[#0B0E11]/85 px-3 py-2 text-[10px] text-white/65 backdrop-blur">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6EA8FF]" />
                  Vehículo en servicio
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-[2px] w-4 rounded bg-[#5B9BFF]" />
                  Ruta de limpieza
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2B33D]" />
                  Requiere atención
                </span>
              </div>

              {/* Escala */}
              <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-lg bg-[#0B0E11]/75 px-2 py-1 font-mono text-[9px] text-white/45 backdrop-blur">
                <span className="h-[5px] w-10 border-x border-b border-white/40" />
                200 m
              </div>
            </div>
          </div>

          {/* Panel derecho */}
          <aside className="flex min-h-0 flex-col gap-3 overflow-hidden border-l border-white/[0.06] p-4">
            {/* Vehículos */}
            <section>
              <PanelTitle
                action={
                  <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[9px] text-white/50">
                    3 unidades
                  </span>
                }
              >
                Vehículos
              </PanelTitle>
              <div className="flex flex-col gap-2">
                {demoVehicles.map((vehicle) => {
                  const tone = toneStyles[vehicle.tone]
                  return (
                    <div
                      key={vehicle.id}
                      className={`rounded-xl border p-2.5 ${
                        vehicle.id === 'V-01' ? 'border-[#2B6BFF]/35 bg-[#2B6BFF]/[0.06]' : 'border-white/[0.06] bg-white/[0.025]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-medium tracking-[0.1em] text-white/55">
                            {vehicle.id}
                          </span>
                          <span className="text-[11.5px] font-medium text-white">{vehicle.name}</span>
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[9.5px] font-medium ${tone.pill}`}>
                          <span className={`h-1 w-1 rounded-full ${tone.dot}`} />
                          {vehicle.status}
                        </span>
                        <span className="font-mono text-[9.5px] text-white/40">{vehicle.task}</span>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-white/35">Bat.</span>
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                          <span className={`block h-full rounded-full ${tone.bar}`} style={{ width: `${vehicle.battery}%` }} />
                        </span>
                        <span className="w-7 text-right font-mono text-[10px] text-white/75">{vehicle.battery}%</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Alertas técnicas */}
            <section>
              <PanelTitle
                action={
                  <span className="inline-flex items-center gap-1 font-mono text-[9px] text-white/40">
                    Ver todas <ChevronRight className="h-3 w-3" />
                  </span>
                }
              >
                Alertas técnicas
              </PanelTitle>
              <div className="flex flex-col gap-1.5">
                {demoAlerts.map((alert) => {
                  const tone = toneStyles[alert.tone]
                  return (
                    <div key={alert.id} className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-2.5">
                      <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${tone.pill}`}>
                        {alert.tone === 'amber' ? (
                          <CircleAlert className="h-3.5 w-3.5" />
                        ) : (
                          <Check className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <div className="min-w-0 leading-snug">
                        <p className="text-[11px] font-medium text-white">{alert.title}</p>
                        <p className="text-[10px] text-white/45">{alert.text}</p>
                      </div>
                      <span className="ml-auto shrink-0 font-mono text-[9px] text-white/30">{alert.time}</span>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Historial de recorridos */}
            <section className="min-h-0 flex-1">
              <PanelTitle
                action={
                  <span className="inline-flex items-center gap-1 font-mono text-[9px] text-white/40">
                    Hoy <ChevronRight className="h-3 w-3" />
                  </span>
                }
              >
                Historial de recorridos
              </PanelTitle>
              <div className="overflow-hidden rounded-xl border border-white/[0.06]">
                {demoHistory.map((row, index) => (
                  <div
                    key={row.id}
                    className={`flex items-center justify-between px-2.5 py-2 ${
                      index > 0 ? 'border-t border-white/[0.05]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2B6BFF]/12 text-[#9CC4FF]">
                        <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                      </span>
                      <div className="leading-tight">
                        <p className="text-[10.5px] font-medium text-white/85">{row.zone}</p>
                        <p className="font-mono text-[9px] text-white/35">{row.time}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[9px] text-[#9CC4FF]">{row.state}</span>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}
