import { useEffect, useRef, useState } from 'react'
import Sweeper from '../Sweeper.jsx'
import { VeliaMark } from '../Logo.jsx'

/**
 * Secuencia de apertura cinemática:
 *  1. La barredora autónoma 2D entra en escena desde la derecha con los
 *     cepillos girando y la línea de percepción encendida.
 *  2. La cámara empuja hacia el cepillo frontal, que barre y destella.
 *  3. El destello se funde con la turbina del isotipo VELIA (la marca ES la
 *     barredora barriendo) y aparece el logotipo con el lema.
 *  4. El telón sube y deja paso a la portada.
 *
 * Todo el movimiento va por CSS (transform/opacity sobre el compositor). Con
 * `prefers-reduced-motion` se muestra solo el logotipo estático y se acorta.
 */
const TIMING = {
  reveal: 2620,
  end: 3350,
  reducedReveal: 300,
  reducedEnd: 500,
}

export default function IntroSequence({ onReveal, onDone }) {
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [exiting, setExiting] = useState(false)
  const cb = useRef({ onReveal, onDone })

  useEffect(() => {
    cb.current = { onReveal, onDone }
  }, [onReveal, onDone])

  useEffect(() => {
    const timers = []
    const at = (fn, ms) => timers.push(window.setTimeout(fn, ms))

    if (reduced) {
      at(() => {
        setExiting(true)
        cb.current.onReveal?.()
      }, TIMING.reducedReveal)
      at(() => cb.current.onDone?.(), TIMING.reducedEnd)
    } else {
      at(() => {
        setExiting(true)
        cb.current.onReveal?.()
      }, TIMING.reveal)
      at(() => cb.current.onDone?.(), TIMING.end)
    }

    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [reduced])

  return (
    <div
      className={`intro ${reduced ? 'intro--reduced' : ''} ${exiting ? 'intro--exit' : ''}`}
      aria-hidden="true"
    >
      <div className="intro-bg" />
      <div className="intro-vignette" />

      {!reduced && (
        <>
          <div className="intro-scene">
            <div className="intro-road" />
            <div className="intro-camera">
              <div className="intro-enter">
                <Sweeper variant="autonomous" perception animated className="block h-auto w-full" />
                <div className="intro-bloom" />
              </div>
            </div>
          </div>
          <div className="intro-shock" />
          <div className="intro-shock intro-shock--late" />
        </>
      )}

      <div className="intro-content">
        <div className="intro-halo" />
        <div className="intro-mark-wrap">
          <VeliaMark className="intro-mark" />
        </div>
        <p className="intro-word">VELIA</p>
        <div className="intro-bar">
          <span className="intro-bar-fill" />
        </div>
        <p className="intro-slogan">Tecnología autónoma para ciudades más limpias</p>
      </div>
    </div>
  )
}
