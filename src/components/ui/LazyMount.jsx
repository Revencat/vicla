import { useEffect, useRef, useState } from 'react'

/**
 * Monta su contenido solo cuando el contenedor se acerca al viewport.
 *
 * Pensado para visuales pesados que están bajo el pliegue (vehículos SVG,
 * mapas, paneles de la plataforma): recorta nodos DOM y trabajo de render en la
 * carga inicial. Para que los anclajes y el scroll no se muevan, `fallback`
 * debe reservar exactamente la misma caja que el contenido real, o el
 * contenedor padre ya debe tener una altura fija (p. ej. por `aspect-ratio`).
 */
export default function LazyMount({
  as: Tag = 'div',
  children,
  fallback = null,
  rootMargin = '700px 0px',
  className = '',
  ...rest
}) {
  const ref = useRef(null)
  const [mounted, setMounted] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    if (mounted) return undefined
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true)
          observer.disconnect()
        }
      },
      { rootMargin },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [mounted, rootMargin])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {mounted ? children : fallback}
    </Tag>
  )
}
