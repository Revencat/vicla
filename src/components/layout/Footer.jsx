import { useCallback, useState } from 'react'
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { VeliaLogo, VeliaMark } from '../Logo.jsx'
import LegalModal from '../ui/LegalModal.jsx'
import { navItems } from '../../data/content.js'
import { contactFields, site, socialNetworks } from '../../config/site.js'
import { legalDocuments } from '../../config/legal.js'

const CHANNEL_ICONS = { email: Mail, phone: Phone, address: MapPin }
const YEAR = new Date().getFullYear()

export default function Footer() {
  const [legalDoc, setLegalDoc] = useState(null)
  const closeLegal = useCallback(() => setLegalDoc(null), [])
  const year = YEAR

  const channels = contactFields
    .map((field) => ({ ...field, value: site.contact[field.key] }))
    .filter((field) => Boolean(field.value))

  const socials = socialNetworks
    .map((network) => ({ ...network, url: site.social[network.key] }))
    .filter((network) => Boolean(network.url))

  return (
    <footer className="grain relative overflow-hidden bg-panel text-white">
      {/* Fondo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_0%,rgba(43,107,255,0.14),transparent_65%)]" />
        <div className="absolute inset-0 bg-dot-grid-light opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="container-x relative">
        {/* Fila superior */}
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Marca */}
          <div className="lg:col-span-5">
            <a href="#inicio" aria-label="VELIA — Volver al inicio" className="inline-block">
              <VeliaLogo
                tone="light"
                markClassName="h-10 w-10 transition-transform duration-700 ease-smooth hover:rotate-180"
                wordClassName="text-[1.5rem]"
              />
            </a>
            <p className="mt-6 max-w-sm text-[1.35rem] font-bold leading-snug tracking-[-0.025em] text-white">
              Tecnología autónoma para ciudades más limpias.
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/50">
              Transformamos vehículos municipales de limpieza convencionales en vehículos autónomos.
            </p>

            <a
              href="#contacto"
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-[14.5px] font-medium text-white transition-all duration-300 ease-smooth hover:border-velia hover:bg-velia"
            >
              Solicitar información
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Navegación */}
          <nav aria-label="Navegación del pie" className="lg:col-span-2 lg:col-start-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">Explorar</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-0.5 sm:grid-cols-3 lg:mt-5 lg:block lg:space-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group inline-flex items-center gap-2 py-1.5 text-[15px] text-white/65 transition-colors duration-300 hover:text-white lg:py-0"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-velia transition-all duration-300 ease-smooth group-hover:w-3"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/app.html"
                  className="group inline-flex items-center gap-1.5 py-1.5 text-[15px] font-medium text-velia-400 transition-colors duration-300 hover:text-white lg:py-0"
                >
                  App VELIA
                  <span className="rounded border border-velia/40 px-1 py-px font-mono text-[9px] uppercase tracking-[0.12em]">
                    demo
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            </ul>
          </nav>

          {/* Contacto */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">Contacto</p>
            {channels.length > 0 ? (
              <ul className="mt-5 space-y-4">
                {channels.map((channel) => {
                  const Icon = CHANNEL_ICONS[channel.key] || Mail
                  const inner = (
                    <>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/70 transition-colors duration-300 group-hover:border-velia/50 group-hover:text-velia-400">
                        <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block break-words text-[15px] text-white/80 transition-colors duration-300 group-hover:text-white">
                          {channel.value}
                        </span>
                      </span>
                    </>
                  )
                  return (
                    <li key={channel.key}>
                      {channel.href ? (
                        <a href={channel.href(channel.value)} className="group flex items-start gap-3.5">
                          {inner}
                        </a>
                      ) : (
                        <div className="group flex items-start gap-3.5">{inner}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="mt-5 text-[14.5px] leading-relaxed text-white/45">
                Los datos de contacto aún no están configurados.
              </p>
            )}

            {socials.length > 0 && (
              <div className="mt-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">Síguenos</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {socials.map((network) => (
                    <li key={network.key}>
                      <a
                        href={network.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-1.5 text-[13px] text-white/70 transition-colors duration-300 hover:border-velia hover:text-white"
                      >
                        {network.label}
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Marca de agua gigante */}
        <div aria-hidden="true" className="pointer-events-none relative select-none pt-4">
          <div className="flex items-center justify-center gap-[0.05em] overflow-hidden text-white/[0.045]">
            <VeliaMark className="h-[12vw] max-h-[190px] w-[12vw] max-w-[190px] shrink-0" />
            <span className="whitespace-nowrap pr-[0.08em] text-[15.5vw] font-black leading-[0.8] tracking-[0.08em]">
              VELIA
            </span>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="relative flex flex-col gap-5 border-t border-white/[0.08] py-7 md:flex-row md:items-center md:justify-between">
          <p className="text-[13px] text-white/40">
            © {year} VELIA — Tecnología autónoma para ciudades más limpias.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {Object.entries(legalDocuments).map(([key, doc]) => (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => setLegalDoc(key)}
                    aria-haspopup="dialog"
                    className="-my-1.5 py-1.5 text-[13px] text-white/50 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
                  >
                    {doc.title}
                  </button>
                </li>
              ))}
            </ul>

            <a
              href="#inicio"
              aria-label="Volver arriba"
              className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white/60 transition-all duration-300 ease-smooth hover:border-velia hover:bg-velia hover:text-white"
            >
              <ArrowUp
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        <p className="relative pb-6 text-[11.5px] leading-relaxed text-white/25">
          Las interfaces de la Plataforma Digital VELIA mostradas en esta web son maquetas de concepto con
          datos ilustrativos. Los textos legales son plantillas pendientes de completar con los datos
          societarios.
        </p>
      </div>

      <LegalModal doc={legalDoc} onClose={closeLegal} />
    </footer>
  )
}
