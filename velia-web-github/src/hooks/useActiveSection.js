import { useEffect, useState } from 'react'

/**
 * Devuelve el id del enlace de navegación que corresponde a la sección que se
 * está leyendo. Se calcula por posición de scroll (no por intersecciones) y en
 * orden de documento, de modo que el enlace activo siempre avanza y retrocede
 * en el mismo orden que la página, aunque el menú no incluya todas las secciones.
 */
export function useActiveSection(ids) {
  const key = ids.join('|')
  const first = ids[0] || ''
  const [active, setActive] = useState(first)

  useEffect(() => {
    const navIds = key ? key.split('|') : []
    if (!navIds.length || typeof window === 'undefined') return undefined

    let frame = 0
    // Las secciones no cambian durante la visita: se ordenan una sola vez y se
    // reutilizan en cada fotograma de scroll (menos consultas al DOM).
    let ordered = null

    const getSections = () => {
      if (ordered && ordered.every((el) => el.isConnected)) return ordered
      ordered = navIds
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .sort((a, b) =>
          a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
        )
      return ordered
    }

    const measure = () => {
      const sections = getSections()
      if (!sections.length) return

      const doc = document.documentElement
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight)
      // Línea de lectura: el 30 % superior de la ventana, con un mínimo que
      // absorbe el desplazamiento de las anclas (scroll-margin-top).
      const line = Math.max(120, window.innerHeight * 0.3)
      let current = sections[0].id

      if (window.scrollY >= maxScroll - 2) {
        // Al final del documento siempre se resalta el último enlace.
        current = sections[sections.length - 1].id
      } else {
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= line) current = section.id
          else break
        }
      }

      setActive((prev) => (prev === current ? prev : current))
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        measure()
      })
    }

    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('load', schedule)

    // La altura del documento cambia al cargar fuentes, abrir modales o redimensionar.
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
    observer?.observe(document.body)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('load', schedule)
      observer?.disconnect()
    }
  }, [key])

  return active
}

export default useActiveSection
