import { VeliaMark } from '../Logo.jsx'
import { useInViewport } from '../../hooks/useInViewport.js'

const TONES = {
  blue: 'bg-velia text-white',
  ink: 'bg-panel text-white',
  paper: 'border-y border-ink/10 bg-surface text-ink',
}

/**
 * Banda de texto en movimiento continuo. La primera copia es legible por
 * lectores de pantalla; la segunda es decorativa para cerrar el bucle.
 * La animación se pausa cuando la banda sale del viewport.
 */
export default function Marquee({ items, tone = 'blue', speed = 38, reverse = false, className = '' }) {
  const [ref, inView] = useInViewport()

  const group = (decorative) => (
    <div className="flex shrink-0 items-center" aria-hidden={decorative || undefined}>
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-6 py-4 font-sans text-[clamp(1rem,1.9vw,1.55rem)] font-black uppercase leading-none tracking-[-0.025em] sm:px-8 sm:py-[18px]">
            {item}
          </span>
          <VeliaMark className="h-5 w-5 shrink-0 opacity-85 sm:h-6 sm:w-6" />
        </span>
      ))}
    </div>
  )

  return (
    <div
      ref={ref}
      className={`marquee relative flex w-full select-none overflow-hidden ${inView ? '' : 'marquee--paused'} ${
        TONES[tone] || TONES.blue
      } ${className}`}
    >
      <div
        className="marquee-track flex w-max items-center"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? 'reverse' : undefined,
        }}
      >
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}
