import { useEffect, useState } from 'react'
import { ArrowLeft, Info, Landmark, Moon, Sun, Users } from 'lucide-react'
import { VeliaLogo } from '../components/Logo.jsx'
import CitizenApp from './CitizenApp.jsx'
import MunicipalApp from './MunicipalApp.jsx'
import { THEME_KEY, useReports } from './store.js'

/** Lee el modo inicial de la URL (?modo=ayuntamiento | ciudadania). */
function readMode() {
  if (typeof window === 'undefined') return 'ciudadania'
  const mode = new URLSearchParams(window.location.search).get('modo')
  return mode === 'ayuntamiento' ? 'ayuntamiento' : 'ciudadania'
}

function readTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

const MODES = [
  {
    id: 'ciudadania',
    label: 'Ciudadanía',
    icon: Users,
    title: 'Avisa de suciedad en tu calle · VELIA (demo)',
  },
  {
    id: 'ayuntamiento',
    label: 'Ayuntamiento',
    icon: Landmark,
    title: 'Supervisión de flota · VELIA (demo)',
  },
]

export default function App() {
  const [mode, setMode] = useState(readMode)
  const [theme, setTheme] = useState(readTheme)
  const { reports, storageError, addReport, setReportStatus, resetDemo } = useReports()

  // Tema compartido con la web corporativa (misma clave de localStorage).
  useEffect(() => {
    const dark = theme === 'dark'
    const root = document.documentElement
    root.classList.toggle('dark', dark)
    root.style.colorScheme = dark ? 'dark' : 'light'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', dark ? '#13161c' : '#101114')
  }, [theme])

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== THEME_KEY) return
      if (event.newValue === 'dark' || event.newValue === 'light') setTheme(event.newValue)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event) => {
      try {
        const stored = window.localStorage.getItem(THEME_KEY)
        if (stored === 'dark' || stored === 'light') return
      } catch {
        /* sin acceso a localStorage */
      }
      setTheme(event.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const active = MODES.find((item) => item.id === mode) || MODES[0]
    document.title = active.title
  }, [mode])

  useEffect(() => {
    const onPop = () => setMode(readMode())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try {
      window.localStorage.setItem(THEME_KEY, next)
    } catch {
      /* almacenamiento no disponible */
    }
    setTheme(next)
  }

  const changeMode = (next) => {
    if (next === mode) return
    setMode(next)
    try {
      const url = new URL(window.location.href)
      if (next === 'ayuntamiento') url.searchParams.set('modo', 'ayuntamiento')
      else url.searchParams.delete('modo')
      window.history.replaceState(null, '', url)
    } catch {
      /* sin History API: el modo sigue funcionando en memoria */
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const isMunicipal = mode === 'ayuntamiento'

  return (
    <div className="flex min-h-screen flex-col bg-mist/40 text-ink">
      <a
        href="#app-contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-velia focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      {/* Cabecera de la app */}
      <header className="sticky top-0 z-40 border-b border-ink/[0.07] bg-surface/85 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a
            href="/"
            aria-label="VELIA — Volver a la web corporativa"
            className="group flex min-w-0 items-center gap-2 rounded-xl"
          >
            <VeliaLogo
              tone="dark"
              className="!gap-1.5 sm:!gap-2"
              markClassName="!h-7 !w-7 sm:!h-8 sm:!w-8 transition-transform duration-500 ease-smooth group-hover:rotate-[72deg]"
              wordClassName="!text-[1rem] sm:!text-[1.15rem]"
            />
            <span className="hidden whitespace-nowrap rounded-md border border-ink/12 bg-mist px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-graphite/60 min-[360px]:inline-flex">
              Demo
            </span>
          </a>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
              className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-surface text-ink transition-colors duration-300 hover:bg-mist"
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
              href="/"
              aria-label="Volver a la web de VELIA"
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-ink/10 bg-surface px-3.5 text-[13px] font-medium text-ink transition-colors duration-200 hover:border-velia/50 hover:text-velia-700 sm:px-4"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Volver a la web</span>
              <span className="hidden min-[380px]:inline sm:hidden">Web</span>
            </a>
          </div>
        </div>
      </header>

      {/* Selector de modo + aviso de demo */}
      <div className="mx-auto w-full max-w-[1400px] px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Elegir modo de la app"
            className="grid grid-cols-2 gap-1 rounded-2xl border border-ink/[0.08] bg-mist/70 p-1 sm:inline-flex sm:justify-self-start"
          >
            {MODES.map((item) => {
              const Icon = item.icon
              const selected = mode === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => changeMode(item.id)}
                  className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 text-[14px] font-semibold transition-all duration-200 ${
                    selected
                      ? 'bg-velia text-white shadow-[0_10px_24px_-12px_rgba(43,107,255,0.9)]'
                      : 'text-graphite/70 hover:bg-surface hover:text-ink'
                  }`}
                >
                  <Icon className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden="true" />
                  {item.label}
                </button>
              )
            })}
          </div>

          <p className="flex items-start gap-2 text-[12.5px] leading-snug text-graphite/60 lg:max-w-md lg:text-right">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-velia-600" aria-hidden="true" />
            <span>
              <span className="font-medium text-ink">Prototipo de demostración.</span> Los datos se guardan solo
              en este navegador; no se envían a ningún ayuntamiento.
            </span>
          </p>
        </div>
      </div>

      <main id="app-contenido" className="flex-1">
        {isMunicipal ? (
          <MunicipalApp
            reports={reports}
            setReportStatus={setReportStatus}
            resetDemo={resetDemo}
            storageError={storageError}
          />
        ) : (
          <CitizenApp reports={reports} addReport={addReport} />
        )}
      </main>

      <footer className="mt-4 border-t border-ink/[0.07]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-4 py-6 text-[12px] leading-relaxed text-graphite/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            <span className="font-semibold text-graphite/70">VELIA · App de demostración.</span> No es un servicio
            municipal real. Los vehículos, avisos y estados son datos de ejemplo.
          </p>
          <a
            href="/"
            className="inline-flex w-fit items-center gap-1.5 py-1.5 font-medium text-velia-700 underline decoration-velia/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Volver a la web de VELIA
          </a>
        </div>
      </footer>
    </div>
  )
}
