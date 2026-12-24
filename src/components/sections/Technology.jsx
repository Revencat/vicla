import { useCallback, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx'
import Modal from '../ui/Modal.jsx'
import { ButtonLink } from '../ui/Button.jsx'
import Contours from '../ui/Contours.jsx'
import ImpactMarquee from '../ui/ImpactMarquee.jsx'
import { techIcons } from '../ui/TechIcons.jsx'
import { technologies } from '../../data/content.js'

const ARCHITECTURE = [
  ['01', 'Percibir', 'LiDAR, cámaras y posicionamiento'],
  ['02', 'Decidir', 'Inteligencia artificial y planificación'],
  ['03', 'Actuar', 'Dirección, freno y sistema de cepillos'],
]

export default function Technology() {
  const [openIndex, setOpenIndex] = useState(null)
  const current = openIndex === null ? null : technologies[openIndex]
  const close = useCallback(() => setOpenIndex(null), [])
  const goTo = (delta) =>
    setOpenIndex((index) => (index + delta + technologies.length) % technologies.length)

  return (
    <section
      id="tecnologia"
      className="relative overflow-hidden bg-mist py-20 text-ink dark:bg-panel dark:text-white sm:py-28 lg:py-32"
    >
      <Contours className="pointer-events-none absolute inset-0 h-full w-full text-ink/[0.06] dark:text-white/[0.07]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_82%_8%,rgba(43,107,255,0.10),transparent_65%)] dark:bg-[radial-gradient(60%_45%_at_82%_8%,rgba(43,107,255,0.20),transparent_65%)]"
      />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            label="Nuestra tecnología"
            tone="auto"
            title={
              <>
                Seis capacidades.
                <br />
                <span className="serif-accent text-velia-600 dark:text-velia-400">
                  Un mismo sistema inteligente.
                </span>
              </>
            }
          />
          <Reveal delay={0.15} className="max-w-md lg:pb-2">
            <p className="text-[17px] leading-[1.6] text-graphite dark:text-white/65 sm:text-[18.5px]">
              Combinamos percepción, inteligencia y conectividad para que el vehículo entienda su entorno y
              opere de forma autónoma y supervisada. Pulsa en cada tarjeta para ampliar la información.
            </p>
          </Reveal>
        </div>

        {/* Arquitectura del sistema: percibir → decidir → actuar */}
        <Reveal delay={0.1} className="mt-12 lg:mt-16">
          <div className="overflow-hidden rounded-[28px] border border-ink/10 bg-surface/85 dark:border-white/10 dark:bg-white/[0.045]">
            <ol className="grid divide-y divide-ink/10 dark:divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {ARCHITECTURE.map(([step, title, text]) => (
                <li key={step} className="flex items-center gap-4 px-6 py-6 sm:gap-5 sm:px-8 sm:py-7">
                  <span className="shrink-0 font-serif text-[2.4rem] italic leading-[0.75] text-velia-600 dark:text-velia-400">
                    {step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[17px] font-black uppercase leading-snug tracking-[-0.01em] text-ink dark:text-white">
                      {title}
                    </p>
                    <p className="mt-1 text-[14px] leading-snug text-graphite dark:text-white/55">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Stagger className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-5 lg:grid-cols-3 lg:gap-5" stagger={0.08}>
          {technologies.map((tech, index) => {
            const Icon = techIcons[tech.id]
            return (
              <StaggerItem key={tech.id} className="h-full">
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-haspopup="dialog"
                  aria-label={`${tech.title}. Ampliar información`}
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-[32px] border border-ink/10 bg-surface p-7 text-left transition-[transform,border-color,background-color,box-shadow] duration-500 ease-smooth hover:-translate-y-1.5 hover:border-velia hover:bg-velia hover:shadow-[0_34px_60px_-30px_rgba(43,107,255,0.55)] focus-visible:-translate-y-1.5 dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-velia dark:hover:bg-velia dark:hover:shadow-[0_34px_60px_-30px_rgba(43,107,255,0.45)] sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-8 -right-3 font-serif text-[7.5rem] italic leading-none text-ink/[0.06] transition-colors duration-500 group-hover:text-white/15 dark:text-white/[0.05] dark:group-hover:text-white/15"
                  >
                    {tech.index}
                  </span>

                  <span className="relative flex items-start justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-velia-600 shadow-[0_10px_24px_-18px_rgba(20,21,24,0.45)] transition-colors duration-500 ease-smooth group-hover:bg-white group-hover:text-velia dark:bg-white/[0.06] dark:text-velia-400 dark:shadow-none">
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className="rounded-full border border-ink/10 px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-[0.12em] text-graphite transition-colors duration-500 group-hover:border-white/25 group-hover:text-white/75 dark:border-white/10 dark:text-white/40">
                      {tech.index} / 06
                    </span>
                  </span>

                  <h3 className="relative mt-7 text-[1.35rem] font-black uppercase leading-[1.02] tracking-[-0.025em] text-ink transition-colors duration-500 group-hover:text-white dark:text-white">
                    {tech.title}
                  </h3>
                  <p className="relative mt-3 flex-1 text-[15.5px] leading-relaxed text-graphite transition-colors duration-500 group-hover:text-white/80 dark:text-white/60 dark:group-hover:text-white/80">
                    {tech.description}
                  </p>

                  <span className="relative mt-8 flex items-center justify-between border-t border-ink/10 pt-5 transition-colors duration-500 group-hover:border-white/25 dark:border-white/10">
                    <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-velia-600 transition-colors duration-500 group-hover:text-white dark:text-velia-400">
                      Ampliar información
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-velia dark:border-white/15 dark:text-white">
                      <Plus
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-500 ease-smooth group-hover:rotate-90"
                      />
                    </span>
                  </span>
                </button>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>

      {/* Bisagra editorial: las cuatro acciones del sistema */}
      <div className="relative mt-20 lg:mt-28">
        <ImpactMarquee items={['Percibir', 'Decidir', 'Actuar', 'Supervisar']} tone="ink" speed={42} />
      </div>

      {/* Detalle ampliado */}
      <Modal open={openIndex !== null} onClose={close} labelledBy="tech-modal-title">
        {current && (
          <div>
            <div className="flex items-center gap-4 pr-14">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-surface">
                {(() => {
                  const Icon = techIcons[current.id]
                  return <Icon className="h-8 w-8" />
                })()}
              </span>
              <div>
                <p className="eyebrow text-graphite">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  Tecnología {current.index} / 06
                </p>
                <h3
                  id="tech-modal-title"
                  className="mt-2 text-2xl font-black uppercase leading-[0.98] tracking-[-0.03em] text-ink sm:text-[2rem]"
                >
                  {current.title}
                </h3>
              </div>
            </div>

            <p className="mt-8 text-lg font-bold leading-relaxed text-ink sm:text-xl">{current.description}</p>
            <p className="mt-4 text-[16px] leading-relaxed text-graphite/80">{current.detail}</p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {current.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-mist px-4 py-3.5 text-[15px] leading-snug text-ink/80"
                >
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-velia" />
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col-reverse gap-3 border-t border-ink/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goTo(-1)}
                  aria-label="Tecnología anterior"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-surface"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  aria-label="Siguiente tecnología"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-surface"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="ml-2 font-mono text-[11px] tracking-[0.14em] text-graphite">
                  {current.index} — 06
                </span>
              </div>
              <ButtonLink href="#contacto" variant="primary" icon={ArrowUpRight} onClick={close}>
                Solicitar información
              </ButtonLink>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
