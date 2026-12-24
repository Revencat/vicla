import { Reveal } from './Reveal.jsx'

/**
 * Cabecera editorial reutilizable: índice + etiqueta + titular + entradilla.
 * tone: 'dark' (secciones claras) · 'light' (siempre sobre fondo oscuro) ·
 * 'auto' (se adapta al tema: tinta en claro, blanco en oscuro).
 */
export default function SectionHeading({
  index,
  label,
  title,
  description,
  tone = 'dark',
  align = 'left',
  className = '',
  titleClassName = '',
}) {
  const light = tone === 'light'
  const auto = tone === 'auto'
  const centered = align === 'center'

  const labelTone = light ? 'text-white/60' : auto ? 'text-graphite dark:text-white/60' : 'text-graphite'
  const ruleTone = light ? 'bg-white/20' : auto ? 'bg-ink/15 dark:bg-white/15' : 'bg-ink/15'
  const dotTone = light ? 'bg-velia-400' : 'bg-velia'
  const titleTone = light ? 'text-white' : auto ? 'text-ink dark:text-white' : 'text-ink'
  const descTone = light ? 'text-white/65' : auto ? 'text-graphite dark:text-white/65' : 'text-graphite'

  return (
    <div className={`${centered ? 'mx-auto max-w-4xl text-center' : 'max-w-4xl'} ${className}`}>
      <Reveal>
        <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
          {index && (
            <span className="inline-flex h-7 min-w-[2.5rem] items-center justify-center rounded-full bg-velia px-3 font-mono text-[11px] font-medium leading-none tracking-[0.14em] text-white">
              {index}
            </span>
          )}
          <span className={`eyebrow ${labelTone}`}>{label}</span>
          {!centered && (
            <span aria-hidden="true" className={`ml-3 hidden h-px flex-1 items-center sm:flex ${ruleTone}`}>
              <span className={`ml-auto -mr-[3px] h-1.5 w-1.5 rounded-full ${dotTone}`} />
            </span>
          )}
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`h-section mt-5 ${titleTone} ${titleClassName}`}>{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-6 text-[17px] leading-[1.6] sm:text-[19px] ${descTone} ${
              centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
