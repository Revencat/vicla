import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import Contours from './Contours.jsx'
import { VeliaMark } from '../Logo.jsx'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'

const STEPS = [
  {
    index: '01',
    kicker: 'Percibir',
    title: 'Ojos que no',
    accent: 'parpadean.',
    text: 'LiDAR 360°, cámaras de navegación y posicionamiento de alta precisión leen la calle en tiempo real.',
    tone: 'paper',
  },
  {
    index: '02',
    kicker: 'Decidir',
    title: 'Un cerebro',
    accent: 'en ruta.',
    text: 'La inteligencia artificial fusiona las señales de los sensores, interpreta la escena y planifica cada trayectoria.',
    tone: 'blue',
  },
  {
    index: '03',
    kicker: 'Actuar',
    title: 'La máquina',
    accent: 'obedece.',
    text: 'Dirección, freno y cepillos trabajan coordinados para ejecutar el recorrido de limpieza con precisión.',
    tone: 'ink',
  },
  {
    index: '04',
    kicker: 'Supervisar',
    title: 'Personas',
    accent: 'al mando.',
    text: 'La operación se realiza en entornos autorizados, con supervisión humana y sistemas de intervención de seguridad.',
    tone: 'paper',
  },
  {
    index: '05',
    kicker: 'Retrofit',
    title: 'La misma',
    accent: 'barredora.',
    text: 'No fabricamos un vehículo nuevo: damos una nueva vida tecnológica al que ya trabaja en tu ciudad.',
    tone: 'blue',
  },
]

const CARD_TONES = {
  paper: {
    card: 'border border-ink/10 bg-white text-[#141518] shadow-[0_20px_45px_-32px_rgba(20,21,24,0.35)] dark:border-transparent dark:bg-[#F3F1EA] dark:shadow-none',
    kicker: 'text-velia-600',
    title: 'text-[#141518]',
    accent: 'text-velia-600',
    body: 'text-[#141518]/70',
    mark: 'text-velia',
  },
  blue: {
    card: 'bg-velia text-white',
    kicker: 'text-white/75',
    title: 'text-white',
    accent: 'text-white',
    body: 'text-white/80',
    mark: 'text-white',
  },
  ink: {
    card: 'border border-transparent bg-[#141518] text-white dark:border-white/15 dark:bg-white/[0.045]',
    kicker: 'text-velia-400',
    title: 'text-white',
    accent: 'text-velia-400',
    body: 'text-white/70 dark:text-white/65',
    mark: 'text-velia-400',
  },
}

function StepCard({ step, className = '' }) {
  const tone = CARD_TONES[step.tone] || CARD_TONES.ink
  return (
    <article className={`relative flex flex-col overflow-hidden rounded-[30px] p-7 sm:p-9 ${tone.card} ${className}`}>
      <VeliaMark className={`pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 opacity-[0.09] ${tone.mark}`} />

      <div className="relative flex items-start justify-between gap-4">
        <span className={`font-mono text-[11px] font-medium tracking-[0.16em] ${tone.kicker}`}>
          {step.index} / 05
        </span>
        <VeliaMark className={`h-6 w-6 ${tone.mark}`} />
      </div>

      <div className="relative mt-10">
        <p className={`font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] ${tone.kicker}`}>
          {step.kicker}
        </p>
        <h3
          className={`mt-3 text-[clamp(1.9rem,3vw,2.9rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] ${tone.title}`}
        >
          {step.title} <span className={`serif-accent ${tone.accent}`}>{step.accent}</span>
        </h3>
      </div>

      <p className={`relative mt-auto pt-8 text-[15px] leading-relaxed sm:text-[16px] ${tone.body}`}>
        {step.text}
      </p>
    </article>
  )
}

function ReelHeading() {
  return (
    <div className="container-x relative flex items-end justify-between gap-6">
      <div>
        <p className="eyebrow text-graphite dark:text-white/55">
          <span className="inline-flex h-6 items-center rounded-full bg-velia px-2.5 text-[10px] tracking-[0.14em] text-white">
            VELIA
          </span>
          En movimiento
        </p>
        <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,4rem)] font-black uppercase leading-[0.9] tracking-[-0.045em] text-ink">
          Así se mueve <span className="serif-accent text-velia-600 dark:text-velia-400">la ciudad.</span>
        </h2>
      </div>
      <p className="hidden max-w-[220px] pb-1 text-right font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-graphite dark:text-white/45 xl:block">
        Desplázate para recorrer el sistema VELIA
      </p>
    </div>
  )
}

/* Progreso del scroll anclado: la pista se mueve entre INICIO y FIN y después
   se mantiene quieta en el último paso hasta soltar la sección. */
