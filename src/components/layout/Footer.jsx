import { useCallback, useState } from 'react'
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { VeliaLogo, VeliaMark } from '../Logo.jsx'
import LegalModal from '../ui/LegalModal.jsx'
import Contours from '../ui/Contours.jsx'
import ImpactMarquee from '../ui/ImpactMarquee.jsx'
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
    <footer className="relative overflow-hidden bg-velia text-white">
      {/* Fondo azul con contornos: el bloque oscuro emerge como una tarjeta */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Contours animated className="h-full w-full text-white/[0.16]" />
      </div>

      {/* Marquesina de cierre a todo el ancho: el gran gesto tipográfico del pie */}
      <ImpactMarquee
        items={['VELIA', 'Tecnología autónoma', 'Ciudades más limpias']}
        tone="blue"
        speed={40}
        className="relative z-10"
      />

      <div className="container-x relative pb-7 pt-8 sm:pt-10">
        {/* Tarjeta oscura principal */}
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-panel px-5 pb-10 pt-12 text-white sm:rounded-[48px] sm:px-10 sm:pb-10 sm:pt-14 lg:px-14">
          <Contours className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.08]" />
          <VeliaMark className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 text-white/[0.045]" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(43,107,255,0.26),transparent_68%)]"
          />

          {/* Gran llamada editorial */}
          <div className="relative flex flex-col items-center text-center">
            <a href="#inicio" aria-label="VELIA — Volver al inicio" className="inline-block">
              <VeliaLogo
                tone="light"
                markClassName="h-9 w-9 transition-transform duration-700 ease-smooth hover:rotate-180"
                wordClassName="text-[1.25rem]"
              />
            </a>

            <p className="mt-8 max-w-xl font-mono text-[11px] font-medium uppercase leading-relaxed tracking-[0.2em] text-white/50">
              Tecnología autónoma para ciudades más limpias
            </p>

            <h2 className="h-impact mt-5 max-w-[1120px] text-[clamp(2.35rem,6.4vw,6.2rem)] leading-[0.86] text-white">
              Tecnología autónoma para{' '}
              <span className="serif-accent text-velia-400">ciudades más limpias.</span>
            </h2>

            <a
              href="#contacto"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-velia px-7 py-4 text-[12px] font-bold uppercase leading-none tracking-[0.09em] text-white shadow-[0_18px_40px_-18px_rgba(43,107,255,0.95)] transition-colors duration-300 ease-smooth hover:bg-white hover:text-ink"
            >
              Solicitar información
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Marca, navegación y contacto */}
          <div className="relative mt-10 grid gap-10 border-t border-white/10 pt-8 lg:grid-cols-12 lg:gap-8">
            {/* Marca */}
            <div className="lg:col-span-4">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/40">
                VELIA · Retrofit autónomo
              </p>
              <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-white/65">
                Transformamos vehículos municipales de limpieza convencionales en vehículos autónomos.
              </p>
              <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-white/45">
                Inteligencia artificial, sensores y navegación avanzada para una nueva generación de limpieza
                urbana.
              </p>
            </div>

            {/* Navegación */}
            <nav aria-label="Navegación del pie" className="lg:col-span-4">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/40">
                Explorar
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-1 sm:grid-cols-3 lg:mt-5 lg:grid-cols-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-flex items-center whitespace-nowrap py-1.5 text-[14px] font-bold uppercase tracking-[0.02em] text-white/70 transition-colors duration-300 hover:text-velia-400"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/app.html"
                    className="group inline-flex items-center gap-1.5 whitespace-nowrap py-1.5 text-[14px] font-bold uppercase tracking-[0.02em] text-velia-400 transition-colors duration-300 hover:text-white"
                  >
                    App VELIA
                    <span className="rounded-full border border-velia-400/30 bg-velia/15 px-1.5 py-0.5 font-mono text-[9px] font-medium tracking-[0.08em]">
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
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/40">
                Contacto
              </p>
              {channels.length > 0 ? (
                <ul className="mt-5 space-y-4">
                  {channels.map((channel) => {
                    const Icon = CHANNEL_ICONS[channel.key] || Mail
                    const inner = (
                      <>
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/70 transition-colors duration-300 group-hover:border-velia-400/60 group-hover:bg-velia group-hover:text-white">
                          <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                            {channel.label}
                          </span>
                          <span className="mt-1 block break-words text-[15px] font-bold text-white/85 transition-colors duration-300 group-hover:text-velia-400">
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
                  <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/40">
                    Síguenos
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {socials.map((network) => (
                      <li key={network.key}>
                        <a
                          href={network.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-[13px] text-white/70 transition-colors duration-300 hover:border-velia-400/60 hover:text-white"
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
        </div>

        {/* Barra inferior sobre el azul */}
        <div className="relative mt-5 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="text-[13px] font-medium text-white">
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
                    className="-my-1.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-white underline-offset-4 transition-colors duration-300 hover:underline"
                  >
                    {doc.title}
                  </button>
                </li>
              ))}
            </ul>

            <a
              href="#inicio"
              aria-label="Volver arriba"
              className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white transition-all duration-300 ease-smooth hover:bg-white hover:text-velia-800"
            >
              <ArrowUp
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        <p className="relative mt-5 max-w-4xl text-[12.5px] leading-relaxed text-white/85">
          Las interfaces de la Plataforma Digital VELIA mostradas en esta web son maquetas de concepto con
          datos ilustrativos. Los textos legales son plantillas pendientes de completar con los datos
          societarios.
        </p>
      </div>

      <LegalModal doc={legalDoc} onClose={closeLegal} />
    </footer>
  )
}
