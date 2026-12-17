import { useId } from 'react'
import { BLADE_PATH, HUB_HOLE_RADIUS, HUB_RADIUS, ROTATIONS } from './Logo.jsx'
import Sweeper3D from './Sweeper3D.jsx'
import { useVehicleModel } from '../hooks/useVehicleModel.js'

/**
 * Ilustración técnica de una barredora municipal (vista lateral 2D).
 *
 * variant="conventional" → barredora de serie: franja gris, balizas ámbar,
 *                           conductor en la cabina y sin equipamiento autónomo.
 * variant="autonomous"   → la misma máquina con LiDAR, cámaras, GPS, detalles
 *                           VELIA, franja verde y cabina sin conductor.
 * perception             → añade los haces y anillos de percepción (decorativos).
 *
 * Lienzo: 1040 × 520, suelo en y = 468.
 *
 * El componente público `Sweeper` (al final del archivo) elige entre esta
 * vista 2D y el concepto isométrico 3D según la preferencia global.
 */

const WHEELS = [
  { cx: 258, cy: 404 },
  { cx: 742, cy: 404 },
]

const CAB_PATH =
  'M 552 394 L 552 160 Q 552 128 584 128 L 748 128 Q 766 128 778 142 L 850 216 Q 862 230 864 250 L 874 354 Q 876 386 846 390 L 552 394 Z'

const WINDOW_PATH =
  'M 610 150 H 738 Q 752 150 750 165 L 734 259 Q 731 272 718 272 H 608 Q 596 272 596 260 V 162 Q 596 150 610 150 Z'

const WINDSHIELD_PATH = 'M 777 147 L 844 222 Q 850 230 851 240 L 853 268 L 793 268 Z'

const BLADE_ROTATIONS = ROTATIONS

