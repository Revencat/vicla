import { Reveal } from './Reveal.jsx'

/** Cabecera editorial reutilizable: índice técnico + etiqueta + titular + entradilla. */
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
  const centered = align === 'center'

  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <Reveal>
        <p
          className={`flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] sm:text-xs ${
            light ? 'text-white/60' : 'text-graphite/60'
          } ${centered ? 'justify-center' : ''}`}
        >
          {index && (
            <span
              className={`inline-flex items-center rounded-md border px-1.5 py-1 text-[10px] leading-none tracking-[0.14em] ${
                light
                  ? 'border-velia/40 bg-velia/10 text-velia-400'
                  : 'border-velia/30 bg-velia/[0.07] text-velia-700'
              }`}
            >
              {index}
            </span>
          )}
          <span className={`hidden h-px w-7 sm:block ${light ? 'bg-white/25' : 'bg-ink/20'}`} aria-hidden="true" />
          <span>{label}</span>
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`h-section mt-5 ${light ? 'text-white' : 'text-ink'} ${titleClassName}`}>{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-6 text-lg leading-relaxed sm:text-xl ${
              light ? 'text-white/65' : 'text-graphite/75'
            } ${centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
