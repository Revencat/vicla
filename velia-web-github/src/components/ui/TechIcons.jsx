/**
 * Iconografía técnica propia (trazo fino, acentos en verde corporativo).
 * viewBox 48×48, heredan el color con `currentColor`.
 */

const base = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
}

const accent = 'text-velia'
const accentStroke = { stroke: 'currentColor' }

export function AiIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="14.5" y="14.5" width="19" height="19" rx="5.5" />
      <g strokeWidth="1.5">
        <path d="M19.5 10v4.5M28.5 10v4.5M19.5 33.5V38M28.5 33.5V38M10 19.5h4.5M10 28.5h4.5M33.5 19.5H38M33.5 28.5H38" />
      </g>
      <g className={accent} {...accentStroke}>
        <path d="M20.5 20.5l7 3.5-7 3.5" strokeWidth="1.6" />
        <circle cx="20.5" cy="20.5" r="1.9" fill="currentColor" stroke="none" />
        <circle cx="27.5" cy="24" r="1.9" fill="currentColor" stroke="none" />
        <circle cx="20.5" cy="27.5" r="1.9" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export function LidarIcon(props) {
  return (
    <svg {...base} {...props}>
      <g className={accent} {...accentStroke}>
        <circle cx="24" cy="13" r="3.4" fill="currentColor" stroke="none" />
        <path d="M15.3 25.5a10 10 0 0 1 17.4 0" strokeWidth="1.8" />
      </g>
      <path d="M9.6 31a17 17 0 0 1 28.8 0" />
      <path d="M4.5 37a24 24 0 0 1 39 0" />
      <path d="M8 41h32" strokeWidth="1.4" opacity="0.5" />
    </svg>
  )
}

export function VisionIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M8 16V11.5A3.5 3.5 0 0 1 11.5 8H16M32 8h4.5A3.5 3.5 0 0 1 40 11.5V16M40 32v4.5a3.5 3.5 0 0 1-3.5 3.5H32M16 40h-4.5A3.5 3.5 0 0 1 8 36.5V32" />
      <circle cx="24" cy="24" r="8.5" />
      <circle cx="24" cy="24" r="2.6" className={accent} fill="currentColor" stroke="none" />
      <path d="M14 24h20" className={accent} strokeWidth="1.5" strokeDasharray="2 4" />
    </svg>
  )
}

export function GpsIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="24" cy="24" r="6" />
      <circle cx="24" cy="24" r="11.5" strokeDasharray="3 4.5" />
      <g className={accent} {...accentStroke}>
        <circle cx="24" cy="24" r="2" fill="currentColor" stroke="none" />
        <path d="M24 5v6M24 37v6M5 24h6M37 24h6" strokeWidth="1.8" />
      </g>
      <circle cx="35.5" cy="12.5" r="1.6" fill="currentColor" stroke="none" opacity="0.55" />
      <circle cx="12.5" cy="35.5" r="1.6" fill="currentColor" stroke="none" opacity="0.55" />
    </svg>
  )
}

export function SignalIcon(props) {
  return (
    <svg {...base} {...props}>
      <g className={accent} {...accentStroke}>
        <circle cx="24" cy="17" r="2.6" fill="currentColor" stroke="none" />
        <path d="M29 12.5a7.5 7.5 0 0 1 0 9M19 12.5a7.5 7.5 0 0 0 0 9" strokeWidth="1.8" />
      </g>
      <path d="M33.5 8.5a12 12 0 0 1 0 17M14.5 8.5a12 12 0 0 0 0 17" />
      <path d="M24 20v20M17.5 40l6.5-20 6.5 20M20 33.5h8" />
    </svg>
  )
}

export function SoftwareIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="5.5" y="9.5" width="37" height="29" rx="6" />
      <path d="M5.5 17h37" />
      <circle cx="11.5" cy="13.2" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="13.2" r="1" fill="currentColor" stroke="none" />
      <circle cx="19.5" cy="13.2" r="1" fill="currentColor" stroke="none" />
      <path d="M12 24h13M23 31h13" />
      <g className={accent} {...accentStroke}>
        <circle cx="29" cy="24" r="2.3" fill="currentColor" stroke="none" />
        <circle cx="19" cy="31" r="2.3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export const techIcons = {
  ia: AiIcon,
  lidar: LidarIcon,
  vision: VisionIcon,
  gps: GpsIcon,
  conectividad: SignalIcon,
  software: SoftwareIcon,
}

export default techIcons
