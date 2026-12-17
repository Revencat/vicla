/**
 * Marcas de esquina técnicas (cuatro ángulos en L) para paneles y tarjetas.
 * tone="light" → trazos claros para fondos oscuros.
 * tone="dark"  → trazos oscuros para fondos claros.
 */
export function CornerTicks({ tone = 'dark', inset = 'inset-3', className = '', size = 'h-3.5 w-3.5' }) {
  const color = tone === 'light' ? 'border-white/30' : 'border-ink/25'
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute ${inset} ${className}`}>
      <span className={`absolute left-0 top-0 ${size} border-l border-t ${color}`} />
      <span className={`absolute right-0 top-0 ${size} border-r border-t ${color}`} />
      <span className={`absolute bottom-0 left-0 ${size} border-b border-l ${color}`} />
      <span className={`absolute bottom-0 right-0 ${size} border-b border-r ${color}`} />
    </span>
  )
}

export default CornerTicks