const REEL_MOVE_START = 0.03
const REEL_MOVE_END = 0.84

/* Escritorio: sección anclada con desplazamiento horizontal guiado por el scroll. */
function DesktopReel() {
  const ref = useRef(null)
  const trackRef = useRef(null)
  const [distance, setDistance] = useState(0)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useEffect(() => {
    let cancelled = false
    const measure = () => {
      const track = trackRef.current
      if (!track || cancelled) return
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth + 48))
    }
    measure()
    window.addEventListener('resize', measure)
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {})
    }
    return () => {
      cancelled = true
      window.removeEventListener('resize', measure)
    }
  }, [])

  const x = useTransform(scrollYProgress, [REEL_MOVE_START, REEL_MOVE_END], [0, -distance])
  const xSmooth = useSpring(x, { stiffness: 130, damping: 30, mass: 0.4 })
  const progressRaw = useTransform(scrollYProgress, [REEL_MOVE_START, REEL_MOVE_END], [0, 1])
  const progress = useSpring(progressRaw, { stiffness: 160, damping: 30, restDelta: 0.001 })

  return (
    <section
      ref={ref}
      aria-label="VELIA en movimiento"
      className="relative hidden h-[350vh] bg-surface text-ink lg:block"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <Contours animated className="absolute inset-0 h-full w-full text-ink/[0.055] dark:text-white/[0.07]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_18%_20%,rgba(43,107,255,0.10),transparent_65%)] dark:bg-[radial-gradient(60%_55%_at_18%_20%,rgba(43,107,255,0.20),transparent_65%)]"
        />

        <ReelHeading />

        <m.div
          ref={trackRef}
          style={{ x: xSmooth, willChange: 'transform' }}
          className="relative mt-9 flex w-max items-stretch gap-5 pl-10 pr-16 2xl:pl-[calc((100vw-1320px)/2+3rem)]"
        >
          {STEPS.map((step) => (
            <StepCard
              key={step.index}
              step={step}
              className="h-[min(54vh,500px)] min-h-[400px] w-[420px] xl:w-[470px]"
            />
          ))}
        </m.div>

        <div className="container-x relative mt-7 flex items-center gap-4">
          <div className="h-[2px] w-36 overflow-hidden rounded-full bg-ink/10 sm:w-48 dark:bg-white/10">
            <m.span style={{ scaleX: progress }} className="block h-full w-full origin-left bg-velia dark:bg-velia-400" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-graphite dark:text-white/40">01 — 05</span>
        </div>
      </div>
    </section>
  )
}

/* Móvil / tableta: carril horizontal con scroll-snap, sin anclaje. */
function MobileReel() {
  return (
    <section aria-label="VELIA en movimiento" className="relative overflow-hidden bg-surface py-16 text-ink lg:hidden">
      <Contours className="absolute inset-0 h-full w-full text-ink/[0.055] dark:text-white/[0.07]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_20%_10%,rgba(43,107,255,0.10),transparent_65%)] dark:bg-[radial-gradient(70%_50%_at_20%_10%,rgba(43,107,255,0.20),transparent_65%)]"
      />
      <ReelHeading />
      <div className="no-scrollbar relative mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-8">
        {STEPS.map((step) => (
          <StepCard
            key={step.index}
            step={step}
            className="min-h-[390px] w-[82vw] max-w-[360px] flex-none snap-center"
          />
        ))}
      </div>
      <p className="container-x relative mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-graphite dark:text-white/40">
        Desliza para recorrer el sistema VELIA →
      </p>
    </section>
  )
}

function StaticReel() {
  return (
    <section aria-label="VELIA en movimiento" className="relative overflow-hidden bg-surface py-20 text-ink">
      <Contours className="absolute inset-0 h-full w-full text-ink/[0.055] dark:text-white/[0.07]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_20%_10%,rgba(43,107,255,0.10),transparent_65%)] dark:bg-[radial-gradient(70%_50%_at_20%_10%,rgba(43,107,255,0.20),transparent_65%)]"
      />
      <div className="container-x relative">
        <ReelHeading />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step) => (
            <StepCard key={step.index} step={step} className="min-h-[340px]" />
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * Reel editorial «VELIA en movimiento»: en escritorio la pista avanza en
 * horizontal mientras la sección permanece anclada; con movimiento reducido
 * se muestra como cuadrícula estática.
 */
export default function ManifestoReel() {
  const reduce = useReducedMotion()
  const desktop = useMediaQuery('(min-width: 1024px)')

  if (reduce) return <StaticReel />

  // Solo se monta la variante activa: menos nodos en el DOM y un único
  // `useScroll` activo (el anclaje horizontal en escritorio, el carril en móvil).
  return desktop ? <DesktopReel /> : <MobileReel />
}
