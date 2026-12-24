import { useEffect, useRef, useState } from 'react'

/**
 * Devuelve `[ref, inView]` indicando si el elemento está dentro (o muy cerca)
 * del viewport. Se usa para pausar animaciones decorativas (marquesina, líneas
 * de contorno) cuando quedan fuera de pantalla y no aportan nada visual.
 */
export function useInViewport({ rootMargin = '120px', enabled = true } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    if (!enabled) return undefined
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        if (entry) setInView(entry.isIntersecting)
      },
      { rootMargin },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [enabled, rootMargin])

  return [ref, inView]
}

export default useInViewport
