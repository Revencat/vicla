import { VeliaMark } from '../Logo.jsx'
import { useInViewport } from '../../hooks/useInViewport.js'

/**
 * Marquesina editorial de gran formato: palabras enormes en Satoshi 900 que
 * alternan relleno y contorno, separadas por el isotipo VELIA. Se usa como
 * bisagra visual entre secciones y en la cabecera del pie.
 *
 * La primera copia es legible por lectores de pantalla; la segunda es
 * decorativa para cerrar el bucle. La animación se pausa cuando la banda sale
 * del viewport y desaparece con `prefers-reduced-motion` (regla global).
 */
const TONES = {
  paper: {
    band: 'border-y border-ink/10 bg-surface text-ink',
    stroke: 'text-stroke',
    mark: 'text-velia',
  },
  mist: {
    band: 'border-y border-ink/10 bg-mist text-ink',
    stroke: 'text-stroke',
    mark: 'text-velia',
  },
  blue: {
    band: 'bg-velia text-white',
    stroke: 'text-stroke-light',
    mark: 'text-white',
  },
  ink: {
    band: 'border-y border-white/10 bg-[#0B0D11] text-white',
    stroke: 'text-stroke-light',
    mark: 'text-velia-400',
  },
}

export default function ImpactMarquee({
  items,
  tone = 'paper',
  speed = 44,
  reverse = false,
  className = '',
}) {
  const [ref, inView] = useInViewport()
  const palette = TONES[tone] || TONES.paper

  const group = (decorative) => (
    <div className="flex shrink-0 items-center" aria-hidden={decorative || undefined}>
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="flex shrink-0 items-center text-[clamp(3.1rem,8vw,7.6rem)]"
        >
          <span
            className={`whitespace-nowrap px-5 py-4 leading-[0.84] sm:px-8 sm:py-5 ${
              index % 2 === 1 ? palette.stroke : ''
            }`}
          >
            {item}
          </span>
          <VeliaMark className={`mx-1 h-[0.36em] w-[0.36em] shrink-0 ${palette.mark}`} />
        </span>
      ))}
    </div>
  )

  return (
    <div
      ref={ref}
      className={`marquee relative flex w-full select-none overflow-hidden ${palette.band} ${
        inView ? '' : 'marquee--paused'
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
