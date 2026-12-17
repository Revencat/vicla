import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import Sweeper from '../Sweeper.jsx'
import { VeliaMark } from '../Logo.jsx'
import { ButtonLink } from '../ui/Button.jsx'
import { EASE } from '../ui/Reveal.jsx'
import { useVehicleModel } from '../../hooks/useVehicleModel.js'

const HEADLINE = [
  ['EL', 'FUTURO', 'DE', 'LA'],
  ['LIMPIEZA', 'URBANA'],
  ['ES', { text: 'AUTÓNOMO.', accent: true }],
]

const CAPABILITIES = ['Inteligencia artificial', 'LiDAR', 'Visión artificial', 'GPS alta precisión', '4G / 5G']

const wordVariant = {
  hidden: { y: '118%' },
  show: { y: '0%', transition: { duration: 0.95, ease: EASE } },
}

export default function Hero({ ready = true }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const is3D = useVehicleModel() === '3d'

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const vehicleY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const show = ready || reduce

  return (
    <section
      id="inicio"
      ref={ref}
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#08090B] text-white"
      aria-label="Presentación de VELIA"
    >
      {/* ------------------------------------------------ Fondo atmosférico */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(110%_75%_at_78%_32%,rgba(43,107,255,0.22),transparent_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(75%_55%_at_8%_8%,rgba(52,96,134,0.30),transparent_62%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-b from-transparent via-[#0A0D0D] to-[#060708]" />

        {/* Rejilla técnica */}
        <div className="absolute inset-0 bg-blueprint-light opacity-70 [mask-image:radial-gradient(80%_70%_at_62%_42%,black,transparent)]" />
        <div className="absolute inset-0 bg-dot-grid-light opacity-35 [mask-image:radial-gradient(55%_50%_at_72%_38%,black,transparent)]" />

        {/* Línea de horizonte */}
        <div className="absolute inset-x-0 bottom-[31%] h-px bg-gradient-to-r from-transparent via-white/10 to-white/20" />

        {/* Suelo en perspectiva */}
        <svg
          className="absolute inset-x-0 bottom-0 h-[50%] w-full"
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              x2="1440"
              y1={70 + i * i * 6.4}
              y2={70 + i * i * 6.4}
              stroke="#ffffff"
              strokeOpacity={0.05 + i * 0.012}
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 15 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1="760"
              y1="70"
              x2={-900 + i * 226}
              y2="520"
              stroke="#ffffff"
              strokeOpacity="0.045"
              strokeWidth="1"
            />
          ))}
        </svg>

        {/* Marca de agua giratoria */}
        <div className="absolute -right-[10%] top-[6%] hidden w-[46vw] max-w-[720px] text-white opacity-[0.045] lg:block">
          <VeliaMark className="h-auto w-full animate-spin-slow" />
        </div>

        {/* Resplandor bajo el vehículo */}
        <div className="absolute bottom-[-12%] right-[-6%] h-[46%] w-[70%] rounded-full bg-velia/25 blur-[130px]" />
      </div>

      {/* ------------------------------------------------ Vehículo autónomo */}
      <div className="pointer-events-none absolute bottom-0 right-[-6%] z-[5] w-[130%] max-w-[1500px] sm:left-1/2 sm:right-auto sm:w-[128%] sm:-translate-x-1/2 md:left-auto md:right-[-4%] md:w-[64vw] md:max-w-none md:translate-x-0 lg:right-[-2%] lg:w-[66vw] lg:max-w-[1080px] xl:w-[64vw]">
        <motion.div style={reduce ? undefined : { y: vehicleY }}>
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 70 }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.3 }}
            className="relative"
          >
            <Sweeper variant="autonomous" perception={!is3D} className="h-auto w-full" />

            {/* Ficha de telemetría (decorativa, solo escritorio) */}
            <div className="absolute left-[19%] top-[0%] hidden items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 backdrop-blur-md lg:flex">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-velia opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-velia" />
              </span>
              <div className="leading-tight">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/50">
                  Unidad V-01 · En servicio
                </p>
                <p className="mt-1 text-[12.5px] font-medium text-white/90">
                  Percepción activa · Ruta supervisada
                </p>
              </div>
              <span className="ml-3 flex items-end gap-[3px]" aria-hidden="true">
                {[7, 12, 9, 15, 11].map((h, i) => (
                  <span
                    key={i}
                    className="w-[3px] rounded-full bg-velia-400/80"
                    style={{ height: `${h}px`, opacity: 0.45 + i * 0.11 }}
                  />
                ))}
              </span>
            </div>

            {/* Barrido de sensor muy sutil */}
            {!reduce && (
              <div className="absolute inset-0 overflow-hidden">
                <motion.div
                  className="absolute inset-y-[16%] w-[24%] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
                  animate={{ x: ['-40%', '520%'] }}
                  transition={{ duration: 7, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
                />
              </div>
            )}
          </motion.div>

          {/* Reflejo suelo */}
          <div className="absolute inset-x-[10%] bottom-[2%] h-[10%] rounded-[100%] bg-velia/20 blur-2xl" />
        </motion.div>
      </div>

      {/* Oscurecido lateral para legibilidad del texto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[6] bg-[linear-gradient(90deg,rgba(8,9,11,0.86)_0%,rgba(8,9,11,0.6)_32%,rgba(8,9,11,0)_62%)]"
      />

      {/* ------------------------------------------------ Contenido */}
      <motion.div
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
        className="container-x relative z-10 flex flex-1 flex-col pb-[53vw] pt-24 sm:pb-[34vw] sm:pt-32 md:pb-[96px] md:pt-32 lg:pb-[110px] lg:pt-36 xl:pt-40"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
          className="eyebrow text-white/70"
        >
          <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-velia opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-velia" />
          </span>
          Ingeniería autónoma para servicios municipales
        </motion.p>

        <motion.h1
          className="h-display mt-5 max-w-[900px] text-[clamp(2.1rem,9.6vw,2.9rem)] text-white sm:mt-6 md:text-[clamp(2.5rem,5.4vw,5.4rem)]"
          initial={reduce ? false : 'hidden'}
          animate={show ? 'show' : 'hidden'}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.32 } } }}
        >
          {HEADLINE.map((line, lineIndex) => (
            <span key={lineIndex} className="block overflow-hidden pb-[0.06em] [margin-bottom:-0.06em]">
              {line.map((word, wordIndex) => {
                const isObj = typeof word === 'object'
                const text = isObj ? word.text : word
                const accent = isObj && word.accent
                return (
                  <span key={wordIndex}>
                    {wordIndex > 0 && ' '}
                    <span className="inline-block overflow-hidden pb-[0.1em] [margin-bottom:-0.1em] align-bottom">
                      <motion.span
                        variants={reduce ? undefined : wordVariant}
                        className={`inline-block ${accent ? 'text-velia-400' : ''}`}
                      >
                        {text}
                      </motion.span>
                    </span>
                  </span>
                )
              })}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.85, ease: EASE, delay: 0.72 }}
          className="mt-5 max-w-[500px] text-[15px] leading-relaxed text-white/70 sm:mt-7 sm:text-lg lg:text-xl"
        >
          Transformamos vehículos municipales convencionales en sistemas inteligentes capaces de realizar
          recorridos de limpieza de forma autónoma y supervisada.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.85, ease: EASE, delay: 0.86 }}
          className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4"
        >
          <ButtonLink href="#tecnologia" variant="primary" icon={ArrowDown} className="w-full sm:w-auto">
            Descubre nuestra tecnología
          </ButtonLink>
          <ButtonLink href="#empresa" variant="outline-light" icon={ArrowRight} className="w-full sm:w-auto">
            Conoce VELIA
          </ButtonLink>
        </motion.div>

        {/* Capacidades clave */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={show ? { opacity: 1 } : undefined}
          transition={{ duration: 0.9, delay: 1.05 }}
          className="mt-8 hidden max-w-[460px] flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60 lg:mt-9 lg:flex"
          aria-label="Tecnologías integradas"
        >
          {CAPABILITIES.map((item) => (
            <li
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-sm"
            >
              {item}
            </li>
          ))}
        </motion.ul>

        {/* Indicador de desplazamiento (en flujo en móvil, abajo a la izquierda en escritorio) */}
        <motion.a
          href="#empresa"
          initial={{ opacity: 0 }}
          animate={show ? { opacity: 1 } : undefined}
          transition={{ duration: 0.9, delay: 1.25 }}
          className="group hidden w-fit items-center gap-4 sm:absolute sm:bottom-8 sm:left-8 sm:inline-flex lg:left-12"
          aria-label="Desplázate para descubrir la siguiente sección"
        >
          <span className="relative flex h-11 w-7 items-start justify-center rounded-full border border-white/25 pt-2 transition-colors duration-300 group-hover:border-velia">
            {reduce ? (
              <span className="h-1.5 w-1.5 rounded-full bg-velia" />
            ) : (
              <motion.span
                className="h-1.5 w-1.5 rounded-full bg-velia"
                animate={{ y: [0, 16, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/55 transition-colors duration-300 group-hover:text-white">
            Descubre más
          </span>
        </motion.a>
      </motion.div>
    </section>
  )
}
