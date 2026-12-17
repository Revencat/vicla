import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronsLeftRight } from 'lucide-react'
import Sweeper from '../Sweeper.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx'
import { phases } from '../../data/content.js'
import { useVehicleModel } from '../../hooks/useVehicleModel.js'

const MIN = 3
const MAX = 97

/* Marcadores numerados sobre la unidad autónoma (coordenadas % del lienzo 1040×520) */
const MARKERS = [
  { n: '01', label: 'LiDAR 360°', left: '69%', top: '7%' },
  { n: '02', label: 'Cámaras de navegación', left: '80%', top: '13%' },
  { n: '03', label: 'Cepillos inteligentes', left: '93.5%', top: '65%' },
]

/* En el concepto isométrico las etiquetas cambian (no hay marcadores sobre el lienzo) */
const MARKERS_3D = [
  { n: '01', label: 'LiDAR 360° y sensores' },
  { n: '02', label: 'Cabina sin conductor' },
  { n: '03', label: 'Franja y logotipo VELIA' },
]

function CompareSlider() {
  const [pos, setPos] = useState(50)
  const trackRef = useRef(null)
  const dragging = useRef(false)
  const reduce = useReducedMotion()
  const is3D = useVehicleModel() === '3d'
  const legend = is3D ? MARKERS_3D : MARKERS

  const clamp = (value) => Math.min(MAX, Math.max(MIN, value))

  const updateFromClientX = (clientX) => {
    const rect = trackRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    setPos(clamp(((clientX - rect.left) / rect.width) * 100))
  }

  const capture = (el, pointerId) => {
    try {
      el.setPointerCapture?.(pointerId)
    } catch {
      /* algunos navegadores no permiten capturar el puntero en eventos sintéticos */
    }
  }

  const release = (el, pointerId) => {
    try {
      if (el.hasPointerCapture?.(pointerId)) el.releasePointerCapture(pointerId)
    } catch {
      /* sin captura previa */
    }
  }

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    dragging.current = true
    capture(event.currentTarget, event.pointerId)
    updateFromClientX(event.clientX)
  }

  const onPointerMove = (event) => {
    if (!dragging.current) return
    updateFromClientX(event.clientX)
  }

  const endDrag = (event) => {
    dragging.current = false
    release(event.currentTarget, event.pointerId)
  }

  const onKeyDown = (event) => {
    const step = event.shiftKey ? 10 : 4
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault()
      setPos((value) => clamp(value - step))
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault()
      setPos((value) => clamp(value + step))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setPos(MIN)
    } else if (event.key === 'End') {
      event.preventDefault()
      setPos(MAX)
    }
  }

  return (
    <div className="overflow-hidden rounded-[26px] border border-ink/[0.08] bg-surface shadow-[0_45px_95px_-50px_rgba(16,17,20,0.45)] sm:rounded-[34px]">
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="grain relative aspect-[2/1] w-full touch-pan-y select-none overflow-hidden bg-gradient-to-br from-[#F0F2F4] via-[#E1E6EA] to-[#C9D1D8]"
        style={{ cursor: 'ew-resize' }}
      >
        {/* Fondo técnico */}
        <div
          className="pointer-events-none absolute inset-0 bg-blueprint opacity-80 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-t from-[#AEBAC5]/55 via-[#C2CCD5]/20 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-white/60 blur-3xl"
          aria-hidden="true"
        />

        {/* ANTES: barredora convencional */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Sweeper variant="conventional" className="absolute inset-0 h-full w-full" />
        </div>

        {/* DESPUÉS: barredora VELIA (se revela con el deslizador) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 0 0 ${pos}%)`, WebkitClipPath: `inset(0 0 0 ${pos}%)` }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-velia/[0.06] via-transparent to-velia/[0.14]" />
          <Sweeper variant="autonomous" className="absolute inset-0 h-full w-full" />

          {/* Marcadores numerados (solo sobre el alzado 2D) */}
          {!is3D &&
            MARKERS.map((marker) => (
              <span
                key={marker.n}
                className="absolute hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-panel font-mono text-[9px] font-medium text-velia-400 shadow-[0_6px_16px_rgba(16,17,20,0.45)] ring-2 ring-white sm:inline-flex"
                style={{ left: marker.left, top: marker.top }}
              >
                {marker.n}
              </span>
            ))}
        </div>

        {/* Etiquetas de estado */}
        <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-start justify-between gap-2 sm:inset-x-5 sm:top-5">
          <span
            className={`inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-graphite/80 backdrop-blur-md transition-opacity duration-300 sm:px-4 sm:text-[11px] ${
              pos < 22 ? 'opacity-40' : 'opacity-100'
            }`}
          >
            Convencional
          </span>
          <span
            className={`inline-flex items-center gap-2 rounded-full bg-panel px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white shadow-lg transition-opacity duration-300 sm:px-4 sm:text-[11px] ${
              pos > 80 ? 'opacity-40' : 'opacity-100'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-velia" aria-hidden="true" />
            VELIA · Autónomo
          </span>
        </div>

        {/* Divisor y control */}
        <div
          className="absolute inset-y-0 z-20 w-px bg-white shadow-[0_0_0_1px_rgba(16,17,20,0.08)]"
          style={{ left: `${pos}%` }}
        >
          <div
            className="absolute inset-y-0 -left-[2px] w-[5px] bg-gradient-to-b from-transparent via-velia/70 to-transparent opacity-70"
            aria-hidden="true"
          />
          <button
            type="button"
            role="slider"
            aria-label="Comparar la barredora convencional con la barredora autónoma VELIA"
            aria-valuemin={MIN}
            aria-valuemax={MAX}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% visible del vehículo autónomo`}
            onKeyDown={onKeyDown}
            className="absolute left-1/2 top-1/2 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-white bg-panel text-white shadow-[0_12px_30px_-8px_rgba(16,17,20,0.6)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
          >
            <ChevronsLeftRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Leyenda inferior */}
      <div className="flex flex-col gap-3.5 border-t border-ink/[0.07] bg-surface px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          {legend.map((marker) => (
            <li
              key={marker.n}
              className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-graphite/70"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-panel font-mono text-[9px] leading-none text-velia-400">
                {marker.n}
              </span>
              {marker.label}
            </li>
          ))}
        </ul>
        {reduce ? (
          <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-graphite/45">
            <ChevronsLeftRight className="h-3.5 w-3.5 text-velia-600" aria-hidden="true" />
            Desliza o usa las flechas para comparar
          </p>
        ) : (
          <motion.p
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-graphite/45"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronsLeftRight className="h-3.5 w-3.5 text-velia-600" aria-hidden="true" />
            Desliza para comparar
          </motion.p>
        )}
      </div>
    </div>
  )
}

