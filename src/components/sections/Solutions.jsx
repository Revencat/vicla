import { useCallback, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, CircleAlert, Cpu, RefreshCw, ShieldCheck, Wifi } from 'lucide-react'
import Sweeper from '../Sweeper.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Modal from '../ui/Modal.jsx'
import LazyMount from '../ui/LazyMount.jsx'
import Contours from '../ui/Contours.jsx'
import { ButtonLink, Button } from '../ui/Button.jsx'
import { FleetMap } from '../platform/FleetDashboard.jsx'
import { solutions } from '../../data/content.js'

/* ------------------------------------------------------------------ */
/*  Visuales por solución                                             */
/* ------------------------------------------------------------------ */

function Panel({ children, className = '' }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[36px] border border-white/10 bg-panel shadow-[0_40px_80px_-40px_rgba(11,13,17,0.6)] sm:rounded-[40px] ${className}`}
    >
      {children}
    </div>
  )
}

function AdaptationVisual() {
  const chips = ['LiDAR 360°', 'Visión artificial', 'Unidad de cómputo', 'Actuadores']
  return (
    <Panel className="aspect-[16/11] sm:aspect-[16/10]">
      <Contours className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.07]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(80%_65%_at_55%_70%,rgba(43,107,255,0.24),transparent_65%)]"
      />

      <div className="relative flex flex-wrap items-center gap-2 px-5 pt-5 sm:px-8 sm:pt-7">
        <span className="mr-auto inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/55">
          <span className="h-1.5 w-1.5 rounded-full bg-velia-400" />
          Retrofit sobre vehículo existente
        </span>
        {chips.map((chip) => (
          <span
            key={chip}
            className="hidden rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/60 sm:inline-block"
          >
            {chip}
          </span>
        ))}
      </div>

      <LazyMount
        className="absolute inset-x-0 bottom-[-2%] mx-auto w-[104%] max-w-none -translate-x-[2%] sm:bottom-[2%] sm:w-[94%] sm:translate-x-0"
        fallback={<div className="aspect-[2/1] w-full" />}
      >
        <Sweeper
          variant="autonomous"
          perception
          className="block h-auto w-full transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
        />
      </LazyMount>
    </Panel>
  )
}

function SupervisionVisual() {
  return (
    <Panel className="aspect-[16/11] p-3 sm:aspect-[16/10] sm:p-5">
      {/* `dark` fija la paleta oscura del mapa: este panel es siempre oscuro */}
      <div className="dark relative h-full overflow-hidden rounded-[24px] bg-[#0C0F12]">
        <LazyMount className="absolute inset-0">
          <FleetMap />
        </LazyMount>
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-[#0B0E11]/90 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-white/80">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7FB0FF] opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#7FB0FF]" />
          </span>
          Supervisión en tiempo real
        </div>
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0B0E11]/90 px-4 py-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">Estado de la flota</p>
            <p className="mt-1 text-[14px] font-bold text-white">3 vehículos · 2 rutas activas</p>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            {['V-01', 'V-02', 'V-03'].map((id) => (
              <span
                key={id}
                className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 font-mono text-[10.5px] text-white/70"
              >
                {id}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  )
}

const DIAGNOSTICS = [
  { label: 'LiDAR principal', value: 98, icon: RefreshCw },
  { label: 'Cámaras de navegación', value: 96, icon: Cpu },
  { label: 'Conectividad 4G / 5G', value: 100, icon: Wifi },
]

function MaintenanceVisual() {
  return (
    <Panel className="p-6 sm:p-8">
      <Contours className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.07]" />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(43,107,255,0.26),rgba(43,107,255,0.08)_50%,transparent)]"
      />
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">Diagnóstico remoto</p>
            <p className="mt-2 text-[21px] font-black uppercase tracking-[-0.02em] text-white">
              V-01 · Unidad 01
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-velia-400/30 bg-velia/15 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-velia-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Sistema operativo
          </span>
        </div>

        <div className="mt-7 space-y-4 sm:mt-9">
          {DIAGNOSTICS.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label}>
                <div className="flex items-center justify-between text-[14px]">
                  <span className="flex items-center gap-2.5 text-white/75">
                    <Icon className="h-4 w-4 text-white/40" aria-hidden="true" strokeWidth={1.8} />
                    {item.label}
                  </span>
                  <span className="font-mono text-[12px] tabular-nums text-white/65">{item.value}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <div className="h-full rounded-full bg-velia" style={{ width: `${item.value}%` }} />
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-velia/15 text-velia-400">
              <CircleAlert className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="text-[13px] font-bold text-white">Mantenimiento preventivo programado</p>
              <p className="mt-1 text-[12px] text-white/45">Revisión de sensores · próximas 2 semanas</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-white/70">
              <Check className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="text-[13px] font-bold text-white">Software actualizado</p>
              <p className="mt-1 text-[12px] text-white/45">Versión 2.4 · hace 2 días</p>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  )
}

const VISUALS = {
  adaptacion: AdaptationVisual,
  supervision: SupervisionVisual,
  mantenimiento: MaintenanceVisual,
}

/* ------------------------------------------------------------------ */
/*  Sección                                                           */
/* ------------------------------------------------------------------ */

export default function Solutions() {
  const [openIndex, setOpenIndex] = useState(null)
  const current = openIndex === null ? null : solutions[openIndex]
  const close = useCallback(() => setOpenIndex(null), [])

  return (
    <section id="soluciones" className="relative overflow-hidden bg-mist py-20 text-ink sm:py-28 lg:py-32">
      <Contours className="pointer-events-none absolute -right-40 top-24 hidden h-[900px] w-[900px] text-ink/[0.06] lg:block" />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            label="Soluciones"
            title={
              <>
                Soluciones para cada etapa
                <br />
                <span className="serif-accent text-velia-600">del ciclo de vida del vehículo.</span>
              </>
            }
          />
          <Reveal delay={0.15} className="max-w-md lg:pb-2">
            <p className="text-[17px] leading-[1.6] text-graphite sm:text-[18.5px]">
              Desde la adaptación de la barredora hasta su supervisión y mantenimiento, acompañamos al
              vehículo y al servicio municipal en todo el proceso.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-20 sm:mt-16 lg:mt-24 lg:gap-32">
          {solutions.map((solution, index) => {
            const Visual = VISUALS[solution.id]
            const reversed = index % 2 === 1
            return (
              <article key={solution.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                <Reveal
                  y={44}
                  className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <Visual />
                </Reveal>

                <div className={`relative lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <Reveal delay={0.08} className="relative">
                    <div className="relative flex items-end justify-between gap-6 border-b border-ink/15 pb-4">
                      <p className="eyebrow text-graphite">
                        <span className="eyebrow-dot" aria-hidden="true" />
                        Solución {solution.index} <span className="text-graphite/50">/ 03</span>
                      </p>
                      <span
                        aria-hidden="true"
                        className="font-serif text-[clamp(2.8rem,4vw,3.8rem)] italic leading-[0.65] text-velia-600"
                      >
                        {solution.index}
                      </span>
                    </div>
                    <h3 className="relative mt-6 text-[clamp(2.2rem,3.6vw,3.4rem)] font-black uppercase leading-[0.88] tracking-[-0.045em] text-ink">
                      {solution.title}
                    </h3>
                    <p className="relative mt-5 text-[17px] leading-[1.6] text-graphite sm:text-[18px]">
                      {solution.description}
                    </p>

                    <ul className="relative mt-7 space-y-3">
                      {solution.bullets.slice(0, 3).map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 text-[16px] leading-snug text-ink/80">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-velia text-white">
                            <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <Button
                      variant="outline-dark"
                      icon={ArrowRight}
                      className="mt-8"
                      onClick={() => setOpenIndex(index)}
                      aria-haspopup="dialog"
                    >
                      Conocer más
                    </Button>
                  </Reveal>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Detalle de la solución */}
      <Modal open={openIndex !== null} onClose={close} labelledBy="solution-modal-title">
        {current && (
          <div>
            <p className="eyebrow pr-14 text-graphite">
              <span className="eyebrow-dot" aria-hidden="true" />
              Solución {current.index} / 03
            </p>
            <h3
              id="solution-modal-title"
              className="mt-5 text-[clamp(1.85rem,4vw,2.6rem)] font-black uppercase leading-[0.95] tracking-[-0.04em] text-ink"
            >
              {current.title}
            </h3>
            <p className="mt-6 text-lg font-bold leading-relaxed text-ink sm:text-xl">{current.description}</p>
            <p className="mt-4 text-[16px] leading-relaxed text-graphite/80">{current.detail}</p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {current.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-mist px-4 py-3.5 text-[15px] leading-snug text-ink/80"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-velia text-white">
                    <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 border-t border-ink/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[14px] text-graphite">¿Quieres saber cómo encaja en tu flota?</p>
              <ButtonLink href="#contacto" variant="primary" icon={ArrowUpRight} onClick={close}>
                Hablemos de tu proyecto
              </ButtonLink>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
