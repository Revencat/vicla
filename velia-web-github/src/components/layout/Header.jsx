import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Box, Moon, Square, Sun } from 'lucide-react'
import { VeliaLogo } from '../Logo.jsx'
import { EASE } from '../ui/Reveal.jsx'
import { useActiveSection } from '../../hooks/useActiveSection.js'
import { setVehicleModel, useVehicleModel } from '../../hooks/useVehicleModel.js'
import { navItems } from '../../data/content.js'
import { site } from '../../config/site.js'

const THEME_KEY = 'velia-theme'

function readTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

/* Control segmentado 2D / 3D reutilizable (cabecera de escritorio y menú móvil) */
function ModelSwitch({ model, tone, className = '' }) {
  const light = tone === 'light' // sobre fondo oscuro (hero transparente)
  const options = [
    { id: '2d', label: '2D', Icon: Square, hint: 'Ilustración vectorial en alzado' },
    { id: '3d', label: '3D', Icon: Box, hint: 'Concepto isométrico tridimensional' },
  ]
  return (
    <div
      role="group"
      aria-label="Modelo del vehículo"
      className={`inline-flex h-11 items-center rounded-full border p-1 transition-colors duration-300 ${
        light ? 'border-white/20 bg-white/10 backdrop-blur-md' : 'border-ink/10 bg-ink/[0.04]'
      } ${className}`}
    >
      {options.map(({ id, label, Icon, hint }) => {
        const selected = model === id
        return (
          <button
            key={id}
            type="button"
            title={hint}
            aria-pressed={selected}
            onClick={() => setVehicleModel(id)}
            className={`inline-flex h-full items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium leading-none transition-all duration-300 2xl:px-3 2xl:text-[12.5px] ${
              selected
                ? 'bg-velia text-white shadow-[0_6px_18px_-8px_rgba(43,107,255,0.9)]'
                : light
                  ? 'text-white/70 hover:bg-white/10 hover:text-white'
                  : 'text-graphite/70 hover:bg-ink/[0.06] hover:text-ink'
            }`}
          >
            <Icon aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.2} />
            {label}
          </button>
        )
      })}
    </div>
  )
}

