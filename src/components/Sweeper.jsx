import { memo, useId } from 'react'
import { BLADE_PATH, HUB_HOLE_RADIUS, HUB_RADIUS, ROTATIONS } from './Logo.jsx'

/**
 * Ilustración vectorial de una barredora municipal compacta de aspiración
 * (alzado lateral, mirando a la derecha), inspirada en el plano técnico de
 * una barredora de cabina adelantada y gran tolva trasera:
 *
 *   tolva elevada con tapa y baliza · módulo de motor y tubo de escape ·
 *   cabina con puerta, ventanilla y cristal de esquina · gran cepillo frontal
 *   y cepillo central · tobera de aspiración delantera con rueda guía ·
 *   manguera corrugada central y rueda loca trasera.
 *
 * variant="conventional" → barredora de serie: franja gris, balizas ámbar,
 *                           conductor en la cabina y sin equipamiento autónomo.
 * variant="autonomous"   → la misma máquina con LiDAR 360°, cámara, GPS,
 *                           detalles VELIA, franja azul y cabina sin conductor.
 * perception             → añade haces y anillos de percepción (decorativos).
 * animated               → cepillos en movimiento (apertura cinemática).
 *
 * Lienzo: 1040 × 520, suelo en y ≈ 464.
 */

const WHEELS = [
  { cx: 218, cy: 400 },
  { cx: 724, cy: 400 },
]

const HOPPER_PATH =
  'M 92 162 H 440 Q 474 162 474 196 V 224 L 418 324 Q 410 338 410 352 V 356 Q 410 374 390 374 H 88 Q 64 374 64 350 V 190 Q 64 162 92 162 Z'

const HOPPER_LID_PATH =
  'M 104 162 V 134 Q 104 114 124 114 H 422 Q 442 114 442 134 V 162 Z'

const CAB_PATH =
  'M 556 374 L 556 154 Q 556 126 584 126 L 812 126 Q 834 126 848 142 L 902 220 Q 914 236 916 254 L 924 338 Q 926 374 894 374 Z'

const DOOR_WINDOW_PATH =
  'M 610 160 H 768 Q 782 160 782 174 V 266 Q 782 280 768 280 H 610 Q 596 280 596 266 V 174 Q 596 160 610 160 Z'

const QUARTER_GLASS_PATH =
  'M 814 168 Q 822 168 830 176 L 868 220 Q 878 232 880 248 L 884 270 Q 886 282 872 282 H 822 Q 806 282 806 268 V 182 Q 806 168 814 168 Z'

const WINDSHIELD_PATH =
  'M 848 152 L 890 220 Q 902 238 904 256 L 910 286 L 898 286 L 892 250 Q 888 232 878 216 L 838 156 Z'

const SKIRT_PATH = 'M 70 356 H 900 V 372 Q 900 390 880 390 H 90 Q 70 390 70 372 Z'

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
/*  Rueda (definida en <defs> y reutilizada con <use>)                 */
/* ------------------------------------------------------------------ */

function WheelDef({ p, auto }) {
  return (
    <g id={`${p}-wheel`}>
      {/* Neumático */}
      <circle r="63" fill={`url(#${p}-tire)`} />
      <circle r="63" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
      <circle r="58" fill="none" stroke="#3D4650" strokeWidth="4.4" strokeDasharray="2.4 5.6" opacity="0.72" />
      <circle r="51.5" fill="none" stroke="#0C0F12" strokeWidth="5" opacity="0.9" />
      <circle r="48.5" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
      <path
        d={arcPath(0, 0, 55.5, 200, 258)}
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d={arcPath(0, 0, 55.5, 20, 78)}
        fill="none"
        stroke="rgba(0,0,0,0.35)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Llanta mecanizada */}
      <circle r="41.5" fill={`url(#${p}-rim)`} />
      <circle r="41.5" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="1" />
      <circle r="39" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.1" />
      <circle r="36.5" fill={`url(#${p}-barrel)`} />

      {/* Disco y pinza */}
      <circle r="28.5" fill="#2A323A" stroke="#48535E" strokeWidth="1" />
      <circle r="22.5" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const a = (deg * Math.PI) / 180
        return <circle key={deg} cx={Math.cos(a) * 19} cy={Math.sin(a) * 19} r="1.6" fill="#15191E" />
      })}
      <path
        d={arcPath(0, 0, 27, 30, 104)}
        fill="none"
        stroke={auto ? '#2B6BFF' : '#6C7782'}
        strokeWidth="6.4"
        strokeLinecap="round"
      />
      <path
        d={arcPath(0, 0, 27, 42, 92)}
        fill="none"
        stroke={auto ? '#93C3FF' : '#ABB5BF'}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Radios en turbina */}
      <g fill={`url(#${p}-spoke)`}>
        {BLADE_ROTATIONS.map((deg) => (
          <path key={deg} d="M -4.2 -6 L 9.5 -34 L 18 -30.5 L 6.4 -3.4 Z" transform={`rotate(${deg})`} />
        ))}
      </g>
      <circle r="22.5" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="0.9" />

      {/* Buje */}
      <circle r="12" fill={`url(#${p}-rim)`} stroke="rgba(0,0,0,0.45)" strokeWidth="0.9" />
      <circle r="7.4" fill="#14181D" />
      <circle r="7.4" fill="none" stroke={auto ? '#4E8CFF' : '#5C6773'} strokeWidth="1.3" />
      <circle r="2.6" fill={auto ? '#A6CCFF' : '#939EA9'} />
      {BLADE_ROTATIONS.map((deg) => {
        const a = ((deg + 36) * Math.PI) / 180
        return <circle key={deg} cx={Math.cos(a) * 9.6} cy={Math.sin(a) * 9.6} r="1.25" fill="#22282F" />
      })}
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Cepillo lateral cónico (se dibuja en su posición final)            */
/* ------------------------------------------------------------------ */

