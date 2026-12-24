import { useCallback, useSyncExternalStore } from 'react'

/**
 * Suscripción ligera a una media query. Permite montar solo la variante que
 * corresponde al breakpoint (p. ej. el reel horizontal en escritorio o el
 * carril táctil en móvil) en lugar de duplicar ambos en el DOM.
 */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      if (typeof window === 'undefined' || !window.matchMedia) return () => {}
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query],
  )

  const getSnapshot = useCallback(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(query).matches
  }, [query])

  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

export default useMediaQuery
