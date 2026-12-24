import { useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { ChevronsLeftRight } from 'lucide-react'
import Sweeper from '../Sweeper.jsx'
import LazyMount from '../ui/LazyMount.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Contours from '../ui/Contours.jsx'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx'
import { phases } from '../../data/content.js'

const MIN = 3
const MAX = 97

/* Marcadores numerados sobre la unidad autónoma (coordenadas % del lienzo 1040×520) */
const MARKERS = [
  { n: '01', label: 'LiDAR 360°', left: '69%', top: '8%' },
  { n: '02', label: 'Cámaras de navegación', left: '80.5%', top: '13.5%' },
  { n: '03', label: 'Cepillos inteligentes', left: '86%', top: '73%' },
]

function CompareSlider() {
  const [pos, setPos] = useState(50)
  const trackRef = useRef(null)
  const dragging = useRef(false)
  const reduce = useReducedMotion()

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
    <div className="overflow-hidden rounded-[36px] border border-ink/10 bg-surface shadow-[0_36px_70px_-46px_rgba(20,21,24,0.4)] sm:rounded-[40px]">
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative aspect-[2/1] w-full touch-pan-y select-none overflow-hidden bg-gradient-to-br from-[#F0EDE4] via-[#E3E0D6] to-[#D2CEC2]"
        style={{ cursor: 'ew-resize' }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-t from-[#A9B4BE]/45 via-[#C2CCD5]/15 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.9),rgba(255,255,255,0.3)_48%,transparent)]"
          aria-hidden="true"
        />

        {/* ANTES: barredora convencional */}
        <LazyMount className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Sweeper variant="conventional" className="absolute inset-0 h-full w-full" />
        </LazyMount>

        {/* DESPUÉS: barredora VELIA (se revela con el deslizador) */}
        <LazyMount
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 0 0 ${pos}%)`, WebkitClipPath: `inset(0 0 0 ${pos}%)` }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-velia/[0.04] via-transparent to-velia/[0.10]" />
          <Sweeper variant="autonomous" className="absolute inset-0 h-full w-full" />

          {/* Marcadores numerados sobre la unidad autónoma */}
          {MARKERS.map((marker) => (
            <span
              key={marker.n}
              className="absolute hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-panel font-mono text-[10px] font-medium text-white shadow-[0_6px_16px_rgba(16,17,20,0.35)] ring-2 ring-white sm:inline-flex"
              style={{ left: marker.left, top: marker.top }}
            >
              {marker.n}
            </span>
          ))}
        </LazyMount>

        {/* Etiquetas de estado */}
        <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-start justify-between gap-2 sm:inset-x-6 sm:top-6">
          <span
            className={`inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface/95 px-4 py-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink shadow-sm transition-opacity duration-300 ${
              pos < 22 ? 'opacity-40' : 'opacity-100'
            }`}
          >
            Convencional
          </span>
          <span
            className={`inline-flex items-center gap-2 rounded-full bg-panel px-4 py-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-white shadow-sm transition-opacity duration-300 ${
              pos > 80 ? 'opacity-40' : 'opacity-100'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-velia-400" aria-hidden="true" />
            VELIA · Autónomo
          </span>
        </div>

        {/* Divisor y control */}
        <div
          className="absolute inset-y-0 z-20 w-px bg-white shadow-[0_0_0_1px_rgba(16,17,20,0.08)]"
          style={{ left: `${pos}%` }}
        >
          <div
            className="absolute inset-y-0 -left-[2px] w-[5px] bg-gradient-to-b from-transparent via-velia/70 to-transparent opacity-80"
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
            className="absolute left-1/2 top-1/2 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-white bg-velia text-white shadow-[0_12px_28px_-8px_rgba(20,21,24,0.65)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
          >
            <ChevronsLeftRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Leyenda inferior */}
      <div className="flex flex-col gap-3.5 border-t border-ink/10 bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          {MARKERS.map((marker) => (
            <li key={marker.n} className="flex items-center gap-2 text-[13px] text-graphite">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-panel font-mono text-[10px] font-medium leading-none text-white">
                {marker.n}
              </span>
              {marker.label}
            </li>
          ))}
        </ul>
        {reduce ? (
          <p className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-graphite">
            <ChevronsLeftRight className="h-3.5 w-3.5 text-velia-600" aria-hidden="true" />
            Desliza o usa las flechas para comparar
          </p>
        ) : (
          <m.p
            className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-graphite"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronsLeftRight className="h-3.5 w-3.5 text-velia-600" aria-hidden="true" />
            Desliza para comparar
          </m.p>
        )}
      </div>
    </div>
  )
}

export default function Transformation() {
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-surface py-20 text-ink sm:py-28 lg:py-32">
      <Contours className="pointer-events-none absolute -left-56 bottom-0 hidden h-[860px] w-[860px] text-ink/[0.06] lg:block" />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            label="Cómo funciona"
            title={
              <>
                La misma máquina.
                <br />
                <span className="serif-accent text-velia-600">Una nueva forma de trabajar.</span>
              </>
            }
          />
          <Reveal delay={0.15} className="max-w-md lg:pb-2">
            <p className="text-[17px] leading-[1.6] text-graphite sm:text-[18.5px]">
              Nuestro modelo se apoya en el vehículo que ya tienes. Lo equipamos con tecnología autónoma y lo
              preparamos para trabajar de una forma completamente nueva.
            </p>
          </Reveal>
        </div>

        <Reveal y={40} className="mt-12 lg:mt-16">
          <CompareSlider />
        </Reveal>

        {/* Fases del proceso */}
        <div className="mt-16 lg:mt-24">
          <Reveal>
            <p className="eyebrow text-graphite">
              <span className="eyebrow-dot" aria-hidden="true" />
              El proceso, en cuatro fases
            </p>
          </Reveal>

          <Stagger className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {phases.map((phase) => (
              <StaggerItem
                key={phase.index}
                className="group border-t-2 border-ink/15 pt-5 transition-colors duration-500 hover:border-velia"
              >
                <div className="flex items-end justify-between gap-3">
                  <span className="font-serif text-[clamp(3.4rem,5vw,4.6rem)] italic leading-[0.68] text-velia-600">
                    {phase.index}
                  </span>
                  <span className="pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-graphite">
                    Fase {phase.index}
                  </span>
                </div>
                <h3 className="mt-7 text-[21px] font-black uppercase leading-[1.02] tracking-[-0.03em] text-ink">
                  {phase.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-graphite/80">{phase.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
