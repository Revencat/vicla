import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { VeliaMark } from '../Logo.jsx'
import Contours from '../ui/Contours.jsx'
import { EASE } from '../ui/Reveal.jsx'
import { useActiveSection } from '../../hooks/useActiveSection.js'
import { navItems } from '../../data/content.js'
import { site } from '../../config/site.js'

const THEME_KEY = 'velia-theme'

function readTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export default function Header({ ready = true }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(readTheme)
  const ids = useMemo(() => navItems.map((item) => item.id), [])
  const active = useActiveSection(ids)

  // Aplicar el tema al <html> (clase .dark) y actualizar la barra del navegador
  useEffect(() => {
    const root = document.documentElement
    const dark = theme === 'dark'
    root.classList.toggle('dark', dark)
    root.style.colorScheme = dark ? 'dark' : 'light'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', dark ? '#0B0C0F' : '#F3F1EA')
  }, [theme])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      /* almacenamiento no disponible */
    }
    setTheme(next)
  }

  // Si el usuario no ha elegido tema manualmente, seguir los cambios del sistema
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event) => {
      try {
        if (localStorage.getItem(THEME_KEY)) return
      } catch {
        /* sin acceso a localStorage */
      }
      setTheme(event.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Las píldoras flotantes ganan opacidad y sombra al desplazarse
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cerrar el menú móvil al pasar a escritorio (la navegación completa aparece en xl)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Bloqueo de scroll y cierre con Escape mientras el menú móvil está abierto
  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Sin `backdrop-filter`: la superficie es casi opaca (95 %) y así se evita
  // repintar el desenfoque de toda la página en cada fotograma de scroll.
  const solid = scrolled || open
  const pillSurface = solid
    ? 'border-ink/10 bg-surface/95 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.45)]'
    : 'border-ink/10 bg-surface/90 shadow-[0_10px_28px_-18px_rgba(0,0,0,0.35)]'

  return (
    <>
      <m.header
        initial={{ y: -16, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -16, opacity: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[80]"
      >
        <div
          className={`container-x flex items-center justify-between gap-2 transition-[padding] duration-500 ease-smooth sm:gap-3 ${
            solid ? 'pt-3' : 'pt-4 lg:pt-5'
          }`}
        >
          {/* Píldora de marca (siempre azul, como el botón fijo de referencia) */}
          <a
            href="#inicio"
            aria-label="VELIA — Ir al inicio"
            onClick={() => setOpen(false)}
            className="group pointer-events-auto relative z-10 inline-flex shrink-0 items-center gap-2 rounded-full bg-velia py-1.5 pl-1.5 pr-4 text-white shadow-[0_12px_30px_-12px_rgba(43,107,255,0.9)] transition-transform duration-300 ease-smooth hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
              <VeliaMark className="h-[22px] w-[22px] transition-transform duration-700 ease-smooth group-hover:rotate-[72deg]" />
            </span>
            <span className="font-sans text-[14px] font-black leading-none tracking-[0.18em]">VELIA</span>
          </a>

          {/* Navegación de escritorio: píldora flotante centrada */}
          <nav
            aria-label="Navegación principal"
            className={`pointer-events-auto hidden rounded-full border p-1.5 transition-colors duration-500 xl:block ${pillSurface}`}
          >
            <ul className="flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive = active === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`block whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-bold uppercase leading-none tracking-[0.06em] transition-colors duration-300 2xl:px-4 2xl:text-[11.5px] ${
                        isActive
                          ? 'bg-ink text-surface'
                          : 'text-ink/65 hover:bg-ink/[0.06] hover:text-ink'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Acciones */}
          <div className="pointer-events-auto relative z-10 flex items-center gap-2">
            {/* Botón alternar tema claro / oscuro */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
              className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-ink transition-colors duration-300 hover:bg-ink hover:text-surface ${pillSurface}`}
            >
              <span className="relative block h-4 w-4" aria-hidden="true">
                <Sun
                  className={`absolute inset-0 h-4 w-4 transition-all duration-500 ease-smooth ${
                    theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-50 opacity-0'
                  }`}
                  strokeWidth={2}
                />
                <Moon
                  className={`absolute inset-0 h-4 w-4 transition-all duration-500 ease-smooth ${
                    theme === 'dark' ? '-rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
                  }`}
                  strokeWidth={2}
                />
              </span>
            </button>

            <a
              href="#contacto"
              className="group hidden items-center gap-1.5 rounded-full bg-velia px-5 py-3.5 text-[11.5px] font-bold uppercase leading-none tracking-[0.08em] text-white shadow-[0_12px_30px_-14px_rgba(43,107,255,0.9)] transition-all duration-300 ease-smooth hover:bg-velia-800 active:scale-[0.98] md:inline-flex"
            >
              Solicitar información
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {/* Botón de menú móvil: cuadrado redondeado */}
            <button
              type="button"
              className={`relative inline-flex h-11 w-11 items-center justify-center rounded-[14px] border text-ink transition-colors duration-300 hover:bg-ink hover:text-surface xl:hidden ${pillSurface}`}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="relative block h-4 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0.5 h-[1.5px] w-5 rounded-full bg-current transition-all duration-300 ease-smooth ${
                    open ? 'top-1/2 -translate-y-1/2 rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute bottom-0.5 left-0 h-[1.5px] w-5 rounded-full bg-current transition-all duration-300 ease-smooth ${
                    open ? 'bottom-auto top-1/2 -translate-y-1/2 -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </m.header>

      {/* Menú móvil a pantalla completa */}
      <AnimatePresence>
        {open && (
          <m.div
            id="menu-movil"
            key="menu-movil"
            className="fixed inset-0 z-[75] flex flex-col overflow-y-auto overscroll-contain bg-surface text-ink xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <Contours className="pointer-events-none absolute inset-0 h-full w-full text-ink/[0.07]" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_45%_at_85%_0%,rgba(43,107,255,0.14),transparent_65%)]"
            />
            <nav aria-label="Navegación móvil" className="container-x relative flex flex-1 flex-col pb-8 pt-24">
              <m.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.06 } } }}
                className="flex flex-col border-t border-ink/10"
              >
                {navItems.map((item, index) => {
                  const isActive = active === item.id
                  return (
                    <m.li
                      key={item.id}
                      variants={{
                        hidden: { opacity: 0, y: 18 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                      }}
                      className="border-b border-ink/10"
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? 'location' : undefined}
                        className="group flex items-baseline justify-between gap-4 py-3.5"
                      >
                        <span className="flex items-baseline gap-3">
                          <span
                            className={`font-mono text-[10px] font-medium tracking-[0.16em] ${
                              isActive ? 'text-velia-600' : 'text-graphite/60'
                            }`}
                          >
                            0{index + 1}
                          </span>
                          <span
                            className={`text-[clamp(1.95rem,8.2vw,2.8rem)] font-black uppercase leading-[0.92] tracking-[-0.045em] transition-colors ${
                              isActive ? 'text-velia-600' : 'text-ink group-hover:text-velia-600'
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0 text-graphite/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-velia-600"
                        />
                      </a>
                    </m.li>
                  )
                })}
              </m.ul>

              <m.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.32 }}
                className="mt-auto pt-8"
              >
                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="btn-primary group w-full"
                >
                  Solicitar información
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <p className="mt-5 text-[14px] leading-relaxed text-graphite">{site.slogan}</p>
                {site.contact.email && (
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="mt-1 inline-block text-[14px] font-semibold text-velia-700 underline decoration-velia/50 underline-offset-4"
                  >
                    {site.contact.email}
                  </a>
                )}
              </m.div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
