import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx'
import CityPanorama from '../visuals/CityPanorama.jsx'
import { benefits } from '../../data/content.js'

export default function Benefits() {
  return (
    <section id="beneficios" className="relative overflow-hidden bg-surface py-16 sm:py-24 lg:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-blueprint opacity-70 [mask-image:radial-gradient(70%_80%_at_25%_0%,black,transparent)]"
      />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="06"
            label="Beneficios"
            title={
              <>
                Todo lo que gana tu ciudad
                <br />
                <span className="text-graphite/45">al modernizar su flota.</span>
              </>
            }
          />
          <Reveal delay={0.15} className="max-w-md lg:pb-2">
            <p className="text-[17px] leading-relaxed text-graphite/70">
              Cuatro beneficios directos de transformar los vehículos que ya trabajan en la ciudad en lugar de
              sustituirlos por otros nuevos.
            </p>
          </Reveal>
        </div>

        {/* Registro de beneficios: marco único con celdas separadas por líneas finas */}
        <Stagger className="mt-14 lg:mt-16" stagger={0.09}>
          <div className="overflow-hidden rounded-[28px] border border-ink/[0.08] bg-ink/[0.08] shadow-[0_30px_70px_-55px_rgba(16,17,20,0.4)] sm:rounded-[34px]">
            <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <StaggerItem
                  key={benefit.index}
                  className="group relative flex h-full flex-col bg-surface p-7 transition-colors duration-500 hover:bg-mist/45 sm:p-8"
                >
                  <span className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-graphite/45">
                      Beneficio {benefit.index}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-ink/20 transition-all duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-velia-600"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-stroke-soft mt-7 font-sans text-[3.5rem] font-black leading-none tracking-[-0.06em] text-transparent transition-colors duration-500 group-hover:text-velia group-hover:[-webkit-text-stroke:1.5px_#2B6BFF]"
                  >
                    {benefit.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-6 h-[3px] w-8 rounded-full bg-velia transition-all duration-500 ease-smooth group-hover:w-14"
                  />
                  <h3 className="mt-5 text-[1.2rem] font-bold leading-snug tracking-[-0.025em] text-ink">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-graphite/70">{benefit.description}</p>
                </StaggerItem>
              ))}
            </div>
          </div>
        </Stagger>

        <Reveal y={44} className="mt-6 lg:mt-8">
          <CityPanorama />
        </Reveal>
      </div>
    </section>
  )
}
