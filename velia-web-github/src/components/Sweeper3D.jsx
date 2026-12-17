import { useId } from 'react'
import { BLADE_PATH, HUB_HOLE_RADIUS, HUB_RADIUS, ROTATIONS } from './Logo.jsx'

/**
 * Concepto 3D de la barredora VELIA: ilustración isométrica construida por
 * proyección real de coordenadas 3D (x = largo, y = altura, z = ancho) a SVG.
 *
 * No es una fotografía ni un render real: es un modelo vectorial ligero que
 * sirve como alternativa conceptual al alzado 2D. Mismo lienzo 1040 × 520.
 */

/* ------------------------------------------------------------------ */
/*  Proyección isométrica                                             */
/* ------------------------------------------------------------------ */

const K = 0.8660254
const S = 76
const OX = 520
const OY = 340

const pt = (x, y, z) => [OX + (x - z) * K * S, OY + (x + z) * 0.5 * S - y * S]
const r1 = (n) => Math.round(n * 10) / 10
const toPoints = (arr) => arr.map(([X, Y]) => `${r1(X)},${r1(Y)}`).join(' ')
const poly3 = (arr) => toPoints(arr.map(([x, y, z]) => pt(x, y, z)))
const poly2 = (arr, z) => poly3(arr.map(([x, y]) => [x, y, z]))

/* Círculo en un plano z = cte (ruedas, tapas, arcos) */
function circleXY(cx, cy, z, r, n = 32) {
  return Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2
    return pt(cx + r * Math.cos(t), cy + r * Math.sin(t), z)
  })
}

/* Círculo en un plano horizontal y = cte (anillos, cepillos, balizas) */
function circleXZ(cx, y, cz, r, n = 36) {
  return Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2
    return pt(cx + r * Math.cos(t), y, cz + r * Math.sin(t))
  })
}

/* Arco en un plano z = cte */
function arcXY(cx, cy, z, r, a0, a1, n = 12) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180
    return pt(cx + r * Math.cos(a), cy + r * Math.sin(a), z)
  })
}

/* Envolvente convexa (silueta de cilindros: neumáticos, cepillos) */
function convexHull(points) {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lower = []
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop()
    lower.push(p)
  }
  const upper = []
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i]
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop()
    upper.push(p)
  }
  upper.pop()
  lower.pop()
  return lower.concat(upper)
}

/* Perfiles laterales (x, y) en sentido antihorario */
const HOPPER = [
  [-2.86, 0.84],
  [-0.05, 0.84],
  [-0.05, 2.38],
  [-0.18, 2.5],
  [-2.66, 2.5],
  [-2.86, 2.24],
]
const CAB = [
  [-0.05, 0.84],
  [1.42, 0.84],
  [1.46, 1.4],
  [0.84, 2.88],
  [-0.05, 2.88],
]
const NOSE = [
  [1.46, 0.84],
  [2.68, 0.84],
  [2.8, 1.0],
  [2.8, 1.32],
  [2.56, 1.5],
  [1.46, 1.44],
]
const SKIRT = [
  [-2.72, 0.44],
  [2.62, 0.44],
  [2.62, 0.86],
  [-2.72, 0.86],
]
const BUMPER = [
  [2.72, 0.46],
  [2.94, 0.46],
  [2.94, 0.82],
  [2.72, 0.88],
]
const LIDAR_BASE = [
  [0.14, 2.88],
  [0.76, 2.88],
  [0.76, 3.0],
  [0.14, 3.0],
]
const LIDAR_BODY = [
  [0.2, 3.0],
  [0.7, 3.0],
  [0.7, 3.13],
  [0.2, 3.13],
]
const CAM_BOX = [
  [-2.34, 2.5],
  [-2.08, 2.5],
  [-2.08, 2.62],
  [-2.34, 2.62],
]
const BEACON_BASE = [
  [0.12, 2.88],
  [0.72, 2.88],
  [0.72, 2.94],
  [0.12, 2.94],
]
const CORNER_LIDAR = [
  [2.34, 1.47],
  [2.58, 1.47],
  [2.58, 1.61],
  [2.34, 1.61],
]
const MIRROR = [
  [1.02, 1.98],
  [1.14, 1.98],
  [1.14, 2.26],
  [1.02, 2.26],
]

