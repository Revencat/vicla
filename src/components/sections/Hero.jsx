import { useRef } from 'react'
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import Sweeper from '../Sweeper.jsx'
import { ButtonLink } from '../ui/Button.jsx'
import { EASE } from '../ui/Reveal.jsx'
import Contours from '../ui/Contours.jsx'
import Marquee from '../ui/Marquee.jsx'
import { VeliaMark } from '../Logo.jsx'

const HEADLINE = [
  ['El', 'futuro', 'de', 'la'],
  ['limpieza', 'urbana'],
  ['es', { text: 'autónomo.', accent: true }],
]

const CAPABILITIES = ['Inteligencia artificial', 'LiDAR', 'Visión artificial', 'GPS alta precisión', '4G / 5G']

const wordVariant = {
  hidden: { y: '118%' },
  show: { y: '0%', transition: { duration: 0.95, ease: EASE } },
}

export default function Hero({ ready = true }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const vehicleY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -56])
  const textOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  const show = ready || reduce

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#0B0D11] text-white"
      aria-label="Presentación de VELIA"
    >
      {/* ------------------------------------------------ Fondo atmosférico */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Contours animated className="absolute inset-0 h-full w-full text-white/[0.09]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_62%,rgba(43,107,255,0.22),transparent_66%)]" />
        {/* Palabra gigante en contorno tras el vehículo */}
        <span className="text-stroke-light absolute inset-x-0 top-[52%] hidden -translate-y-1/2 whitespace-nowrap text-center text-[clamp(8rem,23vw,23rem)] font-black uppercase leading-none tracking-[-0.07em] opacity-50 lg:block">
          VELIA
        </span>
        <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-b from-transparent via-[#0B0D11]/70 to-[#0B0D11]" />
        {/* Etiquetas verticales de registro (solo pantallas grandes) */}
        <span className="absolute left-4 top-1/2 hidden -translate-y-1/2 rotate-180 font-mono text-[10px] font-medium uppercase tracking-[0.32em] text-white/35 [writing-mode:vertical-rl] xl:block">
          Sistema VELIA · Retrofit autónomo
        </span>
        <span className="absolute right-4 top-1/2 hidden -translate-y-1/2 font-mono text-[10px] font-medium uppercase tracking-[0.32em] text-white/35 [writing-mode:vertical-rl] xl:block">
          Unidad V-01 · Percepción activa
        </span>
      </div>

      {/* ------------------------------------------------ Contenido principal */}
      <m.div
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
        className="container-x relative z-10 flex flex-1 flex-col items-center pb-3 pt-24 text-center sm:pt-28 lg:pt-[4.25rem]"
      >
        <m.p
          initial={{ opacity: 0, y: 16 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 text-center font-mono text-[9.5px] font-medium uppercase leading-[1.35] tracking-[0.08em] text-white/70 sm:gap-2.5 sm:px-5 sm:text-[11px] sm:leading-none sm:tracking-[0.18em]"
        >
          <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-velia-400 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-velia-400" />
          </span>
          Ingeniería autónoma para servicios municipales
        </m.p>

        <m.h1
          aria-label="El futuro de la limpieza urbana es autónomo."
          className="h-impact mt-4 max-w-[1200px] text-[clamp(2.35rem,min(6.3vw,9.2vh),6rem)] text-white sm:mt-5"
          initial={reduce ? false : 'hidden'}
          animate={show ? 'show' : 'hidden'}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.28 } } }}
        >
          {HEADLINE.map((line, lineIndex) => (
            <span key={lineIndex} className="block overflow-hidden pb-[0.08em] [margin-bottom:-0.08em]">
              {line.map((word, wordIndex) => {
                const isObj = typeof word === 'object'
                const text = isObj ? word.text : word
                const accent = isObj && word.accent
                return (
                  <span key={wordIndex}>
                    {wordIndex > 0 && ' '}
                    <span className="inline-block overflow-hidden pb-[0.1em] [margin-bottom:-0.1em] align-bottom">
                      <m.span
                        variants={reduce ? undefined : wordVariant}
                        className={`inline-block ${accent ? 'serif-accent pr-[0.04em] text-velia-400' : ''}`}
                      >
                        {text}
                      </m.span>
                    </span>
                  </span>
                )
              })}
            </span>
          ))}
        </m.h1>

        <m.p
          initial={{ opacity: 0, y: 20 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.85, ease: EASE, delay: 0.68 }}
          className="mt-4 max-w-[660px] text-[15.5px] leading-[1.6] text-white/65 sm:mt-5 sm:text-[17.5px]"
        >
          Transformamos vehículos municipales convencionales en sistemas inteligentes capaces de realizar
          recorridos de limpieza de forma autónoma y supervisada.
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.85, ease: EASE, delay: 0.82 }}
          className="mt-5 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
        >
          <ButtonLink href="#tecnologia" variant="primary" icon={ArrowDown} className="w-full sm:w-auto">
            Descubre nuestra tecnología
          </ButtonLink>
          <ButtonLink href="#empresa" variant="outline-light" icon={ArrowRight} className="w-full sm:w-auto">
            Conoce VELIA
          </ButtonLink>
        </m.div>

        {/* ------------------------------------------------ Vehículo autónomo */}
        <m.div
          initial={{ opacity: 0, y: 50 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.25, ease: EASE, delay: 0.42 }}
          className="relative mx-auto mt-3 w-full max-w-[1160px] sm:mt-4"
        >
          <m.div
            style={reduce ? undefined : { y: vehicleY }}
            className="relative mx-auto w-full max-w-[min(640px,62vh)] [@media(max-height:840px)]:max-w-[min(560px,54vh)] [@media(min-height:880px)]:max-w-[660px] [@media(min-height:1000px)]:max-w-[720px]"
          >
            {/* La ilustración pesada se monta cuando arranca la portada (tras la
                apertura), reservando su caja para no provocar saltos de layout. */}
            {show ? (
              <Sweeper variant="autonomous" perception className="h-auto w-full" />
            ) : (
              <div aria-hidden="true" className="aspect-[2/1] w-full" />
            )}

            {/* Reflejo suelo (gradiente radial: sin filtro blur) */}
            <div className="absolute inset-x-[12%] bottom-[1%] -z-10 h-[10%] rounded-[100%] bg-[radial-gradient(closest-side,rgba(43,107,255,0.38),rgba(43,107,255,0.12)_55%,transparent)]" />
          </m.div>

          {/* Tarjeta de telemetría + indicador de desplazamiento (escritorio) */}
          <m.a
            href="#empresa"
            initial={{ opacity: 0 }}
            animate={show ? { opacity: 1 } : undefined}
            transition={{ duration: 0.8, delay: 1.15 }}
            aria-label="Unidad V-01 en servicio. Desplázate para descubrir la siguiente sección"
            className="group absolute bottom-[9%] left-0 hidden w-[228px] flex-col rounded-[22px] border border-white/15 bg-[#0B0D11]/85 p-5 text-left transition-colors duration-300 hover:border-velia-400/70 xl:flex"
          >
            <span className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white/50">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-velia-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-velia-400" />
              </span>
              Unidad V-01 · En servicio
            </span>
            <span className="mt-3 font-serif text-[29px] italic leading-[0.92] text-white">
              Percepción activa
            </span>
            <span className="mt-1.5 text-[13px] leading-snug text-white/60">
              Ruta supervisada en entorno autorizado
            </span>
            <span className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 transition-colors group-hover:text-velia-400">
              Descubre más
              <ArrowDown
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </span>
          </m.a>

          {/* Tarjeta de retrofit (pantallas grandes) */}
          <m.div
            initial={{ opacity: 0 }}
            animate={show ? { opacity: 1 } : undefined}
            transition={{ duration: 0.8, delay: 1.25 }}
            className="absolute right-0 top-[4%] hidden w-[224px] flex-col rounded-[22px] border border-white/15 bg-[#0B0D11]/85 p-5 text-left xl:flex"
          >
            <span className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white/50">
                Retrofit VELIA
              </span>
              <VeliaMark className="h-5 w-5 text-velia-400" />
            </span>
            <span className="mt-3 font-serif text-[28px] italic leading-[1.02] text-white">
              <span className="block whitespace-nowrap">
                Convencional
                <span className="ml-1.5 text-velia-400">→</span>
              </span>
              <span className="block">Autónomo</span>
            </span>
            <span className="mt-1.5 text-[13px] leading-snug text-white/60">
              La misma máquina. Una nueva forma de trabajar.
            </span>
          </m.div>
        </m.div>
      </m.div>

      {/* ------------------------------------------------ Banda de capacidades */}
      <Marquee items={CAPABILITIES} tone="blue" speed={34} className="relative z-10 mt-auto" />
    </section>
  )
}
