import { useCallback, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, CircleAlert, Cpu, RefreshCw, ShieldCheck, Wifi } from 'lucide-react'
import Sweeper from '../Sweeper.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { CornerTicks } from '../ui/Decor.jsx'
import { Reveal } from '../ui/Reveal.jsx'
import Modal from '../ui/Modal.jsx'
import { ButtonLink, Button } from '../ui/Button.jsx'
import { FleetMap } from '../platform/FleetDashboard.jsx'
import { solutions } from '../../data/content.js'

/* ------------------------------------------------------------------ */
/*  Visuales por solución                                             */
/* ------------------------------------------------------------------ */

function Panel({ children, className = '' }) {
  return (
    <div
      className={`grain relative overflow-hidden rounded-[28px] border border-white/[0.06] bg-[#0C0F12] shadow-[0_50px_90px_-45px_rgba(16,17,20,0.6)] sm:rounded-[36px] ${className}`}
    >
      {children}
      <CornerTicks tone="light" inset="inset-3.5 sm:inset-4" />
    </div>
  )
}

function AdaptationVisual() {
  const chips = ['LiDAR 360°', 'Visión artificial', 'Unidad de cómputo', 'Actuadores']
  return (
    <Panel className="aspect-[16/11] sm:aspect-[16/10]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(80%_65%_at_55%_70%,rgba(43,107,255,0.22),transparent_65%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-blueprint-light opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_50%,black,transparent)]" />

      <div className="relative flex flex-wrap items-center gap-2 px-5 pt-5 sm:px-7 sm:pt-7">
        <span className="mr-auto inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
          <span className="h-1.5 w-1.5 rounded-full bg-velia" />
          Retrofit sobre vehículo existente
        </span>
        {chips.map((chip) => (
          <span
            key={chip}
            className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/65 backdrop-blur sm:inline-block"
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-[-2%] mx-auto w-[104%] max-w-none -translate-x-[2%] sm:bottom-[2%] sm:w-[94%] sm:translate-x-0">
        <Sweeper variant="autonomous" perception className="h-auto w-full" />
      </div>
    </Panel>
  )
}

function SupervisionVisual() {
  return (
    <Panel className="aspect-[16/11] p-3 sm:aspect-[16/10] sm:p-5">
      <div className="relative h-full overflow-hidden rounded-[20px] border border-white/[0.07]">
        <FleetMap />
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#0B0E11]/85 px-3 py-1.5 text-[11px] text-white/80 backdrop-blur">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6EA8FF] opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#6EA8FF]" />
          </span>
          Supervisión en tiempo real
        </div>
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0B0E11]/85 px-4 py-3 backdrop-blur">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">Estado de la flota</p>
            <p className="text-[13px] font-bold text-white">3 vehículos · 2 rutas activas</p>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            {['V-01', 'V-02', 'V-03'].map((id) => (
              <span
                key={id}
                className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] text-white/70"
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
    <Panel className="p-5 sm:p-7">
      <div aria-hidden="true" className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-velia/20 blur-3xl" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Diagnóstico remoto</p>
            <p className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">V-01 · Unidad 01</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-velia/30 bg-velia/10 px-3 py-1.5 text-[11px] font-medium text-velia-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Sistema operativo
          </span>
        </div>

        <div className="mt-6 space-y-4 sm:mt-8">
          {DIAGNOSTICS.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label}>
                <div className="flex items-center justify-between text-[13px]">
                  <span className="flex items-center gap-2.5 text-white/75">
                    <Icon className="h-4 w-4 text-white/40" aria-hidden="true" strokeWidth={1.8} />
                    {item.label}
                  </span>
                  <span className="font-mono text-[12px] text-white/70">{item.value}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <div className="h-full rounded-full bg-gradient-to-r from-velia to-velia-400" style={{ width: `${item.value}%` }} />
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-auto flex flex-col gap-2.5 pt-5 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-velia/15 text-velia-400">
              <CircleAlert className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="text-[12.5px] font-medium text-white">Mantenimiento preventivo programado</p>
              <p className="text-[11px] text-white/45">Revisión de sensores · próximas 2 semanas</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-white/70">
              <Check className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="text-[12.5px] font-medium text-white">Software actualizado</p>
              <p className="text-[11px] text-white/45">Versión 2.4 · hace 2 días</p>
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
    <section id="soluciones" className="relative overflow-hidden bg-surface py-16 sm:py-24 lg:py-40">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            label="Soluciones"
            title={
              <>
                Soluciones para cada etapa
                <br />
                <span className="text-graphite/45">del ciclo de vida del vehículo.</span>
              </>
            }
          />
          <Reveal delay={0.15} className="max-w-md lg:pb-2">
            <p className="text-[17px] leading-relaxed text-graphite/70">
              Desde la adaptación de la barredora hasta su supervisión y mantenimiento, acompañamos al
              vehículo y al servicio municipal en todo el proceso.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-col gap-14 sm:mt-16 lg:mt-24 lg:gap-28">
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
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-2 -top-14 hidden select-none font-sans text-[8rem] font-black leading-none tracking-[-0.07em] text-ink/[0.05] lg:block"
                    >
                      {solution.index}
                    </span>
                    <p className="eyebrow relative text-graphite/55">
                      <span className="eyebrow-dot" aria-hidden="true" />
                      Solución {solution.index} <span className="text-graphite/35">/ 03</span>
                    </p>
                    <h3 className="relative mt-5 text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.035em] text-ink">
                      {solution.title}
                    </h3>
                    <p className="relative mt-5 text-[17px] leading-relaxed text-graphite/75 sm:text-lg">
                      {solution.description}
                    </p>

                    <ul className="relative mt-7 space-y-3">
                      {solution.bullets.slice(0, 3).map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 text-[15px] leading-snug text-graphite/80">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-velia/10 text-velia-700">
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
            <p className="eyebrow pr-14 text-graphite/55">
              <span className="eyebrow-dot" aria-hidden="true" />
              Solución {current.index} / 03
            </p>
            <h3
              id="solution-modal-title"
              className="mt-5 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.035em] text-ink"
            >
              {current.title}
            </h3>
            <p className="mt-6 text-lg font-medium leading-relaxed text-ink sm:text-xl">{current.description}</p>
            <p className="mt-4 text-[16px] leading-relaxed text-graphite/70">{current.detail}</p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {current.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 rounded-2xl bg-mist px-4 py-3.5 text-[15px] leading-snug text-graphite"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-velia/15 text-velia-600">
                    <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 border-t border-ink/[0.08] pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[14px] text-graphite/60">¿Quieres saber cómo encaja en tu flota?</p>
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