/* Caras visibles de un prisma extruido en z (solo las que miran a cámara) */
function prismFaces(profile, z0, z1) {
  const faces = []
  for (let i = 0; i < profile.length; i++) {
    const [x1, y1] = profile[i]
    const [x2, y2] = profile[(i + 1) % profile.length]
    const nx = y2 - y1
    const ny = -(x2 - x1)
    if (nx + ny > 1e-6) {
      faces.push({
        edge: i,
        pts: poly3([
          [x1, y1, z0],
          [x2, y2, z0],
          [x2, y2, z1],
          [x1, y1, z1],
        ]),
      })
    }
  }
  return faces
}

/* Prisma con tapa lateral + caras superior/frontal/cristal según `mats` */
function Prism({ profile, z0, z1, mats = {}, fills, capStroke = 'rgba(12,14,17,0.18)', capFill }) {
  const quads = prismFaces(profile, z0, z1)
  return (
    <g>
      {quads.map((q) => (
        <polygon key={q.edge} points={q.pts} fill={fills[mats[q.edge] || 'front']} />
      ))}
      <polygon points={poly2(profile, z1)} fill={capFill || fills.side} />
      {capStroke && (
        <polygon
          points={poly2(profile, z1)}
          fill="none"
          stroke={capStroke}
          strokeWidth="1"
          strokeLinejoin="round"
        />
      )}
    </g>
  )
}

