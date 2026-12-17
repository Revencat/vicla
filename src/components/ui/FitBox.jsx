import { useLayoutEffect, useRef, useState } from 'react'

/**
 * Escala una composición de tamaño fijo (interfaces, maquetas) para que quepa
 * en su contenedor manteniendo la proporción, como si fuera una captura nítida.
 */
export default function FitBox({ width, height, children, className = '', maxScale = 1.4 }) {
  const ref = useRef(null)
  const [scale, setScale] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const w = el.clientWidth
      if (w > 0) setScale(Math.min(maxScale, w / width))
    }
    update()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update)
      return () => window.removeEventListener('resize', update)
    }
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [width, maxScale])

  return (
    <div ref={ref} className={`relative w-full ${className}`} style={{ height: scale ? height * scale : undefined }}>
      <div
        aria-hidden={scale === 0}
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width,
          height,
          transform: `scale(${scale || 0.0001})`,
          opacity: scale ? 1 : 0,
        }}
      >
        {children}
      </div>
    </div>
  )
}
