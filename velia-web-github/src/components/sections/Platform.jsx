import { ArrowUpRight, Bell, Check, History, Info, Map as MapIcon, Route, Truck } from 'lucide-react'
import FitBox from '../ui/FitBox.jsx'
import LazyMount from '../ui/LazyMount.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Contours from '../ui/Contours.jsx'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal.jsx'
import { ButtonLink } from '../ui/Button.jsx'
import { VeliaMark } from '../Logo.jsx'
import FleetDashboard, { FleetMap } from '../platform/FleetDashboard.jsx'

const FEATURES = [
  'Mapa de la ciudad',
  'Ubicación de los vehículos',
  'Rutas de limpieza',
  'Estado de cada vehículo',
  'Nivel de batería',
  'Alertas técnicas',
  'Historial de recorridos',
]

/* Líneas de trabajo en estudio (procedentes del plan de negocio; no son servicios en producción) */
const ROADMAP = [
  {
    index: 'A',
    title: 'Modelo de servicio',
    text: 'Exploramos fórmulas de cuota mensual o pago por servicio como alternativa a la inversión inicial.',
  },
  {
    index: 'B',
    title: 'App ciudadana',
    text: 'Canal para que la ciudadanía señale zonas que necesitan limpieza e integrar esos avisos en la planificación.',
    cta: 'Abrir la app (demo)',
    href: '/app.html?modo=ciudadania',
  },
  {
    index: 'C',
    title: 'Mapas colaborativos',
    text: 'Estudiamos compartir imágenes de las cámaras con plataformas de mapas para mejorar la información urbana.',
  },
  {
    index: 'D',
    title: 'Tecnología abierta',
    text: 'Valoramos apoyarnos en software de código abierto para acelerar el desarrollo del sistema autónomo.',
  },
]

/* ------------------------------------------------------------------ */
/*  Maqueta de teléfono móvil (concepto de interfaz)                   */
/*  Clara en modo claro (marco plateado cálido) y oscura en modo oscuro */
/* ------------------------------------------------------------------ */

