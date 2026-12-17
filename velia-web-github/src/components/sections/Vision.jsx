import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Sweeper from '../Sweeper.jsx'
import { VeliaMark } from '../Logo.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { CornerTicks } from '../ui/Decor.jsx'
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
    <section id="empresa" className="relative overflow-x-clip bg-surface py-16 sm:py-24 lg:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint [mask-image:radial-gradient(70%_55%_at_85%_20%,black,transparent)]"
      />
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
                  <span className="text-graphite/45">Necesitas una nueva tecnología.</span>
                </>
              }
            />

            <div className="mt-8 max-w-xl space-y-5 text-[17px] leading-relaxed text-graphite/75 sm:text-lg">
              <Reveal delay={0.1}>
                <p>
                  En VELIA creemos que el futuro de las ciudades pasa por{' '}
                  <strong className="font-medium text-ink">modernizar los recursos que ya existen</strong>.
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
            <Reveal delay={0.14} className="mt-10">
              <p className="eyebrow text-graphite/55">
                <span className="eyebrow-dot" aria-hidden="true" />
                El nombre lo dice todo
              </p>
              <div className="mt-4 overflow-hidden rounded-2xl border border-ink/10 bg-mist/60">
                <div className="grid grid-cols-3 divide-x divide-ink/10">
                  {NAME_PARTS.map((part) => (
                    <div key={part.letters} className="px-4 py-5 sm:px-5">
                      <span className="block text-[1.9rem] font-black leading-none tracking-[-0.04em] text-ink sm:text-[2.2rem]">
                        {part.letters}
                      </span>
                      <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-velia-700">
                        {part.word}
                      </span>
                      <span className="mt-1.5 hidden text-[12.5px] leading-snug text-graphite/60 sm:block">
                        {part.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Tres ideas clave */}
            <Stagger className="mt-10 border-t border-ink/10" stagger={0.1}>
              {visionPillars.map((pillar) => (
                <StaggerItem
                  key={pillar.index}
                  className="group grid grid-cols-[auto_1fr] gap-x-5 border-b border-ink/10 py-5 transition-colors duration-300 hover:bg-mist/70 sm:gap-x-8 sm:py-6"
                >
                  <span className="font-mono text-xs tracking-[0.18em] text-velia-600">{pillar.index}</span>
                  <div>
                    <h3 className="flex items-center gap-3 text-lg font-bold tracking-[-0.02em] text-ink sm:text-xl">
                      {pillar.title}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 -translate-x-1 text-velia opacity-0 transition-all duration-300 ease-smooth group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </h3>
                    <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-graphite/70">{pillar.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            {/* Valores */}
            <Reveal delay={0.1} className="mt-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5">
                <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.2em] text-graphite/50">
                  Nuestros valores
                </span>
                {VALUES.map((value) => (
                  <span
                    key={value}
                    className="rounded-full border border-ink/10 bg-surface px-3 py-1.5 text-[12.5px] font-medium text-graphite/80"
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
            <motion.div style={reduce ? undefined : { y }} className="relative">
              <Reveal y={40}>
                <div className="grain relative overflow-hidden rounded-[32px] border border-white/[0.06] bg-[#0C0F12] text-white shadow-[0_50px_90px_-45px_rgba(16,17,20,0.6)] sm:rounded-[36px]">
                  <div
                    className="absolute inset-0 bg-[radial-gradient(80%_65%_at_55%_70%,rgba(43,107,255,0.24),transparent_65%)]"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-blueprint-light opacity-60 [mask-image:radial-gradient(75%_65%_at_50%_45%,black,transparent)]"
                    aria-hidden="true"
                  />
                  <CornerTicks tone="light" inset="inset-4 sm:inset-5" />

                  {/* Etiqueta superior */}
                  <div className="relative flex items-center justify-between gap-4 px-6 pt-6 sm:px-8 sm:pt-8">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-velia" aria-hidden="true" />
                      Unidad autónoma · Retrofit VELIA
                    </span>
                    <VeliaMark className="h-9 w-9 text-white/85" />
                  </div>

                  <div className="relative mt-4 px-1 pt-1 sm:mt-6">
                    <Sweeper variant="autonomous" perception className="h-auto w-full" />
                  </div>

                  {/* Línea base técnica */}
                  <div className="relative mx-6 mb-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 sm:mx-8 sm:mb-8">
                    <span>Chasis original</span>
                    <span className="mx-4 h-px flex-1 bg-white/12" aria-hidden="true" />
                    <span>Sistema VELIA</span>
                  </div>
                </div>
              </Reveal>

              {/* Tarjeta flotante */}
              <Reveal
                delay={0.2}
                y={24}
                className="relative z-10 mx-auto -mt-10 w-[88%] sm:absolute sm:-bottom-10 sm:-left-6 sm:mx-0 sm:mt-0 sm:w-[290px] lg:-left-10"
              >
                <div className="flex items-center gap-4 rounded-2xl border border-ink/[0.06] bg-surface p-4 shadow-[0_30px_60px_-25px_rgba(16,17,20,0.45)] sm:p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-panel font-mono text-[10px] uppercase tracking-wider text-velia-400">
                    01→02
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite/50">
                      Retrofit tecnológico
                    </p>
                    <p className="mt-1 text-[15px] font-medium leading-snug text-ink">
                      Convencional <span className="text-velia-600">→</span> Autónomo
                    </p>
                  </div>
                </div>
              </Reveal>
            </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
