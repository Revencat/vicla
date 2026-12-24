import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx'
import LazyMount from '../ui/LazyMount.jsx'
import Contours from '../ui/Contours.jsx'
import ImpactMarquee from '../ui/ImpactMarquee.jsx'
import CityPanorama from '../visuals/CityPanorama.jsx'
import { VeliaMark } from '../Logo.jsx'
import { benefits } from '../../data/content.js'

/* Reserva exactamente la misma caja que CityPanorama mientras su ilustración
   (pesada en SVG) espera fuera del viewport para montarse. */
function CityPanoramaSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="relative isolate overflow-hidden rounded-[32px] border border-white/10 bg-[#070A0E] sm:aspect-[21/9]"
    >
      <div className="relative aspect-[5/4] sm:absolute sm:inset-0" />
      <div className="relative px-5 pb-5 pt-4 sm:absolute sm:bottom-6 sm:left-7 sm:right-7 sm:p-0">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-[15px] font-medium leading-snug text-white sm:text-lg">
            Recorridos autónomos. Supervisión humana. Ciudades más limpias.
          </p>
          <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/40 sm:block">
            Servicio supervisado · Entorno autorizado
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Benefits() {
  return (
    <section id="beneficios" className="relative overflow-hidden bg-surface py-20 text-ink sm:py-28 lg:py-32">
      <Contours className="pointer-events-none absolute -left-48 top-10 hidden h-[860px] w-[860px] text-ink/[0.06] lg:block" />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="06"
            label="Beneficios"
            title={
              <>
                Todo lo que gana tu ciudad
                <br />
                <span className="serif-accent text-velia-600">al modernizar su flota.</span>
              </>
            }
          />
          <Reveal delay={0.15} className="max-w-md lg:pb-2">
            <p className="text-[17px] leading-[1.6] text-graphite sm:text-[18.5px]">
              Cuatro beneficios directos de transformar los vehículos que ya trabajan en la ciudad en lugar de
              sustituirlos por otros nuevos.
            </p>
          </Reveal>
        </div>

        {/* Beneficios */}
        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4" stagger={0.09}>
          {benefits.map((benefit) => (
            <StaggerItem key={benefit.index} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-ink/15 bg-surface p-7 transition-all duration-500 ease-smooth hover:-translate-y-1.5 hover:border-velia hover:bg-velia hover:text-white hover:shadow-[0_34px_60px_-30px_rgba(43,107,255,0.55)] sm:p-9">
                <VeliaMark className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 text-ink/[0.05] transition-colors duration-500 group-hover:text-white/15" />

                <span className="relative flex items-start justify-between gap-3">
                  <span className="font-serif text-[clamp(2.8rem,4vw,3.5rem)] italic leading-[0.68] text-velia-600 transition-colors duration-500 group-hover:text-white">
                    {benefit.index}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-500 group-hover:border-white/40 group-hover:bg-white group-hover:text-velia-600">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </span>

                <h3 className="relative mt-10 text-[21px] font-black uppercase leading-[1.02] tracking-[-0.03em] text-ink transition-colors duration-500 group-hover:text-white">
                  {benefit.title}
                </h3>
                <p className="relative mt-3 text-[16px] leading-relaxed text-graphite/85 transition-colors duration-500 group-hover:text-white/80">
                  {benefit.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal y={44} className="mt-6 lg:mt-8">
          <LazyMount fallback={<CityPanoramaSkeleton />}>
            <CityPanorama />
          </LazyMount>
        </Reveal>
      </div>

      {/* Cierre a todo el ancho con los verbos del servicio */}
      <div className="relative mt-16 -mb-20 sm:-mb-28 lg:mt-24 lg:-mb-32">
        <ImpactMarquee items={['Aprovechar', 'Automatizar', 'Supervisar', 'Modernizar']} tone="blue" speed={40} />
      </div>
    </section>
  )
}