function PhoneMock() {
  return (
    <div className="w-[236px] overflow-hidden rounded-[42px] border-[7px] border-[#D6D2C7] bg-[#EDEAE2] shadow-[0_50px_80px_-36px_rgba(20,21,24,0.35)] dark:border-[#1B1F24] dark:bg-[#0B0E11] dark:shadow-[0_50px_80px_-30px_rgba(0,0,0,0.85)]">
      <div className="relative flex h-[486px] flex-col overflow-hidden rounded-[34px] bg-surface px-3.5 pt-2.5 text-ink dark:bg-[#0A0D10] dark:text-white">
        {/* barra de estado */}
        <div className="flex items-center justify-between px-1.5">
          <span className="text-[10px] font-medium text-graphite dark:text-white/70">9:41</span>
          <span className="h-4 w-16 rounded-full bg-ink/10 dark:bg-[#15191E]" />
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-graphite/60 dark:bg-white/60" />
            <span className="h-1.5 w-2.5 rounded-sm bg-graphite/60 dark:bg-white/60" />
            <span className="h-2 w-3.5 rounded-sm border border-graphite/60 dark:border-white/60" />
          </span>
        </div>

        {/* cabecera */}
        <div className="mt-4 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <VeliaMark className="h-4 w-4 text-ink dark:text-white" />
            <span className="text-[11px] font-black tracking-[0.2em]">VELIA</span>
          </span>
          <span className="rounded-full bg-ink/[0.05] px-2 py-0.5 text-[9px] font-medium text-graphite dark:bg-white/[0.06] dark:text-white/45">
            Móvil
          </span>
        </div>

        {/* vehículo seleccionado */}
        <div className="mt-3.5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-graphite dark:text-white/40">V-01</p>
            <p className="text-[13px] font-bold leading-tight">Barredora · Unidad 01</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2B6BFF]/10 px-2 py-1 text-[9.5px] font-medium text-[#1E4FD8] dark:bg-[#2B6BFF]/15 dark:text-[#9CC4FF]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2B6BFF] opacity-70 dark:bg-[#6EA8FF]" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#2B6BFF] dark:bg-[#6EA8FF]" />
            </span>
            Limpiando
          </span>
        </div>

        {/* mapa */}
        <div className="mt-3 h-[148px] overflow-hidden rounded-2xl">
          <LazyMount className="h-full">
            <FleetMap compact />
          </LazyMount>
        </div>

        {/* estado */}
        <div className="mt-3 rounded-2xl bg-white p-3 shadow-[inset_0_0_0_1px_rgba(20,21,24,0.06)] dark:bg-white/[0.05] dark:shadow-none">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-graphite dark:text-white/50">Batería</span>
            <span className="text-[11px] font-medium tabular-nums">62%</span>
          </div>
          <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-ink/10 dark:bg-white/10">
            <span className="block h-full w-[62%] rounded-full bg-[#2B6BFF]" />
          </span>
          <div className="mt-3 flex items-center justify-between text-[11px]">
            <span className="text-graphite dark:text-white/50">Ruta 3 de 5</span>
            <span className="text-ink/80 dark:text-white/80">Av. del Parque</span>
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#2B6BFF]/[0.08] px-2.5 py-2 dark:bg-[#2B6BFF]/10">
            <Check className="h-3 w-3 text-[#1E4FD8] dark:text-[#9CC4FF]" strokeWidth={2.5} />
            <span className="text-[10.5px] text-velia-700 dark:text-[#B9D6FF]">Sin incidencias críticas</span>
          </div>
        </div>

        {/* navegación inferior */}
        <div className="mb-2 mt-auto flex items-center justify-around rounded-2xl bg-white px-2 py-2.5 shadow-[inset_0_0_0_1px_rgba(20,21,24,0.06)] dark:bg-white/[0.05] dark:shadow-none">
          {[MapIcon, Route, Truck, Bell, History].map((Icon, i) => (
            <span
              key={i}
              className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                i === 0
                  ? 'bg-[#2B6BFF]/10 text-[#1E4FD8] dark:bg-[#2B6BFF]/15 dark:text-[#9CC4FF]'
                  : 'text-graphite/70 dark:text-white/35'
              }`}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Sección                                                           */
/* ------------------------------------------------------------------ */

export default function Platform() {
  return (
    <section
      id="plataforma"
      className="relative overflow-hidden bg-mist py-20 text-ink dark:bg-panel dark:text-white sm:py-28 lg:py-32"
    >
      {/* Fondo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Contours className="absolute inset-0 h-full w-full text-ink/[0.055] dark:text-white/[0.06]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_82%,rgba(43,107,255,0.09),transparent_65%)] dark:bg-[radial-gradient(70%_50%_at_50%_82%,rgba(43,107,255,0.16),transparent_65%)]" />
      </div>

      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              index="05"
              label="Plataforma digital VELIA · Concepto"
              tone="auto"
              titleClassName="!text-[clamp(2rem,3.8vw,3.6rem)]"
              title={
                <>
                  Toda la información de tus vehículos,{' '}
                  <span className="serif-accent text-velia-600 dark:text-velia-400">
                    conectada en una única plataforma.
                  </span>
                </>
              }
            />
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <Reveal delay={0.15}>
              <p className="text-[17px] leading-[1.6] text-graphite dark:text-white/65 sm:text-[18.5px]">
                Visualiza en un solo lugar dónde está cada vehículo, qué ruta está realizando, su estado y su
                nivel de batería. La información que necesitas para supervisar la operación, al alcance de un
                vistazo.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <ul className="mt-5 flex flex-wrap gap-2">
                {FEATURES.map((feature) => (
                  <li
                    key={feature}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-surface/80 px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink/75 dark:border-white/10 dark:bg-white/[0.045] dark:text-white/70"
                  >
                    <Check
                      className="h-3 w-3 text-velia-600 dark:text-velia-400"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Aviso de concepto */}
        <Reveal delay={0.1} className="mt-12 flex justify-center lg:mt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-velia/25 bg-velia/[0.08] px-4 py-2 text-center text-[12.5px] text-velia-700 dark:border-velia-400/25 dark:bg-velia/15 dark:text-velia-400">
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Propuesta de plataforma · Concepto de interfaz no comercializado
          </p>
        </Reveal>

        {/* Dispositivos */}
        <Stagger className="mt-10 lg:mt-14" stagger={0.15} amount={0.12}>
          <StaggerItem y={48}>
            <FitBox width={1144} height={772} maxScale={1} className="hidden lg:block">
              <div className="relative">
                {/* Portátil */}
                <div className="relative w-[1144px]">
                  <div className="relative rounded-t-[26px] border border-b-0 border-ink/10 bg-gradient-to-b from-[#F9F7F2] to-[#DDD9CE] p-[12px] pb-[12px] shadow-[0_60px_120px_-48px_rgba(20,21,24,0.35)] dark:border-white/10 dark:from-[#23282E] dark:to-[#16191D] dark:shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)]">
                    <div className="flex h-[22px] items-center justify-between px-3">
                      <span className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-ink/15 dark:bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-ink/10 dark:bg-white/10" />
                        <span className="h-2 w-2 rounded-full bg-ink/10 dark:bg-white/10" />
                      </span>
                      <span className="h-[5px] w-[5px] rounded-full bg-ink/25 dark:bg-white/25" aria-hidden="true" />
                      <span className="text-[10px] font-medium text-graphite dark:text-white/30">
                        Plataforma VELIA · Concepto
                      </span>
                    </div>
                    <div className="relative aspect-[1120/700] w-[1120px] overflow-hidden rounded-[12px] border border-ink/15 bg-surface dark:border-black/70 dark:bg-[#0C0F12]">
                      <LazyMount className="absolute inset-0">
                        <FleetDashboard />
                      </LazyMount>
                      {/* reflejo de pantalla */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[12px] bg-[linear-gradient(115deg,rgba(255,255,255,0.32)_0%,rgba(255,255,255,0)_32%)] dark:bg-[linear-gradient(115deg,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0)_32%)]"
                      />
                    </div>
                  </div>
                  {/* Base */}
                  <div className="relative left-1/2 h-[19px] w-[107%] -translate-x-1/2 rounded-b-[20px] bg-gradient-to-b from-[#CFCABE] via-[#E6E2D8] to-[#B8B3A7] shadow-[0_40px_60px_-24px_rgba(20,21,24,0.35)] dark:from-[#3B424A] dark:via-[#262B31] dark:to-[#14171A] dark:shadow-[0_40px_60px_-20px_rgba(0,0,0,0.85)]">
                    <span className="absolute left-1/2 top-0 h-[7px] w-[132px] -translate-x-1/2 rounded-b-[10px] bg-[#B5B0A4] dark:bg-[#0D1013]" />
                  </div>
                </div>

                {/* Teléfono superpuesto (pantallas grandes) */}
                <div className="absolute -bottom-[34px] right-[-92px] hidden origin-bottom-right rotate-[3deg] scale-[0.9] xl:block">
                  <PhoneMock />
                </div>
              </div>
            </FitBox>

            {/* En pantallas pequeñas se muestra solo la app móvil a tamaño legible */}
            <div className="flex flex-col items-center gap-6 lg:mt-10 xl:hidden">
              <PhoneMock />
              <a
                href="/app.html"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3.5 text-[11.5px] font-bold uppercase leading-none tracking-[0.08em] text-surface transition-colors duration-300 ease-smooth hover:bg-ink/85 dark:bg-white dark:text-[#141518] dark:hover:bg-white/90"
              >
                Abrir la app VELIA (demo)
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </StaggerItem>
        </Stagger>

        {/* Acceso a la app funcional */}
        <Reveal delay={0.1}>
          <div className="mt-12 hidden flex-col items-center gap-4 sm:mt-14 xl:flex">
            <ButtonLink href="/app.html" variant="primary" icon={ArrowUpRight} className="px-7">
              Probar la app VELIA (demo)
            </ButtonLink>
            <p className="max-w-xl text-center text-[13.5px] leading-relaxed text-graphite dark:text-white/50">
              Réplica funcional de la app móvil: supervisión de flota para el ayuntamiento y canal ciudadano
              para avisar de suciedad en una calle. Datos de ejemplo guardados solo en tu navegador.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-12 max-w-3xl text-center text-[13.5px] leading-relaxed text-graphite dark:text-white/40 lg:mt-16">
            Interfaz de concepto. La Plataforma Digital VELIA es una propuesta en fase de definición y no es un
            producto comercializado actualmente. Los datos e indicadores que aparecen en las maquetas son
            ficticios y se muestran únicamente con fines ilustrativos.
          </p>
        </Reveal>

        {/* Líneas de evolución (en exploración) */}
        <Reveal delay={0.12} className="mt-14 lg:mt-20">
          <div className="overflow-hidden rounded-[28px] border border-ink/10 bg-surface dark:border-white/10 dark:bg-white/[0.045]">
            <div className="flex flex-col gap-2 border-b border-ink/10 px-6 py-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p className="eyebrow text-graphite dark:text-white/60">
                <span className="eyebrow-dot" aria-hidden="true" />
                Líneas de evolución
              </p>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-velia-600 dark:text-velia-400">
                En exploración · No disponibles comercialmente
              </span>
            </div>
            <ul className="grid divide-y divide-ink/10 dark:divide-white/10 sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
              {ROADMAP.map((item) => (
                <li key={item.index} className="flex flex-col gap-3 p-6 sm:p-7">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-velia font-mono text-[12px] font-medium text-white">
                    {item.index}
                  </span>
                  <h3 className="text-[16px] font-black uppercase leading-snug tracking-[-0.015em] text-ink dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-graphite dark:text-white/55">{item.text}</p>
                  {item.href && (
                    <a
                      href={item.href}
                      className="group/link mt-auto inline-flex w-fit items-center gap-1.5 pt-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-velia-600 underline decoration-velia/40 underline-offset-4 transition-colors duration-300 hover:text-ink hover:decoration-ink dark:text-velia-400 dark:decoration-velia-400/40 dark:hover:text-white dark:hover:decoration-white"
                    >
                      {item.cta}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-center text-[13px] leading-relaxed text-graphite dark:text-white/35">
            Estas líneas proceden de nuestro plan de negocio y son hipótesis de trabajo en estudio, no servicios
            disponibles ni compromisos comerciales.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
