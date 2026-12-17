import { useCallback, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx'
import Modal from '../ui/Modal.jsx'
import { ButtonLink } from '../ui/Button.jsx'
import { techIcons } from '../ui/TechIcons.jsx'
import { technologies } from '../../data/content.js'

export default function Technology() {
  const [openIndex, setOpenIndex] = useState(null)
  const current = openIndex === null ? null : technologies[openIndex]
  const close = useCallback(() => setOpenIndex(null), [])
  const goTo = (delta) =>
    setOpenIndex((index) => (index + delta + technologies.length) % technologies.length)

  return (
    <section id="tecnologia" className="relative overflow-hidden bg-mist py-16 sm:py-24 lg:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-blueprint opacity-80 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full bg-velia/10 blur-3xl"
      />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            label="Nuestra tecnología"
            title={
              <>
                Seis capacidades.
                <br />
                <span className="text-graphite/45">Un mismo sistema inteligente.</span>
              </>
            }
          />
          <Reveal delay={0.15} className="max-w-md lg:pb-2">
            <p className="text-[17px] leading-relaxed text-graphite/70">
              Combinamos percepción, inteligencia y conectividad para que el vehículo entienda su entorno y
              opere de forma autónoma y supervisada. Pulsa en cada tarjeta para ampliar la información.
            </p>
          </Reveal>
        </div>

        {/* Arquitectura del sistema: percibir → decidir → actuar */}
        <Reveal delay={0.1} className="mt-12 lg:mt-14">
          <div className="overflow-hidden rounded-2xl border border-ink/[0.08] bg-surface/85 backdrop-blur">
            <ol className="grid divide-y divide-ink/[0.07] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {[
                ['01', 'Percibir', 'LiDAR, cámaras y posicionamiento'],
                ['02', 'Decidir', 'Inteligencia artificial y planificación'],
                ['03', 'Actuar', 'Dirección, freno y sistema de cepillos'],
              ].map(([step, title, text]) => (
                <li key={step} className="flex items-start gap-3 px-5 py-4 sm:gap-4 sm:px-6">
                  <span className="mt-[3px] shrink-0 font-mono text-[11px] leading-none tracking-[0.18em] text-velia-700">
                    {step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold leading-snug tracking-[-0.01em] text-ink">{title}</p>
                    <p className="mt-1 text-[13px] leading-snug text-graphite/60">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Stagger className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" stagger={0.08}>
          {technologies.map((tech, index) => {
            const Icon = techIcons[tech.id]
            return (
              <StaggerItem key={tech.id} className="h-full">
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-haspopup="dialog"
                  aria-label={`${tech.title}. Ampliar información`}
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-[24px] border border-ink/[0.08] bg-surface p-6 text-left shadow-[0_1px_2px_rgba(16,17,20,0.04)] transition-all duration-500 ease-smooth hover:-translate-y-1.5 hover:border-velia/45 hover:shadow-card-hover focus-visible:-translate-y-1.5 sm:p-7"
                >
                  {/* Resplandor al pasar el cursor */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-velia/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  {/* Trama técnica tenue en la esquina */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-bl-[40px] bg-blueprint opacity-70 [mask-image:radial-gradient(closest-side,black,transparent)]"
                  />

                  <span className="relative flex items-start justify-between">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-ink ring-1 ring-inset ring-ink/[0.04] transition-all duration-500 ease-smooth group-hover:bg-panel group-hover:text-white group-hover:ring-panel">
                      <Icon className="h-8 w-8 transition-transform duration-500 ease-smooth group-hover:scale-110" />
                    </span>
                    <span className="flex flex-col items-end gap-2">
                      <span className="font-mono text-[11px] tracking-[0.2em] text-graphite/40 transition-colors duration-300 group-hover:text-velia-700">
                        {tech.index} <span className="text-graphite/25">/ 06</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px w-6 bg-ink/15 transition-all duration-500 ease-smooth group-hover:w-10 group-hover:bg-velia"
                      />
                    </span>
                  </span>

                  <h3 className="relative mt-7 text-[1.35rem] font-bold leading-tight tracking-[-0.025em] text-ink">
                    {tech.title}
                  </h3>
                  <p className="relative mt-3 flex-1 text-[15px] leading-relaxed text-graphite/70">
                    {tech.description}
                  </p>

                  <span className="relative mt-7 flex items-center justify-between border-t border-ink/[0.07] pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite/55 transition-colors duration-300 group-hover:text-ink">
                      Ampliar información
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink transition-all duration-500 ease-smooth group-hover:border-velia group-hover:bg-velia group-hover:text-white">
                      <Plus
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-500 ease-smooth group-hover:rotate-90"
                      />
                    </span>
                  </span>

                  {/* Línea inferior animada */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-velia transition-transform duration-500 ease-smooth group-hover:scale-x-100"
                  />
                </button>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>

      {/* Detalle ampliado */}
      <Modal open={openIndex !== null} onClose={close} labelledBy="tech-modal-title">
        {current && (
          <div>
            <div className="flex items-center gap-4 pr-14">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-panel text-white">
                {(() => {
                  const Icon = techIcons[current.id]
                  return <Icon className="h-8 w-8" />
                })()}
              </span>
              <div>
                <p className="eyebrow text-graphite/55">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  Tecnología {current.index} / 06
                </p>
                <h3
                  id="tech-modal-title"
                  className="mt-2 text-2xl font-bold tracking-[-0.03em] text-ink sm:text-[2rem]"
                >
                  {current.title}
                </h3>
              </div>
            </div>

            <p className="mt-8 text-lg font-medium leading-relaxed text-ink sm:text-xl">{current.description}</p>
            <p className="mt-4 text-[16px] leading-relaxed text-graphite/70">{current.detail}</p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {current.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 rounded-2xl bg-mist px-4 py-3.5 text-[15px] leading-snug text-graphite"
                >
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-velia" />
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col-reverse gap-3 border-t border-ink/[0.08] pt-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goTo(-1)}
                  aria-label="Tecnología anterior"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink transition-colors hover:border-ink/30 hover:bg-mist"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  aria-label="Siguiente tecnología"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink transition-colors hover:border-ink/30 hover:bg-mist"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.18em] text-graphite/50">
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