const BRUSH_STRANDS = Array.from({ length: 15 }, (_, i) => {
  const t = i / 14
  return {
    x1: -15 + t * 30,
    x2: -35 + t * 70,
    y2: 40 + ((i * 5) % 4),
    light: i % 3 === 0,
    dark: i % 3 === 1,
  }
})

function SideBrush({ x, y, scale = 1, auto, p }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Falda de cerdas */}
      <g className="sw-brush-bristles">
        <path d="M -17 4 L 17 4 L 37 39 Q 0 49 -37 39 Z" fill={`url(#${p}-bristle)`} />
        <g strokeLinecap="round" fill="none">
          {BRUSH_STRANDS.map((s, i) => (
            <line
              key={i}
              x1={s.x1}
              y1="8"
              x2={s.x2}
              y2={s.y2}
              stroke={s.light ? '#D4DCE4' : s.dark ? '#59646F' : '#909BA6'}
              strokeWidth={s.light ? 2.1 : 1.7}
              opacity={s.light ? 0.85 : 0.8}
            />
          ))}
        </g>
        <g strokeLinecap="round" opacity="0.8">
          {Array.from({ length: 15 }, (_, i) => {
            const bx = -33 + i * 4.7
            const by = 39 + Math.cos(((i - 7) / 7) * 1.2) * 6
            return (
              <line
                key={i}
                x1={bx}
                y1={by}
                x2={bx + (i % 2 ? 0.5 : -0.4)}
                y2={by + 5.2}
                stroke="#B7C1CB"
                strokeWidth="1.5"
              />
            )
          })}
        </g>
      </g>

      {/* Collarín y motor */}
      <rect x="-27" y="-2" width="54" height="16" rx="6" fill="#232930" stroke="rgba(0,0,0,0.55)" strokeWidth="1" />
      <rect x="-22" y="2" width="44" height="3.2" rx="1.6" fill={auto ? '#2B6BFF' : '#AEB8C2'} />
      <rect x="-24" y="-19" width="48" height="24" rx="9" fill="#3A434D" stroke="rgba(0,0,0,0.5)" strokeWidth="1.1" />
      <path d="M -17 -15 H 17" stroke="rgba(255,255,255,0.34)" strokeWidth="1.8" strokeLinecap="round" />
        <g className="sw-brush-hub">
          <circle cx="0" cy="-7" r="4.6" fill="#12161B" stroke="rgba(255,255,255,0.14)" strokeWidth="0.9" />
          <circle cx="-2.4" cy="-8.6" r="0.9" fill="rgba(255,255,255,0.55)" />
          <circle cx="2.4" cy="-5.4" r="0.9" fill="rgba(255,255,255,0.28)" />
          <circle cx="0" cy="-7" r="1.6" fill={auto ? '#8FC4FF' : '#8B96A0'} />
        </g>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Marca VELIA (decal sobre la tolva)                                 */
/* ------------------------------------------------------------------ */