export default function Transformation() {
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-surface py-16 sm:py-24 lg:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-32 h-96 w-96 rounded-full bg-velia/[0.07] blur-3xl"
      />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            label="Cómo funciona"
            title={
              <>
                La misma máquina.
                <br />
                <span className="text-graphite/45">Una nueva forma de trabajar.</span>
              </>
            }
          />
          <Reveal delay={0.15} className="max-w-md lg:pb-2">
            <p className="text-[17px] leading-relaxed text-graphite/70">
              Nuestro modelo se apoya en el vehículo que ya tienes. Lo equipamos con tecnología autónoma y lo
              preparamos para trabajar de una forma completamente nueva.
            </p>
          </Reveal>
        </div>

        <Reveal y={40} className="mt-12 lg:mt-16">
          <CompareSlider />
        </Reveal>

        {/* Fases del proceso */}
        <div className="mt-12 lg:mt-24">
          <Reveal>
            <p className="eyebrow text-graphite/55">
              <span className="eyebrow-dot" aria-hidden="true" />
              El proceso, en cuatro fases
            </p>
          </Reveal>

          <Stagger className="mt-7 grid gap-x-8 gap-y-9 sm:mt-9 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4" stagger={0.1}>
            {phases.map((phase) => (
              <StaggerItem key={phase.index} className="group relative border-t border-ink/10 pt-7">
                <span
                  aria-hidden="true"
                  className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border-2 border-velia bg-surface transition-transform duration-300 ease-smooth group-hover:scale-150"
                />
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-velia-700">
                    Fase {phase.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="-mt-2 font-sans text-[2.4rem] font-black leading-none tracking-[-0.06em] text-ink/[0.08] transition-colors duration-500 group-hover:text-velia/25"
                  >
                    {phase.index}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold leading-snug tracking-[-0.025em] text-ink">
                  {phase.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-graphite/70">{phase.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
