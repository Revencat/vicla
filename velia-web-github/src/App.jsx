import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import Preloader from './components/ui/Preloader.jsx'
import ScrollProgress from './components/ui/ScrollProgress.jsx'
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
  const reduce = useReducedMotion()
  const [loading, setLoading] = useState(true)

  // Pantalla de carga: tiempo mínimo + fuentes listas, con límite de seguridad
  useEffect(() => {
    let cancelled = false
    const minimum = new Promise((resolve) => setTimeout(resolve, reduce ? 250 : 1500))
    const fonts = document.fonts?.ready ?? Promise.resolve()
    Promise.all([minimum, fonts]).then(() => {
      if (!cancelled) setLoading(false)
    })
    const failsafe = setTimeout(() => {
      if (!cancelled) setLoading(false)
    }, 4000)
    return () => {
      cancelled = true
      clearTimeout(failsafe)
    }
  }, [reduce])

  // Bloquea el scroll mientras se muestra la pantalla de carga
  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  return (
    <>
      <Preloader show={loading} />

      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-velia focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      <ScrollProgress />
      <Header ready={!loading} />

      <main id="contenido">
        <Hero ready={!loading} />
        <Vision />
        <Technology />
        <Transformation />
        <Solutions />
        <Platform />
        <Benefits />
        <Audience />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
