import { ArrowUpRight, Building2, Landmark, Network } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { VeliaMark } from '../Logo.jsx'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx'
import { audiences } from '../../data/content.js'

const ICONS = {
  ayuntamientos: Landmark,
  empresas: Building2,
  operadores: Network,
}

export default function Audience() {
  return (
    <section id="a-quien" className="relative overflow-hidden bg-mist py-16 sm:py-24 lg:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-blueprint opacity-80 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="container-x relative">
        <SectionHeading
          index="07"
          label="A quién nos dirigimos"
          align="center"
          title={
            <>
              Tecnología para quienes
              <br />
              <span className="text-graphite/45">cuidan de la ciudad.</span>
            </>
          }
          description="Trabajamos con organizaciones que quieren dar el siguiente paso en la limpieza urbana, aprovechando la flota que ya tienen."
        />

        <Stagger
          className="mt-14 overflow-hidden rounded-[28px] border border-ink/[0.08] bg-surface shadow-[0_40px_90px_-60px_rgba(16,17,20,0.45)] sm:rounded-[34px] lg:mt-16"
          stagger={0.1}
        >
          <div className="grid divide-y divide-ink/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
            {audiences.map((audience, index) => {
              const Icon = ICONS[audience.id]
              const featured = index === 0
              return (
                <StaggerItem
                  key={audience.id}
                  className={`group relative flex h-full flex-col overflow-hidden p-7 transition-colors duration-500 sm:p-9 ${
                    featured ? 'bg-panel text-white' : 'bg-surface hover:bg-mist/40'
                  }`}
                >
                  {featured && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-velia/25 blur-3xl"
                      />
                      <VeliaMark className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 text-white/[0.05]" />
                    </>
                  )}

                  <div className="relative flex items-start justify-between">
                    <span
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 ease-smooth ${
                        featured
                          ? 'bg-white/10 text-white group-hover:bg-velia group-hover:text-white'
                          : 'bg-mist text-ink group-hover:bg-panel group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono text-[11px] tracking-[0.2em] transition-colors duration-300 ${
                        featured ? 'text-velia-400' : 'text-graphite/35 group-hover:text-velia-700'
                      }`}
                    >
                      {audience.index} <span className={featured ? 'text-white/30' : 'text-graphite/25'}>/ 03</span>
                    </span>
                  </div>

                  <h3
                    className={`relative mt-7 text-[1.5rem] font-bold leading-tight tracking-[-0.03em] ${
                      featured ? 'text-white' : 'text-ink'
                    }`}
                  >
                    {audience.title}
                  </h3>
                  <p
                    className={`relative mt-3 text-[15.5px] leading-relaxed ${
                      featured ? 'text-white/65' : 'text-graphite/70'
                    }`}
                  >
                    {audience.description}
                  </p>

                  <ul
                    className={`relative mt-6 space-y-2.5 border-t pt-6 ${
                      featured ? 'border-white/10' : 'border-ink/[0.07]'
                    }`}
                  >
                    {audience.points.map((point) => (
                      <li
                        key={point}
                        className={`flex items-center gap-2.5 text-[14.5px] ${
                          featured ? 'text-white/80' : 'text-graphite/80'
                        }`}
                      >
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-velia" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contacto"
                    className={`relative mt-8 inline-flex w-fit items-center gap-2 text-[14.5px] font-medium transition-colors duration-300 ${
                      featured ? 'text-white hover:text-velia-400' : 'text-ink hover:text-velia-600'
                    }`}
                  >
                    Hablemos de tu proyecto
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </StaggerItem>
              )
            })}
          </div>
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-[15px] text-graphite/60">
            ¿Tu organización no encaja en ninguno de estos perfiles?{' '}
            <a
              href="#contacto"
              className="font-medium text-ink underline decoration-velia decoration-2 underline-offset-4 transition-colors hover:text-velia-600"
            >
              Cuéntanos tu caso
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}
