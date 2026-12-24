import { ArrowUpRight, Building2, Landmark, Network } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { VeliaMark } from '../Logo.jsx'
import Contours from '../ui/Contours.jsx'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx'
import { audiences } from '../../data/content.js'

const ICONS = {
  ayuntamientos: Landmark,
  empresas: Building2,
  operadores: Network,
}

export default function Audience() {
  return (
    <section id="a-quien" className="relative overflow-hidden bg-mist py-20 text-ink sm:py-28 lg:py-32">
      <Contours className="pointer-events-none absolute inset-x-0 top-0 h-full w-full text-ink/[0.06]" />

      <div className="container-x relative">
        <SectionHeading
          index="07"
          label="A quién nos dirigimos"
          align="center"
          title={
            <>
              Tecnología para quienes
              <br />
              <span className="serif-accent text-velia-600">cuidan de la ciudad.</span>
            </>
          }
          description="Trabajamos con organizaciones que quieren dar el siguiente paso en la limpieza urbana, aprovechando la flota que ya tienen."
        />

        <Stagger className="mt-14 grid gap-4 md:grid-cols-3 lg:mt-16" stagger={0.1}>
          {audiences.map((audience, index) => {
            const Icon = ICONS[audience.id]
            const featured = index === 0
            return (
              <StaggerItem key={audience.id} className="h-full">
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[36px] border p-8 transition-all duration-500 ease-smooth hover:-translate-y-1.5 sm:p-10 ${
                    featured
                      ? 'border-white/10 bg-panel text-white shadow-[0_36px_70px_-36px_rgba(11,13,17,0.7)]'
                      : 'border-ink/12 bg-surface text-ink hover:border-velia/50'
                  }`}
                >
                  {featured && (
                    <>
                      <Contours className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.08]" />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgba(43,107,255,0.34),rgba(43,107,255,0.10)_50%,transparent)]"
                      />
                      <VeliaMark className="pointer-events-none absolute -bottom-8 -right-8 h-44 w-44 text-white/[0.06]" />
                    </>
                  )}

                  <div className="relative flex items-start justify-between">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-500 ease-smooth ${
                        featured
                          ? 'bg-velia text-white group-hover:bg-white group-hover:text-velia'
                          : 'bg-ink text-surface group-hover:bg-velia group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span
                      className={`flex items-baseline gap-1.5 font-serif text-[2.6rem] italic leading-[0.65] ${
                        featured ? 'text-velia-400' : 'text-velia-600'
                      }`}
                    >
                      {audience.index}
                      <span
                        className={`font-mono text-[11px] font-medium not-italic tracking-[0.14em] ${
                          featured ? 'text-white/35' : 'text-graphite/50'
                        }`}
                      >
                        / 03
                      </span>
                    </span>
                  </div>

                  <h3
                    className={`relative mt-8 text-[26px] font-black uppercase leading-[0.94] tracking-[-0.035em] sm:text-[31px] ${
                      featured ? 'text-white' : 'text-ink'
                    }`}
                  >
                    {audience.title}
                  </h3>
                  <p
                    className={`relative mt-3 text-[16px] leading-relaxed ${
                      featured ? 'text-white/65' : 'text-graphite/85'
                    }`}
                  >
                    {audience.description}
                  </p>

                  <ul
                    className={`relative mt-7 space-y-2.5 border-t pt-6 ${
                      featured ? 'border-white/10' : 'border-ink/10'
                    }`}
                  >
                    {audience.points.map((point) => (
                      <li
                        key={point}
                        className={`flex items-center gap-2.5 text-[15px] ${
                          featured ? 'text-white/80' : 'text-ink/80'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${featured ? 'bg-velia-400' : 'bg-velia'}`}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contacto"
                    className={`relative mt-8 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 ${
                      featured ? 'text-white hover:text-velia-400' : 'text-velia-600 hover:text-ink'
                    }`}
                  >
                    Hablemos de tu proyecto
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-[15px] text-graphite">
            ¿Tu organización no encaja en ninguno de estos perfiles?{' '}
            <a
              href="#contacto"
              className="font-bold text-ink underline decoration-velia decoration-2 underline-offset-4 transition-colors hover:text-velia-600"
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
