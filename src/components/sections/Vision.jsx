import { useRef } from 'react'
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Sweeper from '../Sweeper.jsx'
import { VeliaMark } from '../Logo.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import LazyMount from '../ui/LazyMount.jsx'
import Contours from '../ui/Contours.jsx'
import ImpactMarquee from '../ui/ImpactMarquee.jsx'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx'
import { visionPillars } from '../../data/content.js'

const NAME_PARTS = [
  { letters: 'VE', word: 'Velocidad', text: 'Respuesta ágil y recorridos eficientes.' },
  { letters: 'LI', word: 'Limpieza', text: 'Espacios urbanos más cuidados.' },
  { letters: 'A', word: 'Autonomía', text: 'Tecnología que decide y actúa.' },
]

const VALUES = ['Innovación', 'Sostenibilidad', 'Fiabilidad', 'Autonomía', 'Eficiencia']

export default function Vision() {
  const visualRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: visualRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [36, -36])

  return (
    <section id="empresa" className="relative overflow-hidden bg-surface py-20 text-ink sm:py-28 lg:py-32">
      <Contours className="pointer-events-none absolute -right-48 top-0 hidden h-[980px] w-[980px] text-ink/[0.06] lg:block" />

      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          {/* Texto editorial */}
          <div className="lg:col-span-6">
            <SectionHeading
              index="01"
              label="Nuestra visión"
              title={
                <>
                  No necesitas un vehículo nuevo.{' '}
                  <span className="serif-accent text-velia-600">Necesitas una nueva tecnología.</span>
                </>
              }
            />

            <div className="mt-8 max-w-xl space-y-5 text-[17px] leading-[1.6] text-graphite sm:text-[18.5px]">
              <Reveal delay={0.1}>
                <p>
                  En VELIA creemos que el futuro de las ciudades pasa por{' '}
                  <strong className="font-bold text-ink">modernizar los recursos que ya existen</strong>.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <p>
                  Por eso desarrollamos soluciones tecnológicas que permiten transformar vehículos municipales
                  de limpieza convencionales en vehículos autónomos.
                </p>
              </Reveal>
              <Reveal delay={0.22}>
                <p>
                  Nuestro objetivo es integrar inteligencia artificial, sensores y sistemas de navegación
                  avanzada para impulsar una nueva generación de limpieza urbana.
                </p>
              </Reveal>
            </div>

            {/* Origen del nombre: VE · LI · A */}
            <Reveal delay={0.14} className="mt-14">
              <p className="eyebrow text-graphite">
                <span className="eyebrow-dot" aria-hidden="true" />
                El nombre lo dice todo
              </p>
              <div className="mt-6 grid grid-cols-3 border-y-2 border-ink">
                {NAME_PARTS.map((part, index) => (
                  <div
                    key={part.letters}
                    className={`py-7 sm:py-9 ${index > 0 ? 'border-l border-ink/15 pl-4 sm:pl-8' : ''} ${
                      index < NAME_PARTS.length - 1 ? 'pr-4 sm:pr-6' : ''
                    }`}
                  >
                    <span className="block font-serif text-[clamp(3.4rem,7.6vw,6.4rem)] italic leading-[0.72] tracking-[-0.04em] text-velia-600">
                      {part.letters}
                    </span>
                    <span className="mt-5 block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink sm:text-[12px]">
                      {part.word}
                    </span>
                    <span className="mt-1.5 hidden text-[14px] leading-snug text-graphite sm:block">
                      {part.text}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Tres ideas clave */}
            <Stagger className="mt-12 border-t border-ink/15" stagger={0.1}>
              {visionPillars.map((pillar) => (
                <StaggerItem
                  key={pillar.index}
                  className="grid grid-cols-[auto_1fr] gap-x-5 border-b border-ink/15 py-5 sm:gap-x-8 sm:py-6"
                >
                  <span className="pt-0.5 font-mono text-[11px] font-medium tracking-[0.14em] text-velia-600">
                    {pillar.index}
                  </span>
                  <div>
                    <h3 className="text-[19px] font-black uppercase leading-tight tracking-[-0.025em] text-ink sm:text-[21px]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 max-w-md text-[15.5px] leading-relaxed text-graphite/80 sm:text-[16px]">
                      {pillar.text}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            {/* Valores */}
            <Reveal delay={0.1} className="mt-10">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2.5">
                <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
                  Nuestros valores
                </span>
                {VALUES.map((value) => (
                  <span
                    key={value}
                    className="rounded-full border border-ink/15 px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-ink/70"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Composición visual */}
          <div ref={visualRef} className="relative lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <m.div style={reduce ? undefined : { y }} className="relative">
                <Reveal y={40}>
                  <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-panel text-white shadow-[0_40px_80px_-40px_rgba(11,13,17,0.6)] sm:rounded-[40px]">
                    <Contours className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.07]" />
                    <div
                      className="absolute inset-0 bg-[radial-gradient(80%_65%_at_55%_70%,rgba(43,107,255,0.24),transparent_65%)]"
                      aria-hidden="true"
                    />

                    {/* Etiqueta superior */}
                    <div className="relative flex items-center justify-between gap-4 px-6 pt-6 sm:px-8 sm:pt-8">
                      <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/55">
                        <span className="h-1.5 w-1.5 rounded-full bg-velia-400" aria-hidden="true" />
                        Unidad autónoma · Retrofit VELIA
                      </span>
                      <VeliaMark className="h-8 w-8 text-white/80" />
                    </div>

                    <div className="relative mt-4 px-1 pt-1 sm:mt-6">
                      <LazyMount fallback={<div className="aspect-[2/1] w-full" />}>
                        <Sweeper variant="autonomous" perception className="block h-auto w-full" />
                      </LazyMount>
                    </div>

                    {/* Línea base técnica */}
                    <div className="relative mx-6 mb-6 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45 sm:mx-8 sm:mb-8">
                      <span>Chasis original</span>
                      <span className="mx-4 h-px flex-1 bg-white/15" aria-hidden="true" />
                      <span>Sistema VELIA</span>
                    </div>
                  </div>
                </Reveal>

                {/* Tarjeta flotante */}
                <Reveal
                  delay={0.2}
                  y={24}
                  className="relative z-10 mx-auto -mt-10 w-[88%] sm:absolute sm:-bottom-10 sm:-left-6 sm:mx-0 sm:mt-0 sm:w-[292px] lg:-left-10"
                >
                  <div className="flex items-center gap-4 rounded-[24px] border border-ink/10 bg-surface p-4 text-ink shadow-[0_28px_55px_-28px_rgba(20,21,24,0.55)] sm:p-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-velia font-mono text-[11px] font-medium text-white">
                      01→02
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
                        Retrofit tecnológico
                      </p>
                      <p className="mt-1 text-[16px] font-bold leading-snug text-ink">
                        Convencional <span className="text-velia-600">→</span> Autónomo
                      </p>
                    </div>
                  </div>
                </Reveal>
              </m.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bisagra editorial: del vehículo convencional al autónomo */}
      <div className="relative mt-20 lg:mt-28">
        <ImpactMarquee items={['Convencional', 'Autónomo', 'Supervisado']} tone="paper" speed={46} />
      </div>
    </section>
  )
}
