import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Sweeper from '../Sweeper.jsx'

/**
 * Escena panorámica ilustrada: barredora autónoma VELIA al amanecer en una
 * avenida urbana moderna. Ilustración vectorial original (sin fotografías).
 */

const FAR_BUILDINGS = [
  [0, 140, 70], [70, 190, 54], [124, 120, 90], [214, 220, 60], [274, 160, 76], [350, 250, 64],
  [414, 180, 88], [502, 140, 52], [554, 210, 70], [624, 170, 84], [708, 120, 60], [768, 200, 72],
  [840, 150, 58], [898, 110, 90], [988, 180, 64], [1052, 230, 72], [1124, 150, 60], [1184, 190, 84],
  [1268, 120, 56], [1324, 170, 78], [1402, 200, 62], [1464, 130, 86], [1550, 160, 60],
]

const MID_BUILDINGS = [
  [26, 96, 112], [150, 62, 144], [252, 126, 92], [382, 74, 122], [500, 134, 104], [640, 84, 112],
  [760, 112, 92], [880, 64, 134], [1010, 104, 102], [1140, 74, 124], [1260, 124, 92], [1380, 84, 114],
  [1490, 112, 94],
]

export default function CityPanorama({ className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const p = `cp-${uid}`
  const reduce = useReducedMotion()

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[28px] bg-[#070A0E] sm:aspect-[21/9] sm:rounded-[36px] ${className}`}
      role="img"
      aria-label="Ilustración de una barredora municipal autónoma VELIA trabajando al amanecer en una avenida urbana moderna"
    >
      {/* Escena ilustrada */}
      <div className="relative aspect-[5/4] overflow-hidden sm:absolute sm:inset-0 sm:aspect-auto">
      {/* Cielo */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#081019" />
            <stop offset="42%" stopColor="#0F2230" />
            <stop offset="66%" stopColor="#1C3B3E" />
            <stop offset="70%" stopColor="#0B1218" />
            <stop offset="100%" stopColor="#07090C" />
          </linearGradient>
          <radialGradient id={`${p}-sun`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A8CCFF" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#6EA8FF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#2B6BFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${p}-haze`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6EA8FF" stopOpacity="0" />
            <stop offset="100%" stopColor="#6EA8FF" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id={`${p}-road`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#131A1F" />
            <stop offset="100%" stopColor="#07090B" />
          </linearGradient>
          <linearGradient id={`${p}-bldg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#12222D" />
            <stop offset="100%" stopColor="#0A131A" />
          </linearGradient>
        </defs>

        {/* Cielo y resplandor del amanecer */}
        <rect width="1600" height="640" fill={`url(#${p}-sky)`} />
        <ellipse cx="1090" cy="405" rx="430" ry="220" fill={`url(#${p}-sun)`} />
        <circle cx="1090" cy="398" r="34" fill="#D6E6FF" opacity="0.75" />

        {/* Nubes finas */}
        <g fill="#ffffff" opacity="0.05">
          <ellipse cx="300" cy="120" rx="260" ry="16" />
          <ellipse cx="1240" cy="90" rx="320" ry="18" />
          <ellipse cx="760" cy="180" rx="380" ry="14" />
        </g>

        {/* Skyline lejano */}
        <g fill="#102230" opacity="0.9">
          {FAR_BUILDINGS.map(([x, h, w], i) => (
            <rect key={i} x={x} y={430 - h} width={w} height={h} rx="3" />
          ))}
        </g>
        <rect y="300" width="1600" height="132" fill={`url(#${p}-haze)`} />

        {/* Skyline medio con ventanas encendidas */}
        <g>
          {MID_BUILDINGS.map(([x, h, w], i) => {
            const top = 438 - h
            return (
              <g key={i}>
                <rect x={x} y={top} width={w} height={h} rx="4" fill={`url(#${p}-bldg)`} />
                <rect x={x} y={top} width={w} height="2" fill="rgba(140,184,255,0.25)" />
                {Array.from({ length: Math.floor((h - 20) / 22) }).map((_, row) =>
                  Array.from({ length: Math.floor((w - 16) / 16) }).map((_, col) => {
                    const lit = (row * 7 + col * 3 + i * 5) % 5 < 2
                    if (!lit) return null
                    return (
                      <rect
                        key={`${row}-${col}`}
                        x={x + 10 + col * 16}
                        y={top + 14 + row * 22}
                        width="7"
                        height="9"
                        rx="1"
                        fill={(row + col + i) % 3 === 0 ? '#F2C879' : '#7FB3FF'}
                        opacity="0.5"
                      />
                    )
                  }),
                )}
              </g>
            )
          })}
        </g>

        {/* Árboles y farolas */}
        <g fill="#0A151A">
          {Array.from({ length: 16 }).map((_, i) => {
            const x = 40 + i * 104
            const r = 18 + ((i * 7) % 11)
            return (
              <g key={i}>
                <rect x={x - 2} y={412} width="4" height="30" />
                <ellipse cx={x} cy={404} rx={r} ry={r * 0.82} />
              </g>
            )
          })}
        </g>
        <g stroke="#0A151A" strokeWidth="3" fill="none">
          {[200, 730, 1260, 1500].map((x) => (
            <g key={x}>
              <path d={`M ${x} 440 V 322 Q ${x} 310 ${x + (x > 800 ? -16 : 16)} 310`} />
              <circle cx={x + (x > 800 ? -18 : 18)} cy="310" r="5" fill="#A8CCFF" stroke="none" opacity="0.75" />
            </g>
          ))}
        </g>

        {/* Calzada */}
        <rect y="438" width="1600" height="202" fill={`url(#${p}-road)`} />
        <rect y="438" width="1600" height="2" fill="rgba(168,204,255,0.22)" />

        {/* Línea de carril y reflejos */}
        <g stroke="#E9F5EE" strokeWidth="5" strokeLinecap="round" opacity="0.55">
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={i} x1={-60 + i * 170} y1="556" x2={10 + i * 170} y2="556" />
          ))}
        </g>
        <g opacity="0.5">
          <ellipse cx="1090" cy="520" rx="26" ry="78" fill="#6EA8FF" opacity="0.22" />
          <ellipse cx="200" cy="500" rx="18" ry="60" fill="#F2C879" opacity="0.12" />
        </g>
        {/* Acera y bordillo */}
        <rect y="592" width="1600" height="10" fill="#0E1418" />
        <rect y="600" width="1600" height="40" fill="#0A0E11" />
      </svg>

      {/* Vehículo con flotación muy sutil (posición en un contenedor estático
          para que la animación vertical no anule el centrado horizontal) */}
      <div className="absolute bottom-[6%] left-[8%] right-[8%] sm:bottom-[4%] sm:left-[6%] sm:right-auto sm:w-[48%] lg:w-[44%]">
        <motion.div
          className="relative"
          animate={reduce ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="absolute inset-x-[12%] bottom-[1%] h-[9%] rounded-[100%] bg-black/70 blur-xl" aria-hidden="true" />
          <Sweeper variant="autonomous" className="relative h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]" />
        </motion.div>
      </div>

      {/* Etiquetas de la escena */}
      <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between sm:inset-x-7 sm:top-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-velia" aria-hidden="true" />
          Horizonte VELIA
        </span>
        <span className="hidden rounded-full border border-white/10 bg-black/35 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 backdrop-blur-md sm:inline-flex">
          Ilustración · Escena conceptual
        </span>
      </div>

      {/* Viñeta inferior para legibilidad (solo escritorio) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-black/70 via-black/20 to-transparent sm:block"
      />
      </div>

      {/* Pie de la escena: en flujo en móvil, superpuesto en escritorio */}
      <div className="relative px-5 pb-5 pt-4 sm:pointer-events-none sm:absolute sm:bottom-6 sm:left-7 sm:right-7 sm:p-0">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-[15px] font-medium leading-snug text-white sm:text-lg">
            Recorridos autónomos. Supervisión humana. Ciudades más limpias.
          </p>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 sm:block">
            Servicio supervisado · Entorno autorizado
          </span>
        </div>
      </div>
    </div>
  )
}
