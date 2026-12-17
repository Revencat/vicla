import { MapPin } from 'lucide-react'
import { STREETS, TONES, VEHICLES, streetById } from './store.js'

const BUILDINGS = [
  [24, 24, 70, 62],
  [110, 30, 64, 52],
  [24, 158, 80, 62],
  [122, 150, 58, 92],
  [30, 222, 48, 34],
  [132, 334, 62, 62],
  [128, 462, 62, 44],
  [234, 22, 32, 66],
  [368, 34, 66, 58],
  [250, 152, 68, 84],
  [345, 142, 88, 50],
  [250, 312, 74, 82],
  [252, 406, 70, 88],
  [490, 20, 82, 72],
  [492, 212, 78, 42],
  [492, 302, 70, 88],
  [392, 462, 78, 46],
  [492, 456, 68, 52],
]

const TREES = [
  [372, 330],
  [396, 346],
  [420, 330],
  [440, 350],
  [384, 366],
  [418, 368],
  [402, 350],
]

const ROAD_WIDTH = {
  parque: 26,
  mayor: 20,
  norte: 16,
  sur: 16,
  constitucion: 18,
  rio: 14,
  alameda: 12,
}

const ROADS = STREETS.filter((street) => street.kind === 'road')

/**
 * Mapa esquemático de la ciudad (SVG original).
 * - mode="report": resalta la calle seleccionada y coloca un marcador.
 * - mode="fleet": dibuja la ruta de limpieza y los vehículos seleccionables.
 */