export default function Header({ ready = true }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(readTheme)
  const vehicleModel = useVehicleModel()
  const ids = useMemo(() => navItems.map((item) => item.id), [])
  const active = useActiveSection(ids)

  // Aplicar el tema al <html> (clase .dark) y actualizar la barra del navegador
  useEffect(() => {
    const root = document.documentElement
    const dark = theme === 'dark'
    root.classList.toggle('dark', dark)
    root.style.colorScheme = dark ? 'dark' : 'light'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', dark ? '#13161c' : '#101114')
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

  // Cabecera transparente al inicio → fondo translúcido con blur al desplazarse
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

  const solid = scrolled || open

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -28, opacity: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
        className={`fixed inset-x-0 top-0 z-[80] transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-smooth ${
          solid
            ? 'border-b border-ink/[0.07] bg-surface/80 shadow-[0_10px_40px_-24px_rgba(16,17,20,0.35)] backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-gradient-to-b from-black/55 via-black/20 to-transparent'
        }`}
      >
        <div
          className={`container-x flex items-center justify-between gap-3 transition-[height] duration-500 ease-smooth xl:px-8 2xl:px-12 ${
            solid ? 'h-[68px]' : 'h-[80px] lg:h-[92px]'
          }`}
        >
          {/* Marca */}
          <a
            href="#inicio"
            aria-label="VELIA — Ir al inicio"
            className="group relative z-10 -ml-1 rounded-lg px-1 py-1.5"
            onClick={() => setOpen(false)}
          >
            <VeliaLogo
              tone={solid ? 'dark' : 'light'}
              markClassName="h-8 w-8 transition-transform duration-500 ease-smooth group-hover:rotate-[72deg] sm:h-9 sm:w-9"
              wordClassName="text-[1.25rem] sm:text-[1.35rem]"
            />
          </a>

          {/* Navegación de escritorio */}
          <nav aria-label="Navegación principal" className="hidden xl:block">
            <ul className="flex items-center">
              {navItems.map((item) => {
                const isActive = active === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`group relative block whitespace-nowrap px-2.5 py-2 text-[14px] font-medium transition-colors duration-300 2xl:px-3.5 2xl:text-[14.5px] ${
                        solid
                          ? isActive
                            ? 'text-ink'
                            : 'text-graphite/75 hover:text-ink'
                          : isActive
                            ? 'text-white'
                            : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-2.5 -bottom-0.5 h-[2px] origin-left rounded-full bg-velia transition-transform duration-300 ease-smooth 2xl:inset-x-3.5 ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Acciones */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Selector de modelo del vehículo: 2D / 3D */}
            <ModelSwitch
              model={vehicleModel}
              tone={solid ? 'dark' : 'light'}
              className="hidden sm:inline-flex"
            />

            {/* Botón alternar tema claro / oscuro */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
              className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                solid
                  ? 'border-ink/10 bg-surface text-ink hover:bg-mist'
                  : 'border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20'
              }`}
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
              className="group hidden items-center gap-2 rounded-full bg-velia px-4 py-3 text-[13.5px] font-medium leading-none text-white shadow-[0_10px_30px_-12px_rgba(43,107,255,0.8)] transition-all duration-300 ease-smooth hover:bg-velia-800 hover:shadow-[0_14px_34px_-12px_rgba(43,107,255,0.9)] active:scale-[0.97] 2xl:px-5 2xl:text-sm md:inline-flex"
            >
              Solicitar información
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {/* Botón de menú móvil */}
            <button
              type="button"
              className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 xl:hidden ${
                solid ? 'border-ink/10 bg-surface text-ink hover:bg-mist' : 'border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20'
              }`}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="relative block h-4 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0.5 h-[1.8px] w-5 rounded-full bg-current transition-all duration-300 ease-smooth ${
                    open ? 'top-1/2 -translate-y-1/2 rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute bottom-0.5 left-0 h-[1.8px] w-5 rounded-full bg-current transition-all duration-300 ease-smooth ${
                    open ? 'bottom-auto top-1/2 -translate-y-1/2 -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Menú móvil a pantalla completa */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            key="menu-movil"
            className="fixed inset-0 z-[75] flex flex-col overflow-y-auto overscroll-contain bg-surface xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-[0.35] [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_70%,transparent)]" />
            <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-velia/15 blur-3xl" />

            <nav aria-label="Navegación móvil" className="container-x relative flex flex-1 flex-col pb-6 pt-24">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } } }}
                className="flex flex-col"
              >
                {navItems.map((item, i) => {
                  const isActive = active === item.id
                  return (
                    <motion.li
                      key={item.id}
                      variants={{
                        hidden: { opacity: 0, y: 26 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
                      }}
                      className="border-b border-ink/[0.08]"
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? 'location' : undefined}
                        className="flex items-center justify-between gap-3 py-3.5"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] tracking-[0.18em] text-graphite/40">
                            0{i + 1}
                          </span>
                          <span
                            className={`text-[1.45rem] font-bold tracking-[-0.03em] sm:text-[1.75rem] ${
                              isActive ? 'text-ink' : 'text-ink/70'
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full transition-colors ${isActive ? 'bg-velia' : 'bg-ink/10'}`}
                        />
                      </a>
                    </motion.li>
                  )
                })}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE, delay: 0.42 }}
                className="mt-auto pt-6"
              >
                <div className="mb-5 flex items-center justify-between gap-4 sm:hidden">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-graphite/60">
                    Vista del vehículo
                  </span>
                  <ModelSwitch model={vehicleModel} tone="dark" />
                </div>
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
                <p className="mt-5 text-sm text-graphite/60">{site.slogan}</p>
                {site.contact.email && (
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="mt-1 inline-block text-sm font-medium text-ink underline decoration-velia decoration-2 underline-offset-4"
                  >
                    {site.contact.email}
                  </a>
                )}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