function VeliaDecal({ p }) {
  return (
    <g transform="translate(164 226) scale(0.2)" fill="#12161B" mask={`url(#${p}-markmask)`}>
      <circle cx="100" cy="100" r={HUB_RADIUS} />
      {BLADE_ROTATIONS.map((deg) => (
        <path key={deg} d={BLADE_PATH} transform={`rotate(${deg} 100 100)`} />
      ))}
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Componente principal                                               */
/* ------------------------------------------------------------------ */

const Sweeper = memo(function Sweeper({
  variant = 'autonomous',
  className = '',
  perception = false,
  animated = false,
  title,
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const p = `sw-${uid}`
  const auto = variant === 'autonomous'

  const glass = `url(#${p}-glass)`
  const body = `url(#${p}-body)`
  const accent = `url(#${p}-accent)`
  const outline = 'rgba(12,14,17,0.2)'

  return (
    <svg
      viewBox="0 0 1040 520"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${animated ? 'sweeper--live' : ''}`.trim()}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        {/* Pintura y volúmenes */}
        <linearGradient id={`${p}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="34%" stopColor="#FAFBFC" />
          <stop offset="68%" stopColor="#E8EDF2" />
          <stop offset="100%" stopColor="#C6D0DA" />
        </linearGradient>
        <linearGradient id={`${p}-body-cool`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A9B6C2" stopOpacity="0.3" />
          <stop offset="16%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="80%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#93A3B2" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id={`${p}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-lidar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#E9EEF3" />
          <stop offset="100%" stopColor="#C5CFD9" />
        </linearGradient>
        <linearGradient id={`${p}-metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5D6874" />
          <stop offset="28%" stopColor="#3A424B" />
          <stop offset="72%" stopColor="#1E242A" />
          <stop offset="100%" stopColor="#0E1115" />
        </linearGradient>
        <linearGradient id={`${p}-dark`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#454E58" />
          <stop offset="48%" stopColor="#232930" />
          <stop offset="100%" stopColor="#0B0D10" />
        </linearGradient>
        <linearGradient id={`${p}-rubber`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2B323A" />
          <stop offset="55%" stopColor="#14181D" />
          <stop offset="100%" stopColor="#07090B" />
        </linearGradient>
        <linearGradient id={`${p}-silver`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8E99A4" />
          <stop offset="45%" stopColor="#E3E8ED" />
          <stop offset="100%" stopColor="#9AA5AF" />
        </linearGradient>

        {/* Cristales */}
        <linearGradient id={`${p}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7FA6C4" />
          <stop offset="34%" stopColor="#2F5068" />
          <stop offset="72%" stopColor="#122330" />
          <stop offset="100%" stopColor="#08111A" />
        </linearGradient>
        <linearGradient id={`${p}-glass-light`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9DC2DE" />
          <stop offset="40%" stopColor="#3D6482" />
          <stop offset="100%" stopColor="#0E1D2A" />
        </linearGradient>

        {/* Azul VELIA */}
        <linearGradient id={`${p}-accent`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1B46C4" />
          <stop offset="48%" stopColor="#2B6BFF" />
          <stop offset="100%" stopColor="#7FB3FF" />
        </linearGradient>
        <linearGradient id={`${p}-lidar-glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#10205A" />
          <stop offset="30%" stopColor="#2B6BFF" />
          <stop offset="52%" stopColor="#9AC8FF" />
          <stop offset="74%" stopColor="#2B6BFF" />
          <stop offset="100%" stopColor="#12318A" />
        </linearGradient>

        {/* Señalización */}
        <linearGradient id={`${p}-red`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF9A9A" />
          <stop offset="45%" stopColor="#E5484D" />
          <stop offset="100%" stopColor="#9E1C25" />
        </linearGradient>
        <linearGradient id={`${p}-amber`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE4AE" />
          <stop offset="48%" stopColor="#F5A93B" />
          <stop offset="100%" stopColor="#B86A0E" />
        </linearGradient>
        <linearGradient id={`${p}-lamp`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#DCEEFF" />
          <stop offset="100%" stopColor="#8FC2FF" />
        </linearGradient>

        {/* Ruedas */}
        <radialGradient id={`${p}-tire`} cx="34%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#4A545E" />
          <stop offset="34%" stopColor="#2A323A" />
          <stop offset="72%" stopColor="#14181D" />
          <stop offset="100%" stopColor="#06080A" />
        </radialGradient>
        <linearGradient id={`${p}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBFCFD" />
          <stop offset="35%" stopColor="#C9D2DB" />
          <stop offset="70%" stopColor="#8693A0" />
          <stop offset="100%" stopColor="#B4BEC8" />
        </linearGradient>
        <radialGradient id={`${p}-barrel`} cx="50%" cy="46%" r="60%">
          <stop offset="0%" stopColor="#2E363E" />
          <stop offset="100%" stopColor="#101317" />
        </radialGradient>
        <linearGradient id={`${p}-spoke`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4F7F9" />
          <stop offset="45%" stopColor="#B9C4CE" />
          <stop offset="100%" stopColor="#6D7A87" />
        </linearGradient>

        {/* Cepillo */}
        <linearGradient id={`${p}-bristle`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={auto ? '#55616D' : '#4C545C'} />
          <stop offset="45%" stopColor={auto ? '#333C45' : '#2E343B'} />
          <stop offset="100%" stopColor={auto ? '#161B20' : '#15181C'} />
        </linearGradient>

        {/* Sombras y haces */}
        <radialGradient id={`${p}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.6" />
          <stop offset="58%" stopColor="#000000" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${p}-soft`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${p}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6EA8FF" stopOpacity="0.5" />
          <stop offset="45%" stopColor="#2B6BFF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2B6BFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${p}-glow-amber`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFC46B" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#F5A93B" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F5A93B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}-beam`} gradientUnits="userSpaceOnUse" x1="706" y1="82" x2="1040" y2="360">
          <stop offset="0%" stopColor="#8ABCFF" stopOpacity="0.36" />
          <stop offset="45%" stopColor="#6EA8FF" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#6EA8FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-beam-corner`} gradientUnits="userSpaceOnUse" x1="910" y1="268" x2="1040" y2="400">
          <stop offset="0%" stopColor="#8ABCFF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#6EA8FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${p}-groundbeam`} gradientUnits="userSpaceOnUse" x1="760" y1="0" x2="1032" y2="0">
          <stop offset="0%" stopColor="#8ABCFF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#2B6BFF" stopOpacity="0" />
        </linearGradient>

        {/* Recortes */}
        <clipPath id={`${p}-hopper`}>
          <path d={HOPPER_PATH} />
        </clipPath>
        <clipPath id={`${p}-lid`}>
          <path d={HOPPER_LID_PATH} />
        </clipPath>
        <clipPath id={`${p}-cab`}>
          <path d={CAB_PATH} />
        </clipPath>
        <clipPath id={`${p}-window`}>
          <path d={DOOR_WINDOW_PATH} />
        </clipPath>
        <clipPath id={`${p}-quarter`}>
          <path d={QUARTER_GLASS_PATH} />
        </clipPath>
        <clipPath id={`${p}-wshield`}>
          <path d={WINDSHIELD_PATH} />
        </clipPath>
        <mask id={`${p}-markmask`} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <rect width="200" height="200" fill="#fff" />
          <circle cx="100" cy="100" r={HUB_HOLE_RADIUS} fill="#000" />
        </mask>

        {/* Pieza reutilizable */}
        <WheelDef p={p} auto={auto} />
      </defs>

      {/* ================================================= Suelo */}
      <g aria-hidden="true">
        <ellipse cx="530" cy="472" rx="486" ry="17" fill={`url(#${p}-shadow)`} />
        <ellipse cx="520" cy="466" rx="392" ry="8" fill="#000" opacity="0.24" />
        {WHEELS.map(({ cx }) => (
          <ellipse key={cx} cx={cx} cy="465" rx="56" ry="7" fill={`url(#${p}-soft)`} />
        ))}
        <ellipse cx="476" cy="465" rx="58" ry="7" fill={`url(#${p}-soft)`} />
        <ellipse cx="962" cy="465" rx="64" ry="7" fill={`url(#${p}-soft)`} />
        {auto && <ellipse cx="530" cy="470" rx="430" ry="15" fill={`url(#${p}-glow)`} opacity="0.5" />}
      </g>

      {/* ================================================= Bajo el vehículo */}
      <rect x="78" y="362" width="820" height="28" rx="12" fill={`url(#${p}-dark)`} />
      <rect x="86" y="363.4" width="802" height="4" rx="2" fill="rgba(255,255,255,0.08)" />

      {/* Parachoques trasero */}
      <rect x="42" y="374" width="42" height="42" rx="12" fill={`url(#${p}-dark)`} stroke="#07090B" strokeWidth="1.2" />
      <rect x="46" y="377" width="34" height="3" rx="1.5" fill="rgba(255,255,255,0.14)" />
      <rect x="49" y="386" width="6" height="22" rx="3" fill={`url(#${p}-red)`} opacity="0.95" />

      {/* ================================================= Tolva trasera */}
      <g>
        <path d={HOPPER_PATH} fill={body} />

        <g clipPath={`url(#${p}-hopper)`}>
          {/* Volumen y reflejos */}
          <rect x="64" y="162" width="412" height="30" fill={`url(#${p}-sheen)`} opacity="0.75" />
          <rect x="64" y="162" width="412" height="212" fill={`url(#${p}-body-cool)`} />
          <rect x="64" y="300" width="412" height="74" fill="rgba(14,19,26,0.045)" />
          <path d="M 150 162 L 214 162 L 146 374 L 82 374 Z" fill="rgba(255,255,255,0.28)" opacity="0.7" />
          <path d="M 234 162 L 250 162 L 182 374 L 166 374 Z" fill="rgba(255,255,255,0.16)" opacity="0.6" />
          <rect x="64" y="318" width="412" height="3" fill="rgba(12,16,22,0.07)" />

          {/* Junta de panel */}
          <line x1="304" y1="162" x2="304" y2="374" stroke="rgba(16,20,26,0.12)" strokeWidth="2" />
          <line x1="305.8" y1="162" x2="305.8" y2="374" stroke="rgba(255,255,255,0.85)" strokeWidth="1.4" />

          {/* Franja corporativa */}
          <rect x="64" y="337" width="412" height="2" fill={auto ? '#8ABCFF' : '#C2CAD2'} opacity="0.8" />
          <rect x="64" y="340.5" width="412" height="8" fill={auto ? accent : '#AEB6BE'} />
          <rect x="64" y="340.5" width="412" height="2" fill="rgba(255,255,255,0.24)" />

          {/* Sombra inferior */}
          <rect x="64" y="360" width="412" height="14" fill="rgba(8,12,16,0.16)" />
        </g>

        {/* Reflejo superior y contorno */}
        <path d="M 92 163.6 H 438" stroke="rgba(255,255,255,0.95)" strokeWidth="2" strokeLinecap="round" />
        <path d={HOPPER_PATH} fill="none" stroke={outline} strokeWidth="1.5" />

        {/* Tapa elevada */}
        <g>
          <path d={HOPPER_LID_PATH} fill={body} />
          <g clipPath={`url(#${p}-lid)`}>
            <rect x="104" y="114" width="338" height="22" fill={`url(#${p}-sheen)`} opacity="0.8" />
            <rect x="104" y="114" width="338" height="48" fill={`url(#${p}-body-cool)`} />
            <rect x="104" y="132" width="338" height="2.4" fill="rgba(14,19,26,0.08)" />
            <rect x="104" y="134.4" width="338" height="1.2" fill="rgba(255,255,255,0.75)" />
            <rect x="104" y="153" width="338" height="9" fill="rgba(8,12,16,0.12)" />
          </g>
          <path d={HOPPER_LID_PATH} fill="none" stroke={outline} strokeWidth="1.5" />
          <path d="M 126 116 H 420" stroke="rgba(255,255,255,0.95)" strokeWidth="2" strokeLinecap="round" />
          <rect x="424" y="146" width="16" height="9" rx="4" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1" />
        </g>

        {/* Baliza trasera sobre la tapa */}
        <g>
          <ellipse cx="148" cy="100" rx="42" ry="34" fill={`url(#${p}-glow-amber)`} />
          <rect x="131" y="107" width="34" height="8" rx="3.4" fill={`url(#${p}-dark)`} stroke="#07090B" strokeWidth="1" />
          <path
            d="M 136 108 V 100 Q 136 89 147 89 Q 158 89 158 100 V 108 Z"
            fill={`url(#${p}-amber)`}
            stroke="#8A5510"
            strokeWidth="1.2"
          />
          <rect x="141" y="93" width="5.5" height="11" rx="2.75" fill="rgba(255,255,255,0.55)" />
        </g>

        {/* Rejillas traseras */}
        <g fill="#2B333B">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="82" y={188 + i * 11.5} width="38" height="5" rx="2.5" opacity={0.92 - i * 0.1} />
          ))}
        </g>

        {/* Pilotos traseros */}
        <ellipse cx="69" cy="242" rx="18" ry="46" fill={`url(#${p}-red)`} opacity="0.18" />
        <rect x="66" y="208" width="10" height="52" rx="5" fill={`url(#${p}-red)`} />
        <rect x="68.6" y="212" width="2.4" height="26" rx="1.2" fill="rgba(255,255,255,0.55)" />
        <rect x="66" y="264" width="10" height="15" rx="5" fill={`url(#${p}-amber)`} />
        <rect x="68.2" y="266.5" width="2" height="6" rx="1" fill="rgba(255,255,255,0.5)" />
        <rect x="66.5" y="283" width="9" height="9" rx="4.5" fill={`url(#${p}-lamp)`} opacity="0.9" />

        {/* Rueda loca trasera */}
        <g>
          <path d="M 88 390 L 96 436" stroke="#1F252C" strokeWidth="6" strokeLinecap="round" />
          <circle cx="96" cy="448" r="14" fill={`url(#${p}-tire)`} stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <circle cx="96" cy="448" r="6.5" fill={`url(#${p}-rim)`} />
          <circle cx="96" cy="448" r="2.4" fill="#14181D" />
        </g>

        {/* Rotulación */}
        {auto ? (
          <g>
            <VeliaDecal p={p} />
            <text
              x="214"
              y="262"
              fontFamily="Satoshi, sans-serif"
              fontWeight="900"
              fontSize="34"
              letterSpacing="8.2"
              fill="#12161B"
            >
              VELIA
            </text>
            <rect x="215" y="270" width="132" height="1.8" rx="0.9" fill="rgba(43,107,255,0.6)" />
            <text
              x="215"
              y="284"
              fontFamily="'IBM Plex Mono', monospace"
              fontWeight="500"
              fontSize="8.6"
              letterSpacing="2.1"
              fill="#1E4FD8"
            >
              UNIDAD AUTÓNOMA
            </text>
          </g>
        ) : (
          <g>
            <circle cx="184" cy="246" r="20" fill="none" stroke="#8D97A1" strokeWidth="2.8" />
            <path
              d="M 173 249 q 5 -6.5 10 0 t 10 0"
              fill="none"
              stroke="#8D97A1"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <text
              x="214"
              y="255"
              fontFamily="Satoshi, sans-serif"
              fontWeight="700"
              fontSize="25"
              letterSpacing="1.2"
              fill="#252B32"
            >
              LIMPIEZA
            </text>
            <rect x="215" y="262" width="98" height="1.4" rx="0.7" fill="rgba(36,42,48,0.2)" />
            <text
              x="215"
              y="276"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="8.4"
              letterSpacing="1.6"
              fill="#737D87"
            >
              SERVICIO MUNICIPAL
            </text>
          </g>
        )}
      </g>

      {/* ================================================= Módulo motor y escape */}
      <g>
        {/* Tubo de escape */}
        <path
          d="M 514 244 V 98 Q 514 80 530 76 L 542 73"
          fill="none"
          stroke="#0B0D10"
          strokeWidth="17"
          strokeLinecap="round"
        />
        <path
          d="M 514 244 V 98 Q 514 80 530 76 L 542 73"
          fill="none"
          stroke="#3A434D"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M 510.5 236 V 100 Q 510.5 84 524 79"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="504.5" y="142" width="19" height="56" rx="5" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1" />
        {[150, 160, 170, 180, 190].map((y) => (
          <circle key={y} cx="514" cy={y} r="1.7" fill="#0D1014" />
        ))}

        {/* Caja de admisión / filtro */}
        <rect x="482" y="236" width="68" height="122" rx="10" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1.2" />
        <path d="M 491 239.5 H 541" stroke="rgba(255,255,255,0.28)" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="493" y="252" width="46" height="40" rx="6" fill={glass} stroke="#0A0F14" strokeWidth="2" />
        <rect x="499" y="260" width="18" height="2.4" rx="1.2" fill={auto ? '#8ABCFF' : '#B7C1CB'} opacity="0.85" />
        <rect x="499" y="267" width="28" height="2.4" rx="1.2" fill="rgba(255,255,255,0.28)" />
        <rect x="499" y="274" width="22" height="2.4" rx="1.2" fill="rgba(255,255,255,0.18)" />
        <circle cx="529" cy="282" r="2.4" fill={auto ? '#6EA8FF' : '#F5A93B'} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="492" y={302 + i * 10} width="48" height="4.6" rx="2.3" fill="#14181D" />
            <rect x="495" y={303.2 + i * 10} width="42" height="1.1" rx="0.55" fill="rgba(255,255,255,0.14)" />
          </g>
        ))}
        <circle cx="491" cy="348" r="2" fill="#0D1014" />
        <circle cx="541" cy="348" r="2" fill="#0D1014" />

        {/* Conducto y manguera corrugada central */}
        <rect x="476" y="352" width="80" height="19" rx="8" fill={`url(#${p}-dark)`} stroke="#07090B" strokeWidth="1.2" />
        <path d="M 484 355.5 H 548" stroke="rgba(255,255,255,0.18)" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="468" y="370" width="34" height="76" rx="8" fill="#1B2026" />
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i}>
            <rect
              x="465"
              y={371 + i * 7.2}
              width="40"
              height="4.6"
              rx="2.3"
              fill={`url(#${p}-metal)`}
              stroke="#07090B"
              strokeWidth="0.7"
            />
            <path
              d={`M 469 ${372.6 + i * 7.2} H 501`}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </g>
        ))}
        <rect x="465" y="443" width="40" height="7" rx="3.4" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1" />

        {/* Tobera central y rueda guía */}
        <path
          d="M 448 442 H 516 L 532 458 Q 534 464 526 464 H 440 Q 432 464 434 458 Z"
          fill={`url(#${p}-rubber)`}
          stroke="#07090B"
          strokeWidth="1.2"
        />
        <path d="M 452 445 H 514" stroke="rgba(255,255,255,0.2)" strokeWidth="1.6" strokeLinecap="round" />
        {auto && <rect x="450" y="449" width="62" height="2.6" rx="1.3" fill={accent} />}
        <rect x="436" y="459" width="94" height="5" rx="2.5" fill="#0B0D10" />
        <path d="M 520 446 L 536 446 L 546 452" stroke="#2F3740" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="546" cy="452" r="10" fill={`url(#${p}-tire)`} stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <circle cx="546" cy="452" r="4.2" fill={`url(#${p}-rim)`} />
      </g>

      {/* ================================================= Cabina */}
      <g>
        <path d={CAB_PATH} fill={body} />

        <g clipPath={`url(#${p}-cab)`}>
          <rect x="556" y="126" width="370" height="34" fill={`url(#${p}-sheen)`} opacity="0.65" />
          <rect x="556" y="126" width="370" height="248" fill={`url(#${p}-body-cool)`} />
          <rect x="556" y="300" width="370" height="74" fill="rgba(14,19,26,0.045)" />
          <path d="M 786 126 L 806 126 L 752 374 L 732 374 Z" fill="rgba(255,255,255,0.2)" opacity="0.65" />
          <path d="M 596 126 L 622 126 L 596 374 L 570 374 Z" fill="rgba(255,255,255,0.18)" opacity="0.55" />

          {/* Franja corporativa */}
          <rect x="556" y="337" width="370" height="2" fill={auto ? '#8ABCFF' : '#C2CAD2'} opacity="0.8" />
          <rect x="556" y="340.5" width="370" height="8" fill={auto ? accent : '#AEB6BE'} />
          <rect x="556" y="340.5" width="370" height="2" fill="rgba(255,255,255,0.24)" />

          {/* Puerta */}
          <path
            d="M 594 148 H 786 Q 800 148 800 162 V 360 Q 800 374 786 374 H 608 Q 594 374 594 360 Z"
            fill="rgba(255,255,255,0.2)"
            stroke="rgba(16,20,26,0.16)"
            strokeWidth="1.6"
          />
          <path
            d="M 595.8 149.8 H 785 Q 798 149.8 798 162 V 360 Q 798 372 786 372 H 608 Q 596 372 596 360 Z"
            fill="none"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="1"
          />
          <rect x="596" y="290" width="204" height="2" fill="rgba(16,20,26,0.07)" />
          <rect x="596" y="292" width="204" height="1.2" fill="rgba(255,255,255,0.7)" />
          <rect x="556" y="360" width="370" height="14" fill="rgba(8,12,16,0.16)" />
        </g>

        <path d={CAB_PATH} fill="none" stroke={outline} strokeWidth="1.5" />
        <path d="M 588 127.7 H 810" stroke="rgba(255,255,255,0.95)" strokeWidth="2" strokeLinecap="round" />

        {/* Ventanilla de puerta */}
        <path d={DOOR_WINDOW_PATH} fill={glass} />
        <g clipPath={`url(#${p}-window)`}>
          <rect x="596" y="160" width="186" height="11" fill="rgba(255,255,255,0.22)" />
          <path d="M 628 154 L 676 154 L 630 286 L 582 286 Z" fill="rgba(255,255,255,0.12)" />
          <path d="M 690 154 L 704 154 L 660 286 L 646 286 Z" fill="rgba(255,255,255,0.07)" />
          <path d="M 604 166 H 772" stroke="rgba(255,255,255,0.24)" strokeWidth="2" />
          <path d="M 598 268 H 780" stroke="rgba(0,0,0,0.3)" strokeWidth="8" />
          <path d="M 598 276 H 780" stroke="rgba(110,168,255,0.25)" strokeWidth="2" />

          {/* Interior */}
          {auto ? (
            <g>
              <rect x="636" y="216" width="24" height="18" rx="8" fill="#0C1219" opacity="0.9" />
              <path
                d="M 618 280 Q 620 246 644 242 L 672 242 Q 684 242 686 256 L 688 280 Z"
                fill="#0B1118"
                opacity="0.82"
              />
              <path d="M 698 280 V 266 Q 698 258 706 258 H 752 Q 760 258 760 266 V 280 Z" fill="#0C1219" opacity="0.92" />
              <rect x="710" y="262" width="36" height="10" rx="3" fill="#10203F" />
              <path d="M 715 267 H 732" stroke="#6EA8FF" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="740" cy="267" r="1.8" fill="#B7D7FF" />
              <circle cx="772" cy="250" r="6" fill="none" stroke="#8ABCFF" strokeWidth="1.4" opacity="0.55" />
              <circle cx="772" cy="250" r="1.6" fill="#B7D7FF" opacity="0.8" />
            </g>
          ) : (
            <g>
              <path d="M 610 280 L 616 210 Q 618 196 632 196 L 644 196 L 644 280 Z" fill="#0C1218" opacity="0.9" />
              <path d="M 630 280 Q 634 240 668 236 Q 700 240 708 280 Z" fill="#101720" />
              <path d="M 690 266 L 724 248" stroke="#0C1218" strokeWidth="9" strokeLinecap="round" />
              <circle cx="734" cy="246" r="15" fill="none" stroke="#0A0F14" strokeWidth="5" />
              <path d="M 736 280 V 266 Q 744 259 780 261 V 280 Z" fill="#0A0F14" />
              <circle cx="668" cy="208" r="15" fill="#0D131A" />
              <path d="M 652 204 Q 655 188 670 188 Q 686 188 688 202 L 702 207 L 652 207 Z" fill="#0A0F14" />
              <path d="M 658 192 Q 670 186 682 192" stroke="rgba(140,190,230,0.28)" strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>
          )}
        </g>
        <path d={DOOR_WINDOW_PATH} fill="none" stroke="#0B1116" strokeWidth="3.2" strokeLinejoin="round" />
        <path
          d="M 608 162.4 H 768 Q 779.6 162.4 780.4 173"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Cristal de esquina */}
        <path d={QUARTER_GLASS_PATH} fill={`url(#${p}-glass-light)`} />
        <g clipPath={`url(#${p}-quarter)`}>
          <rect x="806" y="168" width="82" height="11" fill="rgba(255,255,255,0.2)" />
          <path d="M 826 166 L 844 166 L 822 288 L 802 288 Z" fill="rgba(255,255,255,0.13)" />
          <path d="M 854 196 L 862 206 L 850 288 L 842 288 Z" fill="rgba(255,255,255,0.07)" />
          <path d="M 806 274 H 886" stroke="rgba(0,0,0,0.3)" strokeWidth="7" />
          <path d="M 862 282 Q 868 262 882 262 L 886 282 Z" fill="#0B1118" opacity="0.8" />
        </g>
        <path d={QUARTER_GLASS_PATH} fill="none" stroke="#0B1116" strokeWidth="3.2" strokeLinejoin="round" />
        <path
          d="M 815 170.6 Q 822 170.6 828 177 L 866 220"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Parabrisas (canto frontal) */}
        <path d={WINDSHIELD_PATH} fill={`url(#${p}-glass-light)`} opacity="0.94" />
        <g clipPath={`url(#${p}-wshield)`}>
          <path d="M 862 152 L 878 152 L 858 286 L 842 286 Z" fill="rgba(255,255,255,0.14)" />
          <path d="M 900 262 H 914" stroke="rgba(0,0,0,0.3)" strokeWidth="8" />
        </g>
        <path d={WINDSHIELD_PATH} fill="none" stroke="#0B1116" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M 848 153 L 889 220" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" strokeLinecap="round" />

        {/* Manilla y etiqueta de unidad */}
        <rect x="738" y="294" width="34" height="7.4" rx="3.7" fill="#171C22" />
        <rect x="741" y="295.6" width="24" height="1.6" rx="0.8" fill="rgba(255,255,255,0.3)" />
        <g>
          <rect x="606" y="304" width="58" height="24" rx="8" fill="#0F1317" stroke="rgba(255,255,255,0.1)" strokeWidth="0.9" />
          {auto && <circle cx="617" cy="316" r="2.6" fill="#6EA8FF" />}
          <text
            x={auto ? 624 : 619}
            y="319.8"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="9.6"
            fontWeight="500"
            letterSpacing="0.7"
            fill="#F1F4F6"
          >
            {auto ? 'V-01' : 'M-01'}
          </text>
        </g>

        {/* Retrovisor */}
        <path d="M 832 214 L 872 206" stroke="#1F252C" strokeWidth="5" strokeLinecap="round" />
        <path d="M 833 212.6 L 872 204.8" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeLinecap="round" />
        <rect x="866" y="176" width="24" height="58" rx="10" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1.3" />
        <rect x="870.5" y="181" width="15" height="42" rx="5" fill={glass} stroke="rgba(0,0,0,0.4)" strokeWidth="0.8" />
        <path d="M 872 186 L 880 184 L 880 214 L 872 216 Z" fill="rgba(255,255,255,0.14)" />
        <rect x="871" y="230" width="14" height="3.2" rx="1.6" fill={auto ? '#6EA8FF' : '#F5A93B'} />
      </g>

      {/* ================================================= Equipamiento de techo */}
      {auto ? (
        <g>
          {/* Mástil GPS */}
          <rect x="596" y="116" width="22" height="10" rx="4" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1" />
          <line x1="607" y1="119" x2="607" y2="86" stroke="#2F3740" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="607" y1="116" x2="607" y2="88" stroke="rgba(255,255,255,0.25)" strokeWidth="0.9" />
          <circle cx="607" cy="83" r="5.2" fill={`url(#${p}-lidar)`} stroke={outline} strokeWidth="1.2" />
          <circle cx="607" cy="83" r="1.9" fill="#2B6BFF" />

          {/* Cámara frontal de techo */}
          <rect x="792" y="108" width="38" height="16" rx="7" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1.2" />
          <circle cx="820" cy="116" r="4.5" fill="#1C2B3A" stroke="#07090B" strokeWidth="1.1" />
          <circle cx="820" cy="116" r="1.8" fill="#9CC8FF" />
          <circle cx="800" cy="114" r="1.2" fill="rgba(255,255,255,0.4)" />

          {/* Plataforma y LiDAR 360° */}
          <rect x="646" y="112" width="100" height="15" rx="7" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1.2" />
          <rect x="666" y="100" width="60" height="14" rx="5" fill="#232A31" stroke="#07090B" strokeWidth="1.1" />
          <path d="M 652 115.5 H 738" stroke="rgba(255,255,255,0.18)" strokeWidth="1.4" strokeLinecap="round" />
          <ellipse cx="696" cy="82" rx="92" ry="68" fill={`url(#${p}-glow)`} opacity="0.55" />
          <rect x="648" y="70" width="96" height="32" rx="10" fill="#111519" stroke="#07090B" strokeWidth="1.4" />
          <rect x="654" y="75" width="84" height="22" rx="7" fill={`url(#${p}-lidar-glass)`} />
          <rect x="662" y="78" width="30" height="3.4" rx="1.7" fill="rgba(255,255,255,0.5)" />
          <rect x="642" y="58" width="108" height="16" rx="8" fill={`url(#${p}-lidar)`} stroke={outline} strokeWidth="1.3" />
          <path d="M 654 61.5 H 724" stroke="rgba(255,255,255,0.95)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="742" cy="66" r="1.6" fill="#2B6BFF" />
        </g>
      ) : (
        <g>
          <rect x="636" y="112" width="100" height="11" rx="5" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1.2" />
          <path d="M 644 115 H 728" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" strokeLinecap="round" />
          {[650, 702].map((x) => (
            <g key={x}>
              <ellipse cx={x + 15} cy="104" rx="30" ry="26" fill={`url(#${p}-glow-amber)`} />
              <rect x={x - 2} y="108" width="34" height="7" rx="3" fill={`url(#${p}-dark)`} stroke="#07090B" strokeWidth="1" />
              <rect x={x} y="93" width="30" height="17" rx="7" fill={`url(#${p}-amber)`} stroke="#8A5510" strokeWidth="1.2" />
              <rect x={x + 5} y="96" width="11" height="3.6" rx="1.8" fill="rgba(255,255,255,0.55)" />
            </g>
          ))}
        </g>
      )}

      {/* ================================================= Morro, faro y parachoques */}
      <g>
        <path
          d="M 900 224 Q 914 242 918 260 L 924 334"
          fill="none"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Rejilla frontal */}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="888" y={320 + i * 11} width="26" height="6" rx="3" fill="#20262C" />
            <rect x="890" y={321 + i * 11} width="22" height="1.2" rx="0.6" fill="rgba(255,255,255,0.14)" />
          </g>
        ))}

        {/* Faro LED */}
        <ellipse
          cx="896"
          cy="300"
          rx="40"
          ry="20"
          fill={auto ? `url(#${p}-glow)` : '#FFFFFF'}
          opacity={auto ? '0.6' : '0.16'}
        />
        <rect x="868" y="293" width="48" height="14.5" rx="7.2" fill={`url(#${p}-lamp)`} stroke="#AEBAC6" strokeWidth="1.2" />
        <rect
          x="874"
          y="299.4"
          width="36"
          height="3.4"
          rx="1.7"
          fill={auto ? '#2B6BFF' : '#DCE6EF'}
          opacity={auto ? '0.95' : '1'}
        />
        <circle cx="912" cy="300.2" r="2" fill="rgba(255,255,255,0.9)" />

        {/* LiDAR de esquina (autónomo) */}
        {auto && (
          <g>
            <rect x="898" y="278" width="22" height="11" rx="4" fill="#1B2026" stroke="#07090B" strokeWidth="1" />
            <ellipse cx="910" cy="266" rx="34" ry="30" fill={`url(#${p}-glow)`} opacity="0.75" />
            <circle cx="910" cy="266" r="15" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1.4" />
            <circle cx="910" cy="266" r="14" fill="none" stroke="#2B6BFF" strokeWidth="2" opacity="0.95" />
            <circle cx="910" cy="266" r="8" fill={`url(#${p}-lidar-glass)`} stroke="#0B1B3F" strokeWidth="1.2" />
            <circle cx="907.4" cy="263.2" r="2.4" fill="rgba(255,255,255,0.85)" />
          </g>
        )}

        {/* Parachoques delantero */}
        <rect x="872" y="370" width="80" height="34" rx="14" fill={`url(#${p}-dark)`} stroke="#07090B" strokeWidth="1.2" />
        <path d="M 882 374 H 942" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" />
        <rect x="886" y="387" width="54" height="6" rx="3" fill="rgba(255,255,255,0.14)" />
        {auto && <rect x="886" y="384" width="54" height="2.4" rx="1.2" fill={accent} opacity="0.9" />}
        <circle cx="880" cy="380" r="2" fill="#0B0E12" />
        <circle cx="944" cy="380" r="2" fill="#0B0E12" />
      </g>

      {/* ================================================= Faldón oscuro */}
      <path d={SKIRT_PATH} fill={`url(#${p}-dark)`} />
      <path d="M 74 358.3 H 896" stroke="rgba(255,255,255,0.14)" strokeWidth="1.6" />
      <path d="M 98 388 H 880" stroke="rgba(0,0,0,0.3)" strokeWidth="1.4" />

      {/* ================================================= Estribo de acceso */}
      <rect x="598" y="380" width="64" height="13" rx="6.5" fill="#151A20" stroke="#07090B" strokeWidth="1.2" />
      <path d="M 605 383 H 655" stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeLinecap="round" />

      {/* ================================================= Pasos de rueda y ruedas */}
      {WHEELS.map(({ cx, cy }) => (
        <g key={cx}>
          <circle cx={cx} cy={cy} r="78" fill="#080A0D" />
          <circle cx={cx} cy={cy} r="78" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="2" />
          <path
            d={arcPath(cx, cy, 74.5, 196, 344)}
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <use href={`#${p}-wheel`} transform={`translate(${cx} ${cy})`} />
        </g>
      ))}

      {/* ================================================= Cepillo central */}
      <g>
        <path d="M 416 386 L 397 408" stroke="#2F3740" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 414.6 386.6 L 396.4 407.4" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="416" cy="386" r="4.4" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1" />
        <SideBrush x={388} y={415} scale={1} auto={auto} p={p} />
      </g>

      {/* ================================================= Cepillo frontal, viga y tobera */}
      <g>
        {/* Viga de montaje */}
        <rect x="842" y="384" width="150" height="14" rx="7" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1.2" />
        <path d="M 850 387.5 H 984" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round" />
        {[852, 922, 984].map((x) => (
          <circle key={x} cx={x} cy="391" r="2.4" fill="#0A0C0F" />
        ))}

        {/* Brazo y cepillo frontal */}
        <path d="M 884 398 L 866 408" stroke="#2F3740" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 882.6 398.6 L 865.4 407.6" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="884" cy="398" r="4.4" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1" />
        <SideBrush x={862} y={412} scale={1.08} auto={auto} p={p} />

        {/* Tobera de aspiración delantera */}
        <rect x="948" y="398" width="12" height="36" rx="4" fill={`url(#${p}-metal)`} stroke="#07090B" strokeWidth="1" />
        <path
          d="M 920 430 H 1004 Q 1012 430 1014 440 L 1018 456 Q 1019 464 1008 464 H 914 Q 904 464 906 454 L 912 438 Q 914 430 920 430 Z"
          fill={`url(#${p}-rubber)`}
          stroke="#07090B"
          strokeWidth="1.2"
        />
        <path d="M 922 433.5 H 1000" stroke="rgba(255,255,255,0.24)" strokeWidth="1.8" strokeLinecap="round" />
        {auto && <rect x="922" y="438" width="78" height="2.6" rx="1.3" fill={accent} />}
        <rect x="905" y="458" width="114" height="6.5" rx="3.2" fill="#0B0D10" />
        <path d="M 1008 440 L 1022 446" stroke="#2F3740" strokeWidth="5" strokeLinecap="round" />
        <circle cx="1022" cy="452" r="10.5" fill={`url(#${p}-tire)`} stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <circle cx="1022" cy="452" r="4.4" fill={`url(#${p}-rim)`} />
      </g>

      {/* ================================================= Percepción (decorativa) */}
      {auto && perception && (
        <g pointerEvents="none">
          {/* Haces */}
          <polygon points="710,82 1040,196 1040,466 900,466 766,244" fill={`url(#${p}-beam)`} />
          <polygon points="910,268 1040,318 1040,438 960,438" fill={`url(#${p}-beam-corner)`} />
          {/* Barrido en el suelo */}
          <rect x="768" y="461" width="264" height="4.5" rx="2.2" fill={`url(#${p}-groundbeam)`} />
          <ellipse cx="696" cy="82" rx="122" ry="86" fill={`url(#${p}-glow)`} opacity="0.35" />
          {/* Ondas de pulso */}
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx="696"
              cy="82"
              r="26"
              fill="none"
              stroke="#A6CCFF"
              strokeWidth="1.6"
              className="animate-pulse-ring"
              style={{ transformOrigin: '696px 82px', animationDelay: `${i * 0.7}s` }}
            />
          ))}
          {/* Arcos de escaneo */}
          <path d="M 770 38 Q 822 52 838 98" fill="none" stroke="rgba(166,204,255,0.4)" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 790 12 Q 868 34 890 100" fill="none" stroke="rgba(166,204,255,0.22)" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  )
})

export default Sweeper