export default function CityMap({
  mode = 'report',
  selectedStreet = '',
  selectedVehicle = 'V-01',
  onSelectVehicle,
  className = '',
}) {
  const fleet = mode === 'fleet'
  const street = fleet ? null : streetById(selectedStreet)

  return (
    <div
      className={`relative aspect-[600/520] w-full overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#14191E] ${className}`}
      role={fleet ? 'group' : 'img'}
      aria-label={
        fleet
          ? 'Mapa esquemático de la ciudad con la posición de los vehículos'
          : street
            ? `Mapa esquemático de la ciudad. Calle seleccionada: ${street.name}`
            : 'Mapa esquemático de la ciudad. Elige una calle para situar el aviso'
      }
    >
      <svg
        viewBox="0 0 600 520"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id="app-map-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M30 0H0V30" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          </pattern>
          <radialGradient id="app-map-glow" cx="50%" cy="48%" r="62%">
            <stop offset="0%" stopColor="#2B6BFF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#2B6BFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Suelo urbano */}
        <rect width="600" height="520" fill="#14191E" />
        <rect width="600" height="520" fill="url(#app-map-grid)" />

        {/* Edificaciones */}
        <g fill="#1C232A" stroke="rgba(255,255,255,0.045)" strokeWidth="1">
          {BUILDINGS.map(([x, y, width, height], index) => (
            <rect key={index} x={x} y={y} width={width} height={height} rx="6" />
          ))}
        </g>

        {/* Plaza del Ayuntamiento */}
        <rect
          x="276"
          y="58"
          width="68"
          height="54"
          rx="9"
          fill="#1A2433"
          stroke="rgba(130,170,255,0.22)"
        />
        <path
          d="M 294 100 H 326 M 298 94 H 322 M 296 88 L 310 76 L 324 88 Z"
          fill="none"
          stroke="rgba(170,198,255,0.45)"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Parque de la Alameda */}
        <rect x="346" y="306" width="108" height="108" rx="18" fill="#0F1C3D" />
        <g fill="#1A2F68">
          {TREES.map(([cx, cy], index) => (
            <circle key={index} cx={cx} cy={cy} r="6.5" />
          ))}
        </g>

        {/* Río */}
        <path d="M545 520 C 562 470 584 424 600 402 L600 520 Z" fill="#0D2130" />
        <path
          d="M545 520 C 562 470 584 424 600 402"
          fill="none"
          stroke="rgba(120,190,235,0.18)"
          strokeWidth="2"
        />

        {/* Viario */}
        <g fill="none" stroke="#28313A" strokeLinecap="round">
          {ROADS.map((road) => (
            <path key={road.id} d={road.d} strokeWidth={ROAD_WIDTH[road.id] || 16} />
          ))}
        </g>
        <g fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1.2" strokeDasharray="7 9">
          <path d="M215 -10 V530" />
          <path d="M-10 280 H610" />
          <path d="M-10 362 L610 148" />
          <path d="M352 360 H448" />
        </g>

        {/* Calle seleccionada (modo ciudadanía) */}
        {street &&
          (street.kind === 'area' ? (
            <path
              d={street.d}
              fill="rgba(43,107,255,0.3)"
              stroke="#6EA8FF"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          ) : (
            <>
              <path
                d={street.d}
                fill="none"
                stroke="#2B6BFF"
                strokeOpacity="0.3"
                strokeWidth={(ROAD_WIDTH[street.id] || 16) + 14}
                strokeLinecap="round"
              />
              <path
                d={street.d}
                fill="none"
                stroke="#5B9BFF"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="10 8"
                className="animate-dash-flow"
              />
            </>
          ))}

        {/* Ruta de limpieza y vehículos (modo ayuntamiento) */}
        {fleet && (
          <>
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
            <path
              d="M 60 430 H 215 V 283 L 300 259"
              fill="none"
              stroke="#A8CCFF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.85"
            />
          </>
        )}

        {/* Rótulos de vía (tamaño legible también en móvil) */}
        <g
          fontFamily="'IBM Plex Mono', ui-monospace, monospace"
          fill="rgba(255,255,255,0.5)"
          fontSize="17"
          fontWeight="500"
          letterSpacing="1.2"
        >
          <text x="310" y="41" textAnchor="middle" fontSize="13" letterSpacing="0.9">
            PLAZA DEL
          </text>
          <text x="310" y="55" textAnchor="middle" fontSize="13" letterSpacing="0.9">
            AYUNTAMIENTO
          </text>
          <text x="398" y="121">RONDA NORTE</text>
          <text x="34" y="272">CALLE MAYOR</text>
          <text transform="translate(56 336) rotate(-19.6)">AV. DEL PARQUE</text>
          <text x="34" y="423">RONDA SUR</text>
          <text transform="translate(208 512) rotate(-90)">AV. DE LA CONSTITUCIÓN</text>
          <text transform="translate(481 512) rotate(-90)">CALLE DEL RÍO</text>
          <text x="400" y="402" textAnchor="middle" fontSize="14" letterSpacing="1">
            ALAMEDA
          </text>
        </g>

        <rect width="600" height="520" fill="url(#app-map-glow)" />
      </svg>

      {/* Marcador de la calle seleccionada */}
      {street && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full"
          style={{ left: `${street.pin.x}%`, top: `${street.pin.y}%` }}
        >
          <div className="flex flex-col items-center">
            <span className="mb-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#0B0E11]/90 px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg backdrop-blur">
              {street.name}
            </span>
            <span className="relative flex h-7 w-7 items-center justify-center">
              <span className="absolute inline-flex h-7 w-7 animate-ping rounded-full bg-velia/40" />
              <MapPin
                className="relative h-7 w-7 text-velia-400 drop-shadow-[0_4px_10px_rgba(43,107,255,0.65)]"
                fill="#2B6BFF"
                strokeWidth={1.8}
              />
            </span>
          </div>
        </div>
      )}

      {/* Marcadores de vehículo (modo ayuntamiento) */}
      {fleet &&
        VEHICLES.map((vehicle) => {
          const tone = TONES[vehicle.tone]
          const selected = selectedVehicle === vehicle.id
          return (
            <button
              key={vehicle.id}
              type="button"
              onClick={() => onSelectVehicle?.(vehicle.id)}
              aria-pressed={selected}
              aria-label={`${vehicle.id} · ${vehicle.name} · ${vehicle.status} · batería ${vehicle.battery}%`}
              className="group absolute z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
              style={{ left: `${vehicle.x}%`, top: `${vehicle.y}%` }}
            >
              <span
                className={`absolute h-9 w-9 rounded-full ${tone.ring} ${
                  selected || vehicle.statusKey === 'limpiando' ? 'animate-ping' : ''
                }`}
                aria-hidden="true"
              />
              <span
                className={`relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#0E1114] ${tone.dot} transition-transform duration-200 group-hover:scale-110 ${
                  selected ? 'ring-2 ring-white ring-offset-2 ring-offset-[#14191E]' : ''
                }`}
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#0E1114]" />
              </span>
              <span
                className={`absolute left-1/2 top-full mt-0.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide shadow-sm ${
                  selected ? 'bg-white text-[#0E1114]' : 'bg-[#0B0E11]/90 text-white/85'
                }`}
                aria-hidden="true"
              >
                {vehicle.id}
              </span>
            </button>
          )
        })}
    </div>
  )
}
