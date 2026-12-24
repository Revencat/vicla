import { useCallback, useEffect, useState } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'
import IntroSequence from './components/ui/IntroSequence.jsx'
import ScrollProgress from './components/ui/ScrollProgress.jsx'
import ManifestoReel from './components/ui/ManifestoReel.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import Vision from './components/sections/Vision.jsx'
import Technology from './components/sections/Technology.jsx'
import Transformation from './components/sections/Transformation.jsx'
import Solutions from './components/sections/Solutions.jsx'
import Platform from './components/sections/Platform.jsx'
import Benefits from './components/sections/Benefits.jsx'
import Audience from './components/sections/Audience.jsx'
import Contact from './components/sections/Contact.jsx'

export default function App() {
  // `introMounted` mantiene la apertura cinemática en pantalla; `ready` dispara
  // las animaciones de portada y cabecera en cuanto el telón empieza a subir.
  const [introMounted, setIntroMounted] = useState(true)
  const [ready, setReady] = useState(false)

  const handleReveal = useCallback(() => setReady(true), [])
  const handleDone = useCallback(() => {
    setReady(true)
    setIntroMounted(false)
  }, [])

  // Failsafe: si algo fallase dentro de la secuencia, la web queda accesible.
  useEffect(() => {
    const failsafe = window.setTimeout(() => {
      setReady(true)
      setIntroMounted(false)
    }, 4500)
    return () => window.clearTimeout(failsafe)
  }, [])

  // Bloquea el scroll mientras se muestra la apertura.
  useEffect(() => {
    document.body.style.overflow = introMounted ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [introMounted])

  return (
    // `LazyMotion` + `m` cargan solo las funciones de animación que usa la web
    // (animaciones, variantes, gestos y salidas), reduciendo el peso de entrada.
    <LazyMotion features={domAnimation} strict>
      {introMounted && <IntroSequence onReveal={handleReveal} onDone={handleDone} />}

      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-velia focus:px-5 focus:py-3 focus:text-[13px] focus:font-bold focus:uppercase focus:tracking-[0.06em] focus:text-white focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      <ScrollProgress />
      <div aria-hidden="true" className="grain" />
      <Header ready={ready} />

      <main id="contenido">
        <Hero ready={ready} />
        <Vision />
        <Technology />
        <ManifestoReel />
        <Transformation />
        <Solutions />
        <Platform />
        <Benefits />
        <Audience />
        <Contact />
      </main>

      <Footer />
    </LazyMotion>
  )
}
