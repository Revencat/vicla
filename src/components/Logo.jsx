import { useId } from 'react'

/**
 * Identidad VELIA
 * Isotipo: Turbina de cinco aspas curvas (crecientes afiladas) que giran en
 * sentido horario alrededor de un buje circular con hueco central. Las aspas
 * no tocan el buje: un anillo de aire las separa. Cada aspa ocupa unos 80° y
 * las cinco son idénticas, rotadas 72°.
 *
 * Geometría trazada sobre la hoja de marca original (viewBox 0 0 200 200,
 * centro 100,100, radio exterior 92, radio interior del aspa 34.96).
 */

export const HUB_RADIUS = 26.5
export const HUB_HOLE_RADIUS = 15.2
export const HUB_INNER_RADIUS = 34.96

export const BLADE_PATH =
  'M166.73 163.33 A92 92 0 0 1 141.77 181.97 C142.28 180.99 144.1 177.93 144.83 176.1 C145.55 174.27 145.83 172.62 146.1 170.99 C146.37 169.35 146.37 167.86 146.44 166.32 C146.51 164.77 146.53 163.24 146.51 161.72 C146.49 160.2 146.5 158.62 146.32 157.2 C146.13 155.77 145.67 154.56 145.41 153.17 C145.15 151.77 145.08 150.2 144.75 148.84 C144.43 147.48 143.92 146.26 143.46 145 C143 143.74 142.51 142.5 142 141.27 C141.48 140.04 140.94 138.83 140.37 137.65 C139.8 136.46 139.25 135.23 138.59 134.14 C137.92 133.04 137.09 132.13 136.38 131.07 C135.67 130.01 135.07 128.82 134.32 127.79 C133.57 126.77 132.72 125.86 131.9 124.92 C131.08 123.98 130.15 122.93 129.39 122.15 C128.63 121.37 127.7 120.56 127.36 120.25 A34.96 34.96 0 0 0 132.46 89.76 C133 89.99 134.46 90.5 135.71 91.1 C136.95 91.69 138.56 92.6 139.92 93.32 C141.29 94.03 142.61 94.69 143.92 95.38 C145.23 96.08 146.51 96.73 147.77 97.5 C149.04 98.27 150.29 99.18 151.52 100 C152.75 100.82 153.96 101.55 155.15 102.41 C156.34 103.26 157.52 104.08 158.66 105.13 C159.79 106.18 160.91 107.36 161.95 108.71 C162.99 110.05 164.01 111.54 164.91 113.21 C165.81 114.87 166.6 116.89 167.38 118.69 C168.16 120.48 168.92 122.15 169.59 123.96 C170.26 125.78 170.97 127.44 171.4 129.57 C171.82 131.71 172.01 134.31 172.14 136.76 C172.26 139.2 172.43 141.49 172.17 144.22 C171.9 146.96 171.44 149.97 170.54 153.15 C169.63 156.34 167.37 161.63 166.73 163.33 Z'

export const ROTATIONS = [0, 72, 144, 216, 288]

export function VeliaMark({ className = '', spinning = false, ...props }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `velia-hole-${uid}`

  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      aria-hidden={props['aria-hidden'] ?? true}
      focusable="false"
      className={className}
      {...props}
    >
      <defs>
        {/* Hueco circular central: recorta el anillo del núcleo */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <rect width="200" height="200" fill="#fff" />
          <circle cx="100" cy="100" r={HUB_HOLE_RADIUS} fill="#000" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g
          className={spinning ? 'origin-center animate-spin-slow' : undefined}
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        >
          <circle cx="100" cy="100" r={HUB_RADIUS} />
          {ROTATIONS.map((deg) => (
            <path key={deg} d={BLADE_PATH} transform={`rotate(${deg} 100 100)`} />
          ))}
        </g>
      </g>
    </svg>
  )
}

export function VeliaLogo({ className = '', markClassName = '', wordClassName = '', tone = 'dark' }) {
  const color = tone === 'light' ? 'text-white' : 'text-ink'
  return (
    <span className={`inline-flex items-center gap-2.5 ${color} ${className}`}>
      <VeliaMark className={`h-9 w-9 shrink-0 sm:h-10 sm:w-10 ${markClassName}`} />
      <span
        className={`font-sans text-[1.4rem] font-black leading-none tracking-[0.22em] sm:text-[1.55rem] ${wordClassName}`}
      >
        VELIA
      </span>
    </span>
  )
}

export default VeliaMark
