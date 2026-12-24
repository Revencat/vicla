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

  return (
    <div className={`${centered ? 'mx-auto max-w-4xl text-center' : 'max-w-4xl'} ${className}`}>
      <Reveal>
        <p
          className={`eyebrow ${
            light ? 'text-white/60' : auto ? 'text-graphite dark:text-white/60' : 'text-graphite'
          } ${centered ? 'justify-center' : ''}`}
        >
          {index && (
            <span
              className={`inline-flex h-6 items-center rounded-full px-2.5 font-mono text-[10.5px] font-medium tracking-[0.14em] ${
                light
                  ? 'bg-velia text-white'
                  : auto
                    ? 'bg-ink text-surface dark:bg-velia dark:text-white'
                    : 'bg-ink text-surface'
              }`}
            >
              {index}
            </span>
          )}
          <span>{label}</span>
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`h-section mt-5 ${
            light ? 'text-white' : auto ? 'text-ink dark:text-white' : 'text-ink'
          } ${titleClassName}`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-6 text-[17px] leading-[1.6] sm:text-[19px] ${
              light ? 'text-white/65' : auto ? 'text-graphite dark:text-white/65' : 'text-graphite'
            } ${centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