function arcPath(cx, cy, r, a0, a1) {
  const rad = (deg) => (deg * Math.PI) / 180
  const x0 = cx + r * Math.cos(rad(a0))
  const y0 = cy + r * Math.sin(rad(a0))
  const x1 = cx + r * Math.cos(rad(a1))
  const y1 = cy + r * Math.sin(rad(a1))
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`
}

/* ------------------------------------------------------------------ */
/*  Rueda                                                             */
/* ------------------------------------------------------------------ */

function Wheel({ cx, cy, p, auto }) {
  return (
    <g>
      {/* Neumático con borde cromado */}
      <circle cx={cx} cy={cy} r="64" fill={`url(#${p}-tire)`} />
      <circle cx={cx} cy={cy} r="64" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

      {/* Dibujo del neumático con detalles cromados */}
      <g stroke="#2B3239" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
        {Array.from({ length: 44 }).map((_, i) => {
          const a = (i * 8.18 * Math.PI) / 180
          const highlight = i % 4 === 0 ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.08)'
          return (
            <line
              key={i}
              x1={cx + Math.cos(a) * 58.5}
              y1={cy + Math.sin(a) * 58.5}
              x2={cx + Math.cos(a + 0.055) * 63}
              y2={cy + Math.sin(a + 0.055) * 63}
              stroke={highlight}
              strokeWidth={i % 4 === 0 ? 3 : 2}
            />
          )
        })}
      </g>

      {/* Flanco con doble borde */}
      <circle cx={cx} cy={cy} r="52.5" fill="none" stroke="#1F242A" strokeWidth="5" />
      <circle cx={cx} cy={cy} r="50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
      <circle cx={cx} cy={cy} r="48.5" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.4" />
      <path
        d={`M ${cx - 45.5} ${cy - 30.5} A 55 55 0 0 1 ${cx - 10} ${cy - 54.5}`}
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="3.4"
        strokeLinecap="round"
      />

      {/* Llanta con borde cromado */}
      <circle cx={cx} cy={cy} r="39" fill={`url(#${p}-rim)`} />
      <circle cx={cx} cy={cy} r="39" fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="36" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="34.5" fill="#15191D" />

      {/* Disco y pinza de freno con acento cromado */}
      <circle cx={cx} cy={cy} r="27" fill="none" stroke="#2D343B" strokeWidth="5" />
      <path
        d={arcPath(cx, cy, 27, 22, 82)}
        fill="none"
        stroke={auto ? '#2B6BFF' : '#59626B'}
        strokeWidth={auto ? 7 : 5}
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r="25" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

      {/* Radios en turbina con acento cromado */}
      <g fill={`url(#${p}-spoke)`}>
        {BLADE_ROTATIONS.map((deg) => (
          <path
            key={deg}
            d={`M ${cx - 3.5} ${cy - 7} L ${cx + 8} ${cy - 34.5} L ${cx + 16} ${cy - 31.5} L ${cx + 6} ${cy - 4} Z`}
            transform={`rotate(${deg} ${cx} ${cy})`}
          />
        ))}
      </g>
      <circle cx={cx} cy={cy} r="21.5" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />

      {/* Buje y tornillos con detalle cromado */}
      <circle cx={cx} cy={cy} r="11" fill={`url(#${p}-rim)`} />
      <circle cx={cx} cy={cy} r="11" fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="4.6" fill="#1A1E22" />
      {BLADE_ROTATIONS.map((deg) => {
        const a = ((deg + 36) * Math.PI) / 180
        return (
          <circle
            key={deg}
            cx={cx + Math.cos(a) * 7.8}
            cy={cy + Math.sin(a) * 7.8}
            r="1.35"
            fill="#22272C"
          />
        )
      })}
      {/* Núcleo del buje cromado */}
      <circle cx={cx} cy={cy} r="9" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Cepillo frontal (coordenadas locales, centro x = 0, suelo y = 468) */
/* ------------------------------------------------------------------ */

function Brush({ p, auto }) {
  const bristles = Array.from({ length: 15 }).map((_, i) => {
    const t = i / 14
    return {
      x1: -15 + t * 30,
      x2: -31 + t * 62,
      light: i % 2 === 0,
    }
  })

  return (
    <g>
      {/* Sombra de contacto */}
      <ellipse cx="0" cy="470" rx="40" ry="4.6" fill="#000" opacity="0.38" />

      {/* Falda de cerdas con gradiente dual */}
      <path d="M -18 400 L 18 400 L 34 463 L -34 463 Z" fill={`url(#${p}-brush)`} />
      <g strokeLinecap="round">
        {bristles.map((b, i) => {
          const color = b.light ? '#707A84' : '#434C55'
          const opacity = b.light ? 0.95 : 0.8
          const highlight = i % 3 === 0 ? `rgba(255,255,255,0.1)` : 'none'
          return (
            <line
              key={i}
              x1={b.x1}
              y1="402"
              x2={b.x2}
              y2="462"
              stroke={highlight === 'none' ? color : `rgba(255,255,255,0.2)`}
              strokeWidth={b.light ? 2.2 : 1.9}
              opacity={opacity}
            />
          )
        })}
      </g>
      {/* Puntas que tocan el suelo */}
      <g stroke="#7B858F" strokeWidth="1.9" strokeLinecap="round" opacity="0.85">
        {Array.from({ length: 11 }).map((_, i) => {
          const x = -30 + i * 6
          return <line key={i} x1={x} y1="461" x2={x + (i % 2 === 0 ? 0.4 : -0.4)} y2="469.5" />
        })}
      </g>

      {/* Collarín con acento cromado */}
      <rect x="-23" y="389" width="46" height="13" rx="5.5" fill={`url(#${p}-dark)`} />
      <rect x="-17" y="393" width="34" height="2.6" rx="1.3" fill={auto ? '#6EA8FF' : '#9AA3AC'} />
      <rect x="-23" y="389" width="46" height="13" rx="5.5" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />

      {/* Motor con detalle cromado */}
      <rect x="-16" y="373" width="32" height="22" rx="8" fill={`url(#${p}-dark)`} />
      <rect x="-16" y="373" width="32" height="22" rx="8" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      <path d="M -10 376.5 H 10" stroke="rgba(255,255,255,0.16)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="0" cy="384" r="3" fill="#0B0D10" />
      <circle cx="0" cy="384" r="1.2" fill="#6E7882" />
      {/* Acento cromado en el motor */}
      <path d="M -8 378 H 8" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeLinecap="round" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Marca VELIA (decal en el vehículo)                                */
/* ------------------------------------------------------------------ */

function VeliaDecal({ p }) {
  return (
    <g transform="translate(374 250) scale(0.172)" fill="#15181C" mask={`url(#${p}-markmask)`}>
      <circle cx="100" cy="100" r={HUB_RADIUS} />
      {BLADE_ROTATIONS.map((deg) => (
        <path key={deg} d={BLADE_PATH} transform={`rotate(${deg} 100 100)`} />
      ))}
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Componente principal                                              */
/* ------------------------------------------------------------------ */

function Sweeper2D({
  variant = 'autonomous',
  className = '',
  perception = false,
  title,
  ...props
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const p = `sw-${uid}`
  const auto = variant === 'autonomous'

  const glass = `url(#${p}-glass)`
  const body = `url(#${p}-body)`
  const green = `url(#${p}-green)`
  const outline = 'rgba(12,14,17,0.18)'

  return (
    <svg
      viewBox="0 0 1040 520"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      <defs>
        {/* Cuerpo */}
        <linearGradient id={`${p}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#F5F7F8" />
          <stop offset="100%" stopColor="#D8DEE4" />
        </linearGradient>
        <linearGradient id={`${p}-lidar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCE1E6" />
        </linearGradient>
        <linearGradient id={`${p}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Oscuros */}
        <linearGradient id={`${p}-dark`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3E454D" />
          <stop offset="55%" stopColor="#1F2429" />
          <stop offset="100%" stopColor="#0D0F12" />
        </linearGradient>
        <linearGradient id={`${p}-brush`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2C3339" />
          <stop offset="100%" stopColor="#111418" />
        </linearGradient>

        {/* Cristales */}
        <linearGradient id={`${p}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#587690" />
          <stop offset="42%" stopColor="#243643" />
          <stop offset="100%" stopColor="#0C151C" />
        </linearGradient>

        {/* Verde VELIA */}
        <linearGradient id={`${p}-green`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E4FD8" />
          <stop offset="55%" stopColor="#2B6BFF" />
          <stop offset="100%" stopColor="#7FB3FF" />
        </linearGradient>
        <linearGradient id={`${p}-lidar-glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#13235C" />
          <stop offset="45%" stopColor="#6EA8FF" />
          <stop offset="100%" stopColor="#173A8F" />
        </linearGradient>
        <linearGradient id={`${p}-red`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF6B6B" />
          <stop offset="100%" stopColor="#C22F36" />
        </linearGradient>
        <linearGradient id={`${p}-amber`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD27A" />
          <stop offset="55%" stopColor="#F5A623" />
          <stop offset="100%" stopColor="#C97A10" />
        </linearGradient>

        {/* Ruedas */}
        <radialGradient id={`${p}-tire`} cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#1D2227" />
          <stop offset="72%" stopColor="#121518" />
          <stop offset="100%" stopColor="#090B0D" />
        </radialGradient>
        <linearGradient id={`${p}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6EAED" />
          <stop offset="45%" stopColor="#A8B1BA" />
          <stop offset="100%" stopColor="#5E6872" />
        </linearGradient>
        <linearGradient id={`${p}-spoke`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DDE2E6" />
          <stop offset="50%" stopColor="#98A2AB" />
          <stop offset="100%" stopColor="#59636D" />
        </linearGradient>

        {/* Sombra y haces */}
        <radialGradient id={`${p}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.55" />
          <stop offset="62%" stopColor="#000000" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}-beam`} gradientUnits="userSpaceOnUse" x1="700" y1="100" x2="1035" y2="440">
          <stop offset="0%" stopColor="#6EA8FF" stopOpacity="0.34" />
          <stop offset="48%" stopColor="#6EA8FF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#6EA8FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-beam-corner`} gradientUnits="userSpaceOnUse" x1="892" y1="270" x2="1040" y2="410">
          <stop offset="0%" stopColor="#6EA8FF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#6EA8FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-groundbeam`} gradientUnits="userSpaceOnUse" x1="772" y1="0" x2="1024" y2="0">
          <stop offset="0%" stopColor="#6EA8FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#6EA8FF" stopOpacity="0" />
        </linearGradient>

        {/* Recortes */}
        <clipPath id={`${p}-hopper`}>
          <rect x="62" y="158" width="490" height="236" rx="26" />
        </clipPath>
        <clipPath id={`${p}-cab`}>
          <path d={CAB_PATH} />
        </clipPath>
        <clipPath id={`${p}-window`}>
          <path d={WINDOW_PATH} />
        </clipPath>
        <mask id={`${p}-markmask`} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <rect width="200" height="200" fill="#fff" />
          <circle cx="100" cy="100" r={HUB_HOLE_RADIUS} fill="#000" />
        </mask>
      </defs>

      {/* ------------------------------------------------ Sombra de contacto */}
      <ellipse cx="520" cy="470" rx="494" ry="17" fill={`url(#${p}-shadow)`} />
      <ellipse cx="520" cy="466" rx="402" ry="8" fill="#000000" opacity="0.26" />

      {/* ------------------------------------------------ Bajo el vehículo */}
      <rect x="78" y="380" width="806" height="34" rx="13" fill={`url(#${p}-dark)`} />
      <rect x="78" y="380" width="806" height="7" rx="3.5" fill="rgba(255,255,255,0.07)" />

      {/* Parachoques trasero */}
      <rect x="46" y="382" width="42" height="36" rx="11" fill={`url(#${p}-dark)`} stroke="#080A0C" strokeWidth="1.2" />
      <rect x="49" y="391" width="6" height="16" rx="3" fill="#E5484D" opacity="0.9" />

      {/* ------------------------------------------------ Tolva / cuerpo trasero */}
      <g>
        <rect x="62" y="158" width="490" height="236" rx="26" fill={body} />

        <g clipPath={`url(#${p}-hopper)`}>
          {/* Volumen */}
          <rect x="62" y="158" width="490" height="30" fill={`url(#${p}-sheen)`} />
          <rect x="62" y="290" width="490" height="104" fill="rgba(16,17,20,0.03)" />

          {/* Juntas de paneles */}
          <line x1="204" y1="158" x2="204" y2="394" stroke="rgba(16,17,20,0.09)" strokeWidth="2" />
          <line x1="205.6" y1="158" x2="205.6" y2="394" stroke="rgba(255,255,255,0.7)" strokeWidth="1.4" />
          <line x1="398" y1="158" x2="398" y2="394" stroke="rgba(16,17,20,0.07)" strokeWidth="2" />
          <line x1="399.5" y1="158" x2="399.5" y2="394" stroke="rgba(255,255,255,0.6)" strokeWidth="1.4" />

          {/* Franja corporativa */}
          <rect x="62" y="338" width="490" height="6" fill={auto ? green : '#B4BBC2'} />
        </g>

        {/* Reflejo superior */}
        <path d="M 89 159.6 H 536" stroke="rgba(255,255,255,0.95)" strokeWidth="2" strokeLinecap="round" />

        {/* Tapa superior con rejillas */}
        <g>
          <rect x="92" y="142" width="198" height="21" rx="8.5" fill={`url(#${p}-lidar)`} stroke={outline} strokeWidth="1.4" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={106 + i * 22} y="148.5" width="14" height="8" rx="3" fill="#2E353C" />
          ))}
          <rect x="252" y="150" width="20" height="5" rx="2.5" fill="#99A2AA" />
        </g>

        {/* Rejillas traseras */}
        <g fill="#2C3238">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="82" y={186 + i * 11.5} width="34" height="5" rx="2.5" opacity={0.9 - i * 0.09} />
          ))}
        </g>

        {/* Pilotos traseros */}
        <ellipse cx="64" cy="228" rx="12" ry="34" fill="#FF5A5F" opacity="0.16" />
        <rect x="66" y="204" width="8" height="48" rx="4" fill={`url(#${p}-red)`} />
        <rect x="68" y="208" width="2.4" height="26" rx="1.2" fill="rgba(255,255,255,0.5)" />
        <rect x="66" y="258" width="8" height="16" rx="4" fill="#F5A93B" />

        {/* Escalera lateral */}
        <g stroke="#4B545D" strokeWidth="2.6" strokeLinecap="round">
          <line x1="136" y1="198" x2="136" y2="332" />
          <line x1="148" y1="198" x2="148" y2="332" />
          {[216, 246, 276, 306].map((y) => (
            <line key={y} x1="136" y1={y} x2="148" y2={y} />
          ))}
        </g>

        {/* Rotulación */}
        {auto ? (
          <g>
            <VeliaDecal p={p} />
            <text
              x="420"
              y="286"
              fontFamily="Satoshi, sans-serif"
              fontWeight="900"
              fontSize="31"
              letterSpacing="7.5"
              fill="#14171A"
            >
              VELIA
            </text>
            <text
              x="421"
              y="304.5"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="8.3"
              letterSpacing="1.9"
              fill="#1E4FD8"
            >
              UNIDAD AUTÓNOMA
            </text>
          </g>
        ) : (
          <g>
            <circle cx="398" cy="273" r="19" fill="none" stroke="#9AA3AB" strokeWidth="3" />
            <path
              d="M 388 276 q 5 -6.5 10 0 t 10 0"
              fill="none"
              stroke="#9AA3AB"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <text
              x="426"
              y="279"
              fontFamily="Satoshi, sans-serif"
              fontWeight="700"
              fontSize="23"
              letterSpacing="1.4"
              fill="#262B31"
            >
              LIMPIEZA
            </text>
            <text
              x="427"
              y="296"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="8.3"
              letterSpacing="1.6"
              fill="#7C858E"
            >
              SERVICIO MUNICIPAL
            </text>
          </g>
        )}

        {/* Contorno */}
        <rect x="62" y="158" width="490" height="236" rx="26" fill="none" stroke={outline} strokeWidth="1.5" />
      </g>

      {/* ------------------------------------------------ Cabina */}
      <g>
        <path d={CAB_PATH} fill={body} />

        <g clipPath={`url(#${p}-cab)`}>
          <rect x="552" y="128" width="330" height="32" fill={`url(#${p}-sheen)`} />
          <rect x="552" y="300" width="330" height="94" fill="rgba(16,17,20,0.03)" />

          {/* Franja corporativa */}
          <rect x="552" y="338" width="330" height="6" fill={auto ? green : '#B4BBC2'} />

          {/* Junta de puerta */}
          <line x1="582" y1="128" x2="582" y2="394" stroke="rgba(16,17,20,0.10)" strokeWidth="2" />
          <line x1="583.6" y1="128" x2="583.6" y2="394" stroke="rgba(255,255,255,0.65)" strokeWidth="1.4" />
          <rect x="590" y="274" width="164" height="2.5" fill="rgba(16,17,20,0.05)" />
        </g>

        <path d={CAB_PATH} fill="none" stroke={outline} strokeWidth="1.5" />
        <path d="M 588 129.6 H 744" stroke="rgba(255,255,255,0.95)" strokeWidth="2" strokeLinecap="round" />

        {/* Ventanilla lateral */}
        <path d={WINDOW_PATH} fill={glass} />
        <g clipPath={`url(#${p}-window)`}>
          <path d="M 618 142 L 676 142 L 640 280 L 596 280 Z" fill="rgba(255,255,255,0.09)" />
          <path d="M 690 142 L 701 142 L 665 280 L 654 280 Z" fill="rgba(255,255,255,0.05)" />
          <path d="M 600 152 H 748" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
          <path d="M 600 264 H 748" stroke="rgba(0,0,0,0.25)" strokeWidth="6" />

          {/* Conductor (solo barredora convencional) */}
          {!auto && (
            <g>
              <path d="M 626 274 L 631 202 Q 633 189 646 189 L 662 189 L 662 274 Z" fill="#0D1217" opacity="0.9" />
              <path d="M 636 274 Q 640 232 672 228 Q 700 232 706 274 Z" fill="#10161C" />
              <path d="M 692 262 L 714 244" stroke="#0D1217" strokeWidth="9" strokeLinecap="round" />
              <circle cx="718" cy="243" r="17" fill="none" stroke="#0B1014" strokeWidth="5" />
              <circle cx="673" cy="206" r="17" fill="#0E1419" />
              <path d="M 655 201 Q 658 184 675 184 Q 691 185 693 199 L 704 204 L 655 205 Z" fill="#0B1014" />
            </g>
          )}
        </g>
        <path d={WINDOW_PATH} fill="none" stroke="#0B1116" strokeWidth="3" strokeLinejoin="round" />

        {/* Parabrisas (lámina inclinada) */}
        <path d={WINDSHIELD_PATH} fill={glass} />
        <path d="M 790 166 L 818 198 L 814 258 L 800 258 Z" fill="rgba(255,255,255,0.10)" />
        <path d={WINDSHIELD_PATH} fill="none" stroke="#0B1116" strokeWidth="3" strokeLinejoin="round" />

        {/* Manilla y peldaño */}
        <rect x="706" y="292" width="28" height="7" rx="3.5" fill="#1C2025" />
        <rect x="709" y="293.6" width="18" height="1.6" rx="0.8" fill="rgba(255,255,255,0.2)" />

        {/* Etiqueta de unidad */}
        <g>
          <rect x="598" y="298" width="48" height="19" rx="6" fill="#101316" />
          {auto && <circle cx="607" cy="307.5" r="2.4" fill="#6EA8FF" />}
          <text
            x={auto ? 613 : 607}
            y="311"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="9.5"
            fontWeight="500"
            letterSpacing="0.6"
            fill="#F1F4F6"
          >
            {auto ? 'V-01' : 'M-01'}
          </text>
        </g>

        {/* Retrovisor */}
        <path d={`M 762 214 L 794 211`} stroke="#1F2429" strokeWidth="5" strokeLinecap="round" />
        <rect x="788" y="186" width="20" height="48" rx="8" fill={`url(#${p}-dark)`} stroke="#080A0C" strokeWidth="1.4" />
        <rect x="793" y="193" width="10" height="26" rx="4" fill={glass} />
        <rect x="793" y="222" width="10" height="3" rx="1.5" fill={auto ? '#6EA8FF' : '#F5A93B'} />
      </g>

      {/* ------------------------------------------------ Morro y parachoques */}
      <g>
        <path
          d="M 848 286 L 878 286 Q 900 288 905 310 L 911 356 Q 913 386 887 391 L 846 394 Z"
          fill={body}
          stroke={outline}
          strokeWidth="1.5"
        />
        <path d="M 856 288 H 874" stroke="rgba(255,255,255,0.9)" strokeWidth="2" strokeLinecap="round" />

        {/* Rejilla */}
        {[0, 1, 2].map((i) => (
          <rect key={i} x="880" y={322 + i * 11} width="23" height="5.5" rx="2.75" fill="#23282E" />
        ))}

        {/* Faro */}
        <rect x="858" y="296" width="48" height="12" rx="6" fill="#F9FBFC" stroke="#BFC7CE" strokeWidth="1.2" />
        <rect x="864" y="300" width="36" height="4" rx="2" fill={auto ? '#6EA8FF' : '#DDE4EA'} />

        {/* LiDAR de esquina (autónomo) */}
        {auto && (
          <g>
            <rect x="882" y="279" width="20" height="10" rx="3.5" fill="#1C2126" />
            <circle cx="892" cy="268" r="14" fill="#14181C" stroke="#080A0C" strokeWidth="1.4" />
            <circle cx="892" cy="268" r="14" fill="none" stroke="#2B6BFF" strokeWidth="2" />
            <circle cx="892" cy="268" r="7" fill="#16254D" />
            <circle cx="889" cy="265" r="2.6" fill="#B2D2FF" />
          </g>
        )}

        {/* Parachoques */}
        <rect x="842" y="372" width="84" height="32" rx="13" fill={`url(#${p}-dark)`} stroke="#080A0C" strokeWidth="1.2" />
        <path d="M 852 376 H 912" stroke="rgba(255,255,255,0.14)" strokeWidth="2" strokeLinecap="round" />
        <rect x="854" y="392" width="56" height="5" rx="2.5" fill="rgba(255,255,255,0.18)" />
      </g>

      {/* ------------------------------------------------ Faldón oscuro */}
      <path
        d="M 62 348 H 876 V 368 Q 876 394 848 394 H 88 Q 62 394 62 370 Z"
        fill={`url(#${p}-dark)`}
      />
      <path d="M 66 349.3 H 872" stroke="rgba(255,255,255,0.13)" strokeWidth="1.6" />

      {/* ------------------------------------------------ Pasos de rueda y ruedas */}
      {WHEELS.map(({ cx, cy }) => (
        <g key={cx}>
          <circle cx={cx} cy={cy} r="80" fill="#0A0C0E" />
          <circle cx={cx} cy={cy} r="79" fill="none" stroke="rgba(12,14,17,0.35)" strokeWidth="2" />
          <circle cx={cx} cy={cy} r="75.5" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />
          <Wheel cx={cx} cy={cy} p={p} auto={auto} />
        </g>
      ))}

      {/* Peldaño de acceso */}
      <rect x="588" y="385" width="68" height="12" rx="6" fill="#1B1F24" stroke="#080A0C" strokeWidth="1.2" />
      <path d="M 594 387.5 H 650" stroke="rgba(255,255,255,0.14)" strokeWidth="2" strokeLinecap="round" />

      {/* ------------------------------------------------ Cepillo central */}
      <g>
        <ellipse cx="508" cy="470" rx="46" ry="5" fill="#000" opacity="0.36" />
        <path
          d="M 458 394 H 558 L 550 424 H 466 Z"
          fill={`url(#${p}-dark)`}
          stroke="#080A0C"
          strokeWidth="1.2"
        />
        <rect x="466" y="422" width="84" height="44" rx="19" fill="#1B1F24" />
        <g stroke="#5F6973" strokeWidth="2.1" strokeLinecap="round">
          {Array.from({ length: 15 }).map((_, i) => (
            <line key={i} x1={474 + i * 4.86} y1="428" x2={474 + i * 4.86} y2="461" />
          ))}
        </g>
        <rect x="466" y="422" width="84" height="44" rx="19" fill="none" stroke="#080A0C" strokeWidth="1.5" />
        {auto && (
          <>
            <rect x="461" y="428" width="7" height="32" rx="3.5" fill="#2B6BFF" />
            <rect x="548" y="428" width="7" height="32" rx="3.5" fill="#2B6BFF" />
          </>
        )}
        <g stroke="#737D87" strokeWidth="2" strokeLinecap="round" opacity="0.8">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={471 + i * 6.7} y1="463" x2={471 + i * 6.7} y2="469.5" />
          ))}
        </g>
      </g>

      {/* ------------------------------------------------ Cepillos frontales */}
      <g>
        {/* Viga de montaje */}
        <rect x="844" y="378" width="142" height="11" rx="5.5" fill={`url(#${p}-dark)`} stroke="#080A0C" strokeWidth="1.2" />
        <path d="M 850 380.6 H 980" stroke="rgba(255,255,255,0.13)" strokeWidth="2" strokeLinecap="round" />
        {[848, 932, 980].map((x) => (
          <circle key={x} cx={x} cy="383.5" r="2.2" fill="#0B0D10" />
        ))}

        {/* Cepillo lejano */}
        <g transform="translate(970 57) scale(0.87)">
          <Brush p={p} auto={auto} />
        </g>
        {/* Cepillo cercano */}
        <g transform="translate(912 0)">
          <Brush p={p} auto={auto} />
        </g>
      </g>

      {/* ------------------------------------------------ Equipamiento de techo */}
      {auto ? (
        <g>
          {/* Mástil GPS */}
          <rect x="604" y="121" width="16" height="9" rx="3.5" fill="#1C2126" />
          <line x1="612" y1="123" x2="612" y2="89" stroke="#2B3239" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="612" cy="86" r="4.6" fill="#E9EDF0" stroke={outline} strokeWidth="1.2" />
          <circle cx="612" cy="86" r="1.8" fill="#6EA8FF" />

          {/* Cámara trasera de techo */}
          <rect x="640" y="116" width="26" height="13" rx="5.5" fill="#1A1E23" stroke="#080A0C" strokeWidth="1.2" />
          <circle cx="643.5" cy="122.5" r="3.4" fill="#2B4658" stroke="#080A0C" strokeWidth="1.2" />
          <circle cx="643.5" cy="122.5" r="1.3" fill="#B2D2FF" />

          {/* Cámara frontal de techo */}
          <rect x="752" y="115" width="30" height="14" rx="6" fill="#1A1E23" stroke="#080A0C" strokeWidth="1.2" />
          <circle cx="776.5" cy="122" r="3.6" fill="#2B4658" stroke="#080A0C" strokeWidth="1.2" />
          <circle cx="776.5" cy="122" r="1.4" fill="#B2D2FF" />

          {/* Plataforma LiDAR */}
          <rect x="678" y="119" width="76" height="11" rx="5" fill="#1B2025" stroke="#080A0C" strokeWidth="1.2" />
          <rect x="702" y="109" width="28" height="13" rx="4" fill="#262C32" />

          {/* LiDAR principal */}
          <rect x="680" y="101" width="72" height="16" rx="8" fill={`url(#${p}-lidar)`} stroke={outline} strokeWidth="1.4" />
          <rect x="676" y="84" width="80" height="24" rx="7" fill="#111519" stroke="#07090B" strokeWidth="1.5" />
          <rect x="682" y="89" width="68" height="14" rx="4" fill={`url(#${p}-lidar-glass)`} />
          <rect x="687" y="92" width="30" height="3.2" rx="1.6" fill="rgba(255,255,255,0.38)" />
          <rect x="682" y="73" width="68" height="15" rx="7.5" fill={`url(#${p}-lidar)`} stroke={outline} strokeWidth="1.4" />
          <path d="M 690 76 H 740" stroke="rgba(255,255,255,0.95)" strokeWidth="2" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          {/* Baliza ámbar doble */}
          <rect x="666" y="120" width="80" height="10" rx="4.5" fill="#1B2025" stroke="#080A0C" strokeWidth="1.2" />
          {[674, 708].map((x) => (
            <g key={x}>
              <rect x={x} y="104" width="28" height="18" rx="7" fill={`url(#${p}-amber)`} stroke="#8A5510" strokeWidth="1.2" />
              <rect x={x + 5} y="107" width="12" height="4" rx="2" fill="rgba(255,255,255,0.55)" />
            </g>
          ))}
        </g>
      )}

      {/* ------------------------------------------------ Percepción (decorativa) */}
      {auto && perception && (
        <g pointerEvents="none">
          {/* Haz principal del LiDAR */}
          <polygon points="716,96 1040,236 1040,468 884,468 760,250" fill={`url(#${p}-beam)`} />
          {/* Haz del LiDAR de esquina */}
          <polygon points="892,268 1040,318 1040,430 946,430" fill={`url(#${p}-beam-corner)`} />
          {/* Línea de escaneo en el suelo */}
          <rect x="772" y="463.5" width="252" height="4" rx="2" fill={`url(#${p}-groundbeam)`} />
          {/* Anillos de pulso */}
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx="716"
              cy="96"
              r="24"
              fill="none"
              stroke="#8ABCFF"
              strokeWidth="1.6"
              className="animate-pulse-ring"
              style={{ transformOrigin: '716px 96px', animationDelay: `${i * 0.7}s` }}
            />
          ))}
        </g>
      )}

    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Selector 2D / 3D                                                  */
/* ------------------------------------------------------------------ */

export default function Sweeper({ model, ...props }) {
  const preferred = useVehicleModel()
  const active = model === '3d' || model === '2d' ? model : preferred

  if (active === '3d') return <Sweeper3D {...props} />

  return <Sweeper2D {...props} />
}
