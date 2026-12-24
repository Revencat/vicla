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
export default function Marquee({ items, tone = 'blue', speed = 38, className = '' }) {
  const [ref, inView] = useInViewport()

  const group = (decorative) => (
    <div className="flex shrink-0 items-center" aria-hidden={decorative || undefined}>
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-5 py-3.5 font-sans text-[15px] font-black uppercase leading-none tracking-[-0.01em] sm:px-7 sm:py-4 sm:text-[18px]">
            {item}
          </span>
          <VeliaMark className="h-4 w-4 shrink-0 opacity-80 sm:h-[18px] sm:w-[18px]" />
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
      <div className="marquee-track flex w-max" style={{ animationDuration: `${speed}s` }}>
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}