/* Cilindro vertical pequeño (balizas, remates) */
function Puck({ cx, y0, y1, cz, r, cap, side, stroke }) {
  const top = circleXZ(cx, y1, cz, r, 20)
  const bot = circleXZ(cx, y0, cz, r, 20)
  return (
    <g>
      <polygon points={toPoints(convexHull([...top, ...bot]))} fill={side} />
      <polygon points={toPoints(top)} fill={cap} stroke={stroke || 'none'} strokeWidth="0.8" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Rueda 3D (cilindro proyectado)                                    */
/* ------------------------------------------------------------------ */

function Wheel3D({ x, side, p, auto }) {
  const R = 0.6
  const cy = 0.6
  const zOuter = side * 1.05
  const zInner = side * 0.75
  const capZ = side > 0 ? zOuter : zInner
  const hull = convexHull([...circleXY(x, cy, zInner, R, 28), ...circleXY(x, cy, zOuter, R, 28)])
  const cap = circleXY(x, cy, capZ, R, 32)

  return (
    <g>
      {/* Banda de rodadura */}
      <polygon points={toPoints(hull)} fill={`url(#${p}-tire-side)`} />
      {/* Cara exterior del neumático */}
      <polygon points={toPoints(cap)} fill={`url(#${p}-tire)`} />
      <polygon
        points={toPoints(circleXY(x, cy, capZ, R - 0.02, 32))}
        fill="none"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.4"
      />
      <polygon
        points={toPoints(circleXY(x, cy, capZ, R - 0.09, 32))}
        fill="none"
        stroke="rgba(255,255,255,0.07)"
        strokeWidth="1"
      />

      {side > 0 ? (
        <>
          {/* Llanta */}
          <polygon points={toPoints(circleXY(x, cy, capZ + 0.004, 0.41, 32))} fill={`url(#${p}-rim)`} />
          <polygon
            points={toPoints(circleXY(x, cy, capZ + 0.005, 0.41, 32))}
            fill="none"
            stroke="rgba(0,0,0,0.35)"
            strokeWidth="1"
          />
          <polygon points={toPoints(circleXY(x, cy, capZ + 0.006, 0.345, 32))} fill="#15191D" />
          {/* Disco y pinza */}
          <polygon
            points={toPoints(circleXY(x, cy, capZ + 0.008, 0.295, 32))}
            fill="none"
            stroke="#2D343B"
            strokeWidth="4.5"
          />
          <polyline
            points={toPoints(arcXY(x, cy, capZ + 0.01, 0.29, 24, 84))}
            fill="none"
            stroke={auto ? '#2B6BFF' : '#5B656F'}
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Radios en turbina */}
          {ROTATIONS.map((deg) => {
            const rad = (deg * Math.PI) / 180
            const cos = Math.cos(rad)
            const sin = Math.sin(rad)
            const blade = [
              [0.06, -0.11],
              [0.35, -0.155],
              [0.4, -0.03],
              [0.09, 0.02],
            ]
            const pts = blade.map(([bx, by]) => {
              const rx = bx * cos - by * sin
              const ry = bx * sin + by * cos
              return pt(x + rx, cy + ry, capZ + 0.012)
            })
            return <polygon key={deg} points={toPoints(pts)} fill={`url(#${p}-spoke)`} />
          })}
          {/* Buje */}
          <polygon
            points={toPoints(circleXY(x, cy, capZ + 0.014, 0.115, 24))}
            fill={`url(#${p}-rim)`}
            stroke="rgba(0,0,0,0.4)"
            strokeWidth="0.9"
          />
          <polygon points={toPoints(circleXY(x, cy, capZ + 0.015, 0.048, 16))} fill="#1A1E22" />
          <polygon
            points={toPoints(circleXY(x, cy, capZ + 0.016, 0.085, 20))}
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="0.8"
          />
        </>
      ) : (
        <>
          {/* Rueda lejana: solo silueta de llanta */}
          <polygon points={toPoints(circleXY(x, cy, capZ + 0.004, 0.36, 24))} fill="#4C5661" />
          <polygon points={toPoints(circleXY(x, cy, capZ + 0.006, 0.3, 24))} fill="#1A1F24" />
        </>
      )}
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Cepillo frontal 3D                                                */
/* ------------------------------------------------------------------ */

function Brush3D({ bx, bz, p, auto }) {
  const r = 0.34
  const y0 = 0.1
  const y1 = 0.58
  const flare = 1.14
  const top = circleXZ(bx, y1, bz, r, 22)
  const bot = circleXZ(bx, y0, bz, r * flare, 22)
  const hull = convexHull([...top, ...bot])

  const bristles = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2
    const nx = Math.cos(a)
    const nz = Math.sin(a)
    if (nx + nz < -0.35) return null
    const [x1, y1s] = pt(bx + r * nx, y1, bz + r * nz)
    const [x2, y2s] = pt(bx + r * flare * nx, y0, bz + r * flare * nz)
    return (
      <line
        key={i}
        x1={r1(x1)}
        y1={r1(y1s)}
        x2={r1(x2)}
        y2={r1(y2s)}
        stroke={i % 2 ? '#5F6973' : '#7E8891'}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    )
  })

  const shaftTop = pt(bx, 0.94, bz)
  const mount = pt(2.7, 0.96, bz * 0.5)
  const capC = circleXZ(bx, y1, bz, 0.27, 20)

  return (
    <g>
      {/* Sombra de contacto */}
      <polygon points={toPoints(circleXZ(bx, 0.008, bz, 0.44, 20))} fill="#000" opacity="0.3" />
      {/* Falda de cerdas */}
      <polygon points={toPoints(hull)} fill={`url(#${p}-dark)`} />
      {bristles}
      {/* Tapa superior del cepillo */}
      <polygon points={toPoints(top)} fill={`url(#${p}-brush-top)`} stroke="#0A0C0E" strokeWidth="1.1" />
      <polygon
        points={toPoints(capC)}
        fill="none"
        stroke={auto ? '#6EA8FF' : '#9AA3AC'}
        strokeWidth="2"
      />
      {/* Eje y brazo de anclaje */}
      <line
        x1={r1(capC.reduce((s, q) => s + q[0], 0) / capC.length)}
        y1={r1(capC.reduce((s, q) => s + q[1], 0) / capC.length)}
        x2={r1(shaftTop[0])}
        y2={r1(shaftTop[1])}
        stroke="#20252B"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <line
        x1={r1(shaftTop[0])}
        y1={r1(shaftTop[1])}
        x2={r1(mount[0])}
        y2={r1(mount[1])}
        stroke="#262C33"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <line
        x1={r1(shaftTop[0])}
        y1={r1(shaftTop[1] - 1.4)}
        x2={r1(mount[0])}
        y2={r1(mount[1] - 1.4)}
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Etiqueta técnica flotante                                         */
/* ------------------------------------------------------------------ */

function Tag({ label, tip, box }) {
  const w = label.length * 6.2 + 32
  const h = 22
  const cx = box[0] + w / 2
  const cy = box[1] + h / 2
  return (
    <g>
      <line x1={r1(cx)} y1={r1(cy)} x2={r1(tip[0])} y2={r1(tip[1])} stroke="rgba(110,168,255,0.55)" strokeWidth="1" />
      <circle cx={r1(tip[0])} cy={r1(tip[1])} r="3" fill="#6EA8FF" stroke="#0A0C0E" strokeWidth="1.2" />
      <rect x={r1(box[0])} y={r1(box[1])} width={r1(w)} height={h} rx="11" fill="#0C0F13" fillOpacity="0.92" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
      <circle cx={r1(box[0] + 12)} cy={r1(cy)} r="2.2" fill="#6EA8FF" />
      <text
        x={r1(box[0] + 19)}
        y={r1(cy + 3.2)}
        fontFamily="'IBM Plex Mono', monospace"
        fontSize="9.2"
        letterSpacing="1.1"
        fill="#E8EDF1"
      >
        {label.toUpperCase()}
      </text>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Componente principal                                              */
/* ------------------------------------------------------------------ */

export default function Sweeper3D({
  variant = 'autonomous',
  className = '',
  perception = false,
  title,
  ...props
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const p = `iso-${uid}`
  const auto = variant === 'autonomous'
  const stripe = auto ? `url(#${p}-green)` : '#B4BBC2'
  const stripeFront = auto ? '#2B6BFF' : '#A7AFB7'

  const fills = {
    top: `url(#${p}-top)`,
    front: `url(#${p}-front)`,
    side: `url(#${p}-side)`,
    glass: `url(#${p}-glass)`,
  }
  const darkFills = {
    top: `url(#${p}-dark-top)`,
    front: `url(#${p}-dark-front)`,
    side: `url(#${p}-dark)`,
  }

  /* Puntos de anclaje para etiquetas */
  const lidarTip = pt(0.45, 3.17, 0)
  const brushTip = pt(2.9, 0.92, 0.48)
  const unitTip = pt(-2.32, 2.42, 0.92)

  /* Radar de percepción: abanico en el suelo + anillos */
  const fanCenter = [0.44, 0.02, 0]
  const fanRadius = 3.0
  const fanArc = Array.from({ length: 17 }, (_, i) => {
    const a = -0.56 + (1.12 * i) / 16
    return pt(fanCenter[0] + fanRadius * Math.cos(a), fanCenter[1], fanCenter[2] + fanRadius * Math.sin(a))
  })
  const fanPts = toPoints([pt(0.44, 3.02, 0), ...fanArc])

  /* Rejilla del suelo (plano y = 0) */
  const gridLines = []
  for (let gx = -4.4; gx <= 4.4; gx += 0.8) {
    gridLines.push({
      key: `gx-${gx}`,
      pts: toPoints([pt(gx, 0.004, -2.4), pt(gx, 0.004, 2.4)]),
    })
  }
  for (let gz = -2.4; gz <= 2.4; gz += 0.8) {
    gridLines.push({
      key: `gz-${gz}`,
      pts: toPoints([pt(-4.4, 0.004, gz), pt(4.4, 0.004, gz)]),
    })
  }

  /* Sombra de contacto (elipse en el plano del suelo, desenfocada) */
  const shadowPts = toPoints(
    Array.from({ length: 36 }, (_, i) => {
      const t = (i / 36) * Math.PI * 2
      return pt(0.1 + 3.5 * Math.cos(t), 0.01, 1.45 * Math.sin(t))
    }),
  )

  /* Ventanilla lateral de la cabina (plano z = 0.805) */
  const WINDOW = [
    [0.06, 1.62],
    [1.2, 1.62],
    [0.82, 2.64],
    [0.06, 2.64],
  ]

  /* Logo VELIA sobre el lateral de la tolva (plano z = 0.905) */
  const markPos = pt(-2.44, 2.34, 0.905)
  const wordPos = pt(-1.8, 1.96, 0.905)
  const subPos = pt(-1.8, 1.79, 0.905)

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
        <linearGradient id={`${p}-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E4E9EE" />
        </linearGradient>
        <linearGradient id={`${p}-side`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAFBFC" />
          <stop offset="55%" stopColor="#EDF0F3" />
          <stop offset="100%" stopColor="#D2D9E0" />
        </linearGradient>
        <linearGradient id={`${p}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B9C4CE" />
          <stop offset="100%" stopColor="#8795A3" />
        </linearGradient>
        <linearGradient id={`${p}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6A8CA6" />
          <stop offset="45%" stopColor="#27404F" />
          <stop offset="100%" stopColor="#0C161E" />
        </linearGradient>
        <linearGradient id={`${p}-dark`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B434C" />
          <stop offset="55%" stopColor="#1C2126" />
          <stop offset="100%" stopColor="#0B0D10" />
        </linearGradient>
        <linearGradient id={`${p}-dark-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4A535D" />
          <stop offset="100%" stopColor="#22282E" />
        </linearGradient>
        <linearGradient id={`${p}-dark-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#23292F" />
          <stop offset="100%" stopColor="#0A0C0E" />
        </linearGradient>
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
        <linearGradient id={`${p}-tire`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#262C33" />
          <stop offset="55%" stopColor="#12161A" />
          <stop offset="100%" stopColor="#080A0C" />
        </linearGradient>
        <linearGradient id={`${p}-tire-side`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#20262C" />
          <stop offset="100%" stopColor="#07090B" />
        </linearGradient>
        <linearGradient id={`${p}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EEF1F4" />
          <stop offset="45%" stopColor="#A9B3BD" />
          <stop offset="100%" stopColor="#5B6671" />
        </linearGradient>
        <linearGradient id={`${p}-spoke`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E2E7EB" />
          <stop offset="50%" stopColor="#9BA6B0" />
          <stop offset="100%" stopColor="#58636E" />
        </linearGradient>
        <linearGradient id={`${p}-brush-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4A535D" />
          <stop offset="100%" stopColor="#1B2026" />
        </linearGradient>
        <linearGradient id={`${p}-red`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF7B7B" />
          <stop offset="100%" stopColor="#B82A31" />
        </linearGradient>
        <linearGradient id={`${p}-amber`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD27A" />
          <stop offset="55%" stopColor="#F5A623" />
          <stop offset="100%" stopColor="#C97A10" />
        </linearGradient>
        <linearGradient id={`${p}-beam`} gradientUnits="userSpaceOnUse" x1={lidarTip[0]} y1={lidarTip[1]} x2={pt(2.4, 0, 1.2)[0]} y2={pt(2.4, 0, 1.2)[1]}>
          <stop offset="0%" stopColor="#6EA8FF" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#6EA8FF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#6EA8FF" stopOpacity="0" />
        </linearGradient>
        <filter id={`${p}-blur`} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
        <mask id={`${p}-mm`} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <rect width="200" height="200" fill="#fff" />
          <circle cx="100" cy="100" r={HUB_HOLE_RADIUS} fill="#000" />
        </mask>
      </defs>

      {/* ============================================ Suelo técnico */}
      <g aria-hidden="true">
        <polygon points={shadowPts} fill="#000" opacity="0.55" filter={`url(#${p}-blur)`} />
        <g stroke="#2B6BFF" strokeOpacity="0.14" strokeWidth="1">
          {gridLines.map((line) => (
            <line key={line.key} x1={line.pts.split(' ')[0].split(',')[0]} y1={line.pts.split(' ')[0].split(',')[1]} x2={line.pts.split(' ')[1].split(',')[0]} y2={line.pts.split(' ')[1].split(',')[1]} />
          ))}
        </g>
        {auto && perception && (
          <>
            <polygon points={fanPts} fill={`url(#${p}-beam)`} />
            <polygon
              points={toPoints(circleXZ(0.3, 0.014, 0, 3.1, 44))}
              fill="none"
              stroke="#6EA8FF"
              strokeOpacity="0.2"
              strokeWidth="1.2"
              strokeDasharray="3 7"
            />
            <polygon
              points={toPoints(circleXZ(0.3, 0.015, 0, 2.2, 44))}
              fill="none"
              stroke="#6EA8FF"
              strokeOpacity="0.3"
              strokeWidth="1.2"
            />
          </>
        )}
      </g>

      {/* ============================================ Ruedas lejanas */}
      <Wheel3D x={-1.8} side={-1} p={p} auto={auto} />
      <Wheel3D x={1.85} side={-1} p={p} auto={auto} />

      {/* ============================================ Bajos */}
      <Prism profile={SKIRT} z0={-0.84} z1={0.84} mats={{ 1: 'front', 2: 'top' }} fills={darkFills} capStroke="rgba(0,0,0,0.4)" />

      {/* ============================================ Tolva */}
      <g>
        <Prism profile={HOPPER} z0={-0.9} z1={0.9} mats={{ 1: 'front', 2: 'top', 3: 'top' }} fills={fills} />
        <g>
          {/* Juntas de paneles */}
          {[-2.06, -1.18].map((x) => (
            <line key={x} x1={pt(x, 0.88, 0.902)[0]} y1={pt(x, 0.88, 0.902)[1]} x2={pt(x, 2.46, 0.902)[0]} y2={pt(x, 2.46, 0.902)[1]} stroke="rgba(16,17,20,0.09)" strokeWidth="1.3" />
          ))}
          {/* Reflejo superior */}
          <line x1={pt(-2.6, 2.46, 0.906)[0]} y1={pt(-2.6, 2.46, 0.906)[1]} x2={pt(-0.24, 2.46, 0.906)[0]} y2={pt(-0.24, 2.46, 0.906)[1]} stroke="rgba(255,255,255,0.85)" strokeWidth="1.6" strokeLinecap="round" />
          {/* Rejillas traseras */}
          {[0, 1, 2, 3, 4].map((i) => (
            <polygon
              key={i}
              points={poly2(
                [
                  [-2.74, 1.94 + i * 0.08],
                  [-2.5, 1.94 + i * 0.08],
                  [-2.5, 1.975 + i * 0.08],
                  [-2.74, 1.975 + i * 0.08],
                ],
                0.903,
              )}
              fill="#2B333B"
              opacity={0.9 - i * 0.1}
            />
          ))}
          {/* Piloto trasero */}
          <polygon points={poly2([[-2.835, 1.74], [-2.775, 1.74], [-2.775, 2.06], [-2.835, 2.06]], 0.903)} fill={`url(#${p}-red)`} />
          <polygon points={poly2([[-2.835, 1.56], [-2.775, 1.56], [-2.775, 1.68], [-2.835, 1.68]], 0.903)} fill="#F5A93B" />
          {/* Franja corporativa */}
          <polygon points={poly2([[-2.84, 1.04], [-0.06, 1.04], [-0.06, 1.15], [-2.84, 1.15]], 0.904)} fill={stripe} />
          {/* Rotulación */}
          {auto ? (
            <>
              <g transform={`translate(${r1(markPos[0])} ${r1(markPos[1])}) matrix(0.866 0.5 0 1 0 0) scale(0.2125)`} fill="#14171B" mask={`url(#${p}-mm)`}>
                <circle cx="100" cy="100" r={HUB_RADIUS} />
                {ROTATIONS.map((deg) => (
                  <path key={deg} d={BLADE_PATH} transform={`rotate(${deg} 100 100)`} />
                ))}
              </g>
              <text
                transform={`translate(${r1(wordPos[0])} ${r1(wordPos[1])}) matrix(0.866 0.5 0 1 0 0)`}
                fontFamily="Satoshi, sans-serif"
                fontWeight="900"
                fontSize="23"
                letterSpacing="2.4"
                fill="#14171B"
              >
                VELIA
              </text>
              <text
                transform={`translate(${r1(subPos[0])} ${r1(subPos[1])}) matrix(0.866 0.5 0 1 0 0)`}
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="7.4"
                letterSpacing="1.25"
                fill="#1E4FD8"
              >
                UNIDAD AUTÓNOMA
              </text>
            </>
          ) : (
            <>
              <g transform={`translate(${r1(wordPos[0] + 6)} ${r1(wordPos[1] - 14)}) matrix(0.866 0.5 0 1 0 0)`}>
                <circle cx="0" cy="0" r="13" fill="none" stroke="#8F99A2" strokeWidth="2.2" />
                <path d="M -7 2 q 3.5 -4.5 7 0 t 7 0" fill="none" stroke="#8F99A2" strokeWidth="2" strokeLinecap="round" />
              </g>
              <text
                transform={`translate(${r1(wordPos[0] + 24)} ${r1(wordPos[1])}) matrix(0.866 0.5 0 1 0 0)`}
                fontFamily="Satoshi, sans-serif"
                fontWeight="700"
                fontSize="19"
                letterSpacing="1.2"
                fill="#262B31"
              >
                LIMPIEZA
              </text>
              <text
                transform={`translate(${r1(subPos[0] + 24)} ${r1(subPos[1])}) matrix(0.866 0.5 0 1 0 0)`}
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="7.4"
                letterSpacing="1.1"
                fill="#7C858E"
              >
                SERVICIO MUNICIPAL
              </text>
            </>
          )}
          {/* Arco de rueda trasera */}
          <polygon points={toPoints(circleXY(-1.8, 0.6, 0.906, 0.7, 28))} fill="#111519" />
          <polygon points={toPoints(circleXY(-1.8, 0.6, 0.906, 0.7, 28))} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
        </g>
      </g>

      {/* ============================================ Cabina */}
      <g>
        <Prism profile={CAB} z0={-0.8} z1={0.8} mats={{ 1: 'front', 2: 'glass', 3: 'top' }} fills={fills} />
        {/* Ventanilla lateral */}
        <polygon points={poly2(WINDOW, 0.803)} fill={`url(#${p}-glass)`} stroke="#0B1116" strokeWidth="2.4" strokeLinejoin="round" />
        <polygon points={poly2([[0.2, 1.68], [0.44, 1.68], [0.2, 2.58], [0.1, 2.58]], 0.804)} fill="rgba(255,255,255,0.10)" />
        <polygon points={poly2([[0.62, 1.68], [0.7, 1.68], [0.42, 2.58], [0.34, 2.58]], 0.804)} fill="rgba(255,255,255,0.05)" />
        {/* Conductor (solo versión convencional) */}
        {!auto && (
          <g opacity="0.92">
            <polygon points={poly2([[0.36, 1.66], [0.42, 1.94], [0.52, 2.0], [0.68, 2.0], [0.8, 1.94], [0.88, 1.66]], 0.805)} fill="#0E141A" />
            <polygon points={toPoints(circleXY(0.62, 2.14, 0.805, 0.135, 20))} fill="#0E141A" />
          </g>
        )}
        {/* Junta de puerta y manilla */}
        <line x1={pt(-0.02, 0.88, 0.804)[0]} y1={pt(-0.02, 0.88, 0.804)[1]} x2={pt(-0.02, 2.82, 0.804)[0]} y2={pt(-0.02, 2.82, 0.804)[1]} stroke="rgba(16,17,20,0.12)" strokeWidth="1.4" />
        <polygon points={poly2([[0.9, 1.26], [1.1, 1.26], [1.1, 1.32], [0.9, 1.32]], 0.804)} fill="#1C2126" />
        {/* Franja corporativa */}
        <polygon points={poly2([[-0.03, 1.04], [1.4, 1.04], [1.4, 1.15], [-0.03, 1.15]], 0.805)} fill={stripe} />
        {/* Espejo retrovisor */}
        <line x1={pt(0.9, 2.3, 0.8)[0]} y1={pt(0.9, 2.3, 0.8)[1]} x2={pt(1.06, 2.22, 0.9)[0]} y2={pt(1.06, 2.22, 0.9)[1]} stroke="#1F2429" strokeWidth="3" strokeLinecap="round" />
        <Prism profile={MIRROR} z0={0.9} z1={0.98} fills={darkFills} capStroke="rgba(0,0,0,0.45)" />
      </g>

      {/* ============================================ Morro */}
      <g>
        <Prism profile={NOSE} z0={-0.88} z1={0.88} mats={{ 1: 'front', 2: 'front', 3: 'front', 4: 'top' }} fills={fills} />
        {/* Franja corporativa */}
        <polygon points={poly2([[1.48, 1.04], [2.78, 1.04], [2.78, 1.15], [1.48, 1.15]], 0.884)} fill={stripe} />
        <polygon points={poly3([[2.806, 1.04, 0.86], [2.806, 1.04, -0.86], [2.806, 1.15, -0.86], [2.806, 1.15, 0.86]])} fill={stripeFront} />
        {/* Faro lateral */}
        <polygon points={poly2([[2.42, 1.18], [2.72, 1.18], [2.72, 1.31], [2.42, 1.31]], 0.884)} fill="#F7FAFC" stroke="#A9B4BE" strokeWidth="1" />
        <polygon points={poly2([[2.46, 1.23], [2.7, 1.23], [2.7, 1.265], [2.46, 1.265]], 0.885)} fill={auto ? '#6EA8FF' : '#C9D2DA'} />
        {/* Faro frontal */}
        <polygon points={poly3([[2.806, 1.18, 0.34], [2.806, 1.18, 0.72], [2.806, 1.31, 0.72], [2.806, 1.31, 0.34]])} fill="#F7FAFC" stroke="#A9B4BE" strokeWidth="1" />
        <polygon points={poly3([[2.807, 1.23, 0.38], [2.807, 1.23, 0.68], [2.807, 1.265, 0.68], [2.807, 1.265, 0.38]])} fill={auto ? '#6EA8FF' : '#C9D2DA'} />
        {/* Rejilla frontal */}
        {[0, 1, 2].map((i) => (
          <polygon
            key={i}
            points={poly3([[2.807, 0.95 + i * 0.075, 0.08], [2.807, 0.95 + i * 0.075, 0.62], [2.807, 0.985 + i * 0.075, 0.62], [2.807, 0.985 + i * 0.075, 0.08]])}
            fill="#252B32"
          />
        ))}
        {/* LiDAR de esquina (autónomo) */}
        {auto && (
          <>
            <Prism profile={CORNER_LIDAR} z0={0.3} z1={0.56} fills={darkFills} capStroke="rgba(0,0,0,0.4)" />
            <polygon points={poly2([[2.36, 1.52], [2.56, 1.52], [2.56, 1.57], [2.36, 1.57]], 0.562)} fill="#6EA8FF" />
            <polygon points={poly3([[2.582, 1.52, 0.32], [2.582, 1.52, 0.54], [2.582, 1.57, 0.54], [2.582, 1.57, 0.32]])} fill="#6EA8FF" />
          </>
        )}
        {/* Arco de rueda delantera */}
        <polygon points={toPoints(circleXY(1.85, 0.6, 0.886, 0.7, 28))} fill="#111519" />
        <polygon points={toPoints(circleXY(1.85, 0.6, 0.886, 0.7, 28))} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
      </g>

      {/* ============================================ Defensa delantera */}
      <Prism profile={BUMPER} z0={-0.86} z1={0.86} mats={{ 1: 'front', 2: 'top' }} fills={darkFills} capStroke="rgba(0,0,0,0.45)" />

      {/* ============================================ Ruedas cercanas */}
      <Wheel3D x={-1.8} side={1} p={p} auto={auto} />
      <Wheel3D x={1.85} side={1} p={p} auto={auto} />

      {/* ============================================ Equipamiento de techo */}
      {auto ? (
        <g>
          {/* Mástil GPS */}
          <line x1={pt(-0.62, 2.5, -0.3)[0]} y1={pt(-0.62, 2.5, -0.3)[1]} x2={pt(-0.62, 3.1, -0.3)[0]} y2={pt(-0.62, 3.1, -0.3)[1]} stroke="#2B3239" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx={pt(-0.62, 3.14, -0.3)[0]} cy={pt(-0.62, 3.14, -0.3)[1]} r="4.4" fill="#E9EDF0" stroke="rgba(12,14,17,0.25)" strokeWidth="1" />
          <circle cx={pt(-0.62, 3.14, -0.3)[0]} cy={pt(-0.62, 3.14, -0.3)[1]} r="1.7" fill="#6EA8FF" />
          {/* Cámara trasera de techo */}
          <Prism profile={CAM_BOX} z0={-0.13} z1={0.13} fills={darkFills} capStroke="rgba(0,0,0,0.4)" />
          <polygon points={poly2([[-2.32, 2.53], [-2.1, 2.53], [-2.1, 2.58], [-2.32, 2.58]], 0.132)} fill="#6EA8FF" opacity="0.85" />

          {/* LiDAR principal */}
          <Prism profile={LIDAR_BASE} z0={-0.3} z1={0.3} fills={darkFills} capStroke="rgba(0,0,0,0.4)" />
          <Prism profile={LIDAR_BODY} z0={-0.23} z1={0.23} fills={darkFills} capStroke="rgba(0,0,0,0.45)" />
          {/* Banda de vidrio verde */}
          <polygon points={poly2([[0.23, 3.045], [0.67, 3.045], [0.67, 3.105], [0.23, 3.105]], 0.232)} fill={`url(#${p}-lidar-glass)`} />
          <polygon points={poly3([[0.702, 3.045, -0.2], [0.702, 3.045, 0.2], [0.702, 3.105, 0.2], [0.702, 3.105, -0.2]])} fill={`url(#${p}-lidar-glass)`} />
          <line x1={pt(0.26, 3.122, 0.232)[0]} y1={pt(0.26, 3.122, 0.232)[1]} x2={pt(0.64, 3.122, 0.232)[0]} y2={pt(0.64, 3.122, 0.232)[1]} stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <Prism profile={BEACON_BASE} z0={-0.26} z1={0.26} fills={darkFills} capStroke="rgba(0,0,0,0.4)" />
          <Puck cx={0.28} y0={2.94} y1={3.08} cz={0} r={0.1} cap="#FFE0A3" side={`url(#${p}-amber)`} stroke="#8A5510" />
          <Puck cx={0.56} y0={2.94} y1={3.08} cz={0} r={0.1} cap="#FFE0A3" side={`url(#${p}-amber)`} stroke="#8A5510" />
        </g>
      )}

      {/* ============================================ Cepillos frontales */}
      <Brush3D bx={2.92} bz={-0.48} p={p} auto={auto} />
      <Brush3D bx={2.92} bz={0.48} p={p} auto={auto} />

      {/* ============================================ Percepción (pulsos + etiquetas) */}
      {auto && perception && (
        <g pointerEvents="none">
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={r1(lidarTip[0])}
              cy={r1(lidarTip[1])}
              r="22"
              fill="none"
              stroke="#8ABCFF"
              strokeWidth="1.6"
              className="animate-pulse-ring"
              style={{ transformOrigin: `${r1(lidarTip[0])}px ${r1(lidarTip[1])}px`, animationDelay: `${i * 0.8}s` }}
            />
          ))}
          <Tag label="LiDAR 360°" tip={lidarTip} box={[lidarTip[0] - 200, lidarTip[1] - 46]} />
          <Tag label="Cepillos de barrido" tip={brushTip} box={[430, 478]} />
          <Tag label="Unidad V-01" tip={unitTip} box={[92, 66]} />
        </g>
      )}
    </svg>
  )
}
