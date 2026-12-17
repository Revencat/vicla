import { useRef, useState } from 'react'
import {
  CheckCircle2,
  CircleAlert,
  ImagePlus,
  Info,
  MapPin,
  Plus,
  RotateCcw,
  Send,
  X,
} from 'lucide-react'
import CityMap from './CityMap.jsx'
import { StatusPill, Timeline } from './parts.jsx'
import { CATEGORIES, STREETS, categoryById, formatDate, readImageFile } from './store.js'

const EMPTY_FORM = { streetId: '', number: '', category: '', note: '', photo: null }
const NOTE_MAX = 300
const NOTE_MIN = 10

function focusElement(id) {
  const element = document.getElementById(id)
  if (!element) return
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  element.focus({ preventScroll: true })
  element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
}

function StepLabel({ number, id, title, hint }) {
  return (
    <div className="flex items-start gap-2.5">
      <span
        className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-velia/10 font-mono text-[11px] font-semibold text-velia-700"
        aria-hidden="true"
      >
        {number}
      </span>
      <div>
        <h3 id={id} className="text-[15.5px] font-bold leading-snug tracking-[-0.01em] text-ink">
          {title}
        </h3>
        {hint && <p className="mt-0.5 text-[12.5px] leading-snug text-graphite/60">{hint}</p>}
      </div>
    </div>
  )
}

function FieldError({ id, children }) {
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1.5 text-[13px] leading-snug text-red-600">
      <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  )
}

/* ------------------------------------------------------------------ */
/*  Tarjeta de aviso (listado ciudadano)                               */
/* ------------------------------------------------------------------ */

function ReportCard({ report }) {
  const category = categoryById(report.category)
  const Icon = category.icon
  return (
    <article className="rounded-[22px] border border-ink/[0.08] bg-surface p-4 shadow-[0_1px_2px_rgba(16,17,20,0.04),0_18px_40px_-30px_rgba(16,17,20,0.25)] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[12px] font-semibold tracking-[0.08em] text-ink">{report.id}</span>
          <span
            className={`rounded-full border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] ${
              report.demo
                ? 'border-ink/10 bg-mist text-graphite/60'
                : 'border-velia/30 bg-velia/10 text-velia-700'
            }`}
          >
            {report.demo ? 'Ejemplo' : 'Tu aviso'}
          </span>
        </div>
        <StatusPill status={report.status} />
      </div>

      <div className="mt-3.5 flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-ink">
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[15px] font-bold leading-snug text-ink">
            {report.streetName}
            {report.number ? <span className="font-medium text-graphite/65"> · {report.number}</span> : null}
          </p>
          <p className="mt-0.5 text-[12.5px] text-graphite/60">
            {category.label} · {formatDate(report.createdAt)}
          </p>
        </div>
      </div>

      <p className="mt-3 text-[14px] leading-relaxed text-graphite/80">{report.note}</p>

      {report.photo && (
        <img
          src={report.photo}
          alt={`Foto adjunta del aviso en ${report.streetName}`}
          className="mt-3 h-28 w-auto max-w-full rounded-xl border border-ink/10 object-cover"
          loading="lazy"
        />
      )}

      <div className="mt-4 border-t border-ink/[0.07] pt-4">
        <Timeline report={report} showHint />
      </div>
    </article>
  )
}

/* ------------------------------------------------------------------ */
/*  Panel principal                                                    */
/* ------------------------------------------------------------------ */

export default function CitizenApp({ reports, addReport }) {
  const [tab, setTab] = useState('nuevo')
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [photoError, setPhotoError] = useState('')
  const [photoBusy, setPhotoBusy] = useState(false)
  const [createdId, setCreatedId] = useState(null)
  const formRef = useRef(null)

  const sorted = [...reports].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const created = createdId ? sorted.find((report) => report.id === createdId) || null : null

  const clearError = (key) => {
    setErrors((previous) => (previous[key] ? { ...previous, [key]: undefined } : previous))
  }

  const setField = (key) => (event) => {
    const { value } = event.target
    setForm((previous) => ({ ...previous, [key]: value }))
    clearError(key)
  }

  const selectStreet = (streetId) => {
    setForm((previous) => ({ ...previous, streetId }))
    clearError('streetId')
  }

  const selectCategory = (categoryId) => {
    setForm((previous) => ({ ...previous, category: categoryId }))
    clearError('category')
  }

  const onPhotoChange = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setPhotoError('')
    setPhotoBusy(true)
    try {
      const dataUrl = await readImageFile(file)
      setForm((previous) => ({ ...previous, photo: dataUrl }))
    } catch (error) {
      setPhotoError(error?.message || 'No se ha podido procesar la imagen.')
    } finally {
      setPhotoBusy(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.streetId) nextErrors.streetId = 'Elige la calle en el mapa o en la lista.'
    if (!form.category) nextErrors.category = 'Selecciona el tipo de suciedad.'
    if (form.note.trim().length < NOTE_MIN) {
      nextErrors.note = `Describe brevemente lo que has visto (mínimo ${NOTE_MIN} caracteres).`
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.streetId) focusElement('aviso-calle')
      else if (nextErrors.category) focusElement('aviso-categoria')
      else focusElement('aviso-descripcion')
      return
    }
    const report = addReport(form)
    if (!report) return
    setCreatedId(report.id)
    setForm(EMPTY_FORM)
    setPhotoError('')
    setErrors({})
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  const startAnother = () => {
    setCreatedId(null)
    setForm(EMPTY_FORM)
    setErrors({})
    setPhotoError('')
  }

  return (
    <section aria-label="Canal ciudadano" className="mx-auto w-full max-w-5xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <header>
        <p className="eyebrow text-velia-700">
          <span className="eyebrow-dot" aria-hidden="true" />
          Canal ciudadano
        </p>
        <h2 className="mt-3 max-w-2xl text-[clamp(1.65rem,4.2vw,2.35rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
          ¿Ves suciedad en tu calle? <span className="text-velia-600">Avísanos.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-graphite/70">
          Elige la calle, cuéntanos qué ocurre y sigue el estado de tu aviso. Sin registro y sin dar datos
          personales.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div
          role="group"
          aria-label="Secciones del canal ciudadano"
          className="inline-flex rounded-2xl border border-ink/[0.08] bg-mist/70 p-1"
        >
          <button
            type="button"
            aria-pressed={tab === 'nuevo'}
            onClick={() => {
              setTab('nuevo')
              if (createdId) setCreatedId(null)
            }}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-[13.5px] font-medium transition-all duration-200 ${
              tab === 'nuevo' ? 'bg-surface text-ink shadow-sm' : 'text-graphite/65 hover:text-ink'
            }`}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Nuevo aviso
          </button>
          <button
            type="button"
            aria-pressed={tab === 'avisos'}
            onClick={() => {
              setTab('avisos')
              setCreatedId(null)
            }}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-[13.5px] font-medium transition-all duration-200 ${
              tab === 'avisos' ? 'bg-surface text-ink shadow-sm' : 'text-graphite/65 hover:text-ink'
            }`}
          >
            Mis avisos
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-velia/10 px-1.5 font-mono text-[10.5px] font-semibold text-velia-700">
              {reports.length}
            </span>
          </button>
        </div>
        <p className="inline-flex items-center gap-1.5 text-[12.5px] text-graphite/55">
          <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Guardado solo en este navegador (demo)
        </p>
      </div>

      {/* ------------------------------------------------ Nuevo aviso / éxito */}
      {tab === 'nuevo' &&
        (created ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 rounded-[26px] border border-ink/[0.08] bg-surface p-5 shadow-card sm:p-8"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-velia text-white shadow-[0_16px_40px_-12px_rgba(43,107,255,0.8)]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </span>
            <p className="eyebrow mt-5 text-velia-700">
              <span className="eyebrow-dot" aria-hidden="true" />
              Aviso registrado
            </p>
            <h3 className="mt-2 text-[clamp(1.5rem,3.4vw,2rem)] font-bold leading-tight tracking-[-0.03em] text-ink">
              Aviso enviado
            </h3>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-graphite/75">
              Guarda este código para seguir su estado. En una implantación real, el ayuntamiento recibiría el
              aviso al instante; en esta demo puedes cambiar el estado desde el modo Ayuntamiento.
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-velia/25 bg-velia/[0.06] px-4 py-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-graphite/55">
                Código de seguimiento
              </span>
              <span className="font-mono text-[1.25rem] font-semibold tracking-[0.08em] text-ink">
                {created.id}
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-ink/[0.07] bg-mist/50 p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-panel text-white">
                    {(() => {
                      const Icon = categoryById(created.category).icon
                      return <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    })()}
                  </span>
                  <div>
                    <p className="text-[15px] font-bold leading-snug text-ink">
                      {created.streetName}
                      {created.number ? ` · ${created.number}` : ''}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-graphite/60">
                      {categoryById(created.category).label} · {formatDate(created.createdAt)}
                    </p>
                  </div>
                </div>
                <StatusPill status={created.status} />
              </div>
              <p className="mt-3.5 text-[14px] leading-relaxed text-graphite/80">{created.note}</p>
              {created.photo && (
                <img
                  src={created.photo}
                  alt={`Foto adjunta del aviso en ${created.streetName}`}
                  className="mt-3 h-32 w-auto max-w-full rounded-xl border border-ink/10 object-cover"
                />
              )}
              <div className="mt-5 border-t border-ink/[0.07] pt-4">
                <Timeline report={created} showHint />
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => {
                  setCreatedId(null)
                  setTab('avisos')
                }}
                className="btn-primary w-full sm:w-auto"
              >
                Ver mis avisos
              </button>
              <button
                type="button"
                onClick={startAnother}
                className="btn-outline-dark w-full sm:w-auto"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Enviar otro aviso
              </button>
            </div>
          </div>
        ) : (
          <form
            ref={formRef}
            noValidate
            onSubmit={handleSubmit}
            aria-label="Formulario de aviso ciudadano"
            className="mt-6 grid gap-6 rounded-[26px] border border-ink/[0.08] bg-surface p-4 shadow-card sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-8 lg:p-8"
          >
            {/* Columna 1: ubicación */}
            <div className="flex min-w-0 flex-col gap-4">
              <StepLabel
                number="1"
                id="aviso-calle-label"
                title="¿Dónde está?"
                hint="Toca una calle de la lista para marcarla en el mapa."
              />

              <div className="rounded-[20px] border border-ink/[0.07] bg-mist/40 p-2">
                <CityMap selectedStreet={form.streetId} />
              </div>

              <div
                id="aviso-calle"
                tabIndex={-1}
                role="group"
                aria-labelledby="aviso-calle-label"
                aria-describedby={errors.streetId ? 'aviso-calle-error' : undefined}
                className="rounded-2xl outline-none"
              >
                <div className="flex flex-wrap gap-2">
                  {STREETS.map((street) => {
                    const selected = form.streetId === street.id
                    return (
                      <button
                        key={street.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => selectStreet(street.id)}
                        className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-left text-[13px] font-medium leading-tight transition-all duration-200 ${
                          selected
                            ? 'border-velia bg-velia text-white shadow-[0_8px_20px_-10px_rgba(43,107,255,0.85)]'
                            : 'border-ink/10 bg-surface text-graphite hover:border-velia/45 hover:text-ink'
                        }`}
                      >
                        <MapPin
                          className={`h-3.5 w-3.5 shrink-0 ${selected ? 'text-white' : 'text-graphite/45'}`}
                          aria-hidden="true"
                        />
                        {street.name}
                      </button>
                    )
                  })}
                </div>
                {errors.streetId && <FieldError id="aviso-calle-error">{errors.streetId}</FieldError>}
              </div>

              <div className="rounded-2xl border border-velia/20 bg-velia/[0.05] p-3.5">
                <p className="flex items-start gap-2 text-[12.5px] leading-relaxed text-graphite/70">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-velia-600" aria-hidden="true" />
                  Este formulario es una demostración: el aviso no se envía a ningún ayuntamiento real. Se guarda
                  únicamente en este navegador para que puedas verlo en el panel municipal.
                </p>
              </div>
            </div>

            {/* Columna 2: detalle */}
            <div className="flex min-w-0 flex-col gap-5">
              <div>
                <StepLabel
                  number="2"
                  id="aviso-categoria-label"
                  title="¿Qué has visto?"
                  hint="Elige la opción que mejor describa la suciedad."
                />
                <div
                  id="aviso-categoria"
                  tabIndex={-1}
                  role="group"
                  aria-labelledby="aviso-categoria-label"
                  aria-describedby={errors.category ? 'aviso-categoria-error' : undefined}
                  className="mt-3 grid grid-cols-2 gap-2 rounded-2xl outline-none"
                >
                  {CATEGORIES.map((category) => {
                    const Icon = category.icon
                    const selected = form.category === category.id
                    return (
                      <button
                        key={category.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => selectCategory(category.id)}
                        className={`flex min-h-[64px] flex-col items-start gap-1.5 rounded-2xl border p-3 text-left transition-all duration-200 ${
                          selected
                            ? 'border-velia bg-velia/[0.07] shadow-[0_0_0_3px_rgba(43,107,255,0.12)]'
                            : 'border-ink/10 bg-surface hover:border-velia/40 hover:bg-mist/50'
                        }`}
                      >
                        <span className="flex w-full items-center justify-between gap-2">
                          <span
                            className={`flex h-8 w-8 items-center justify-center rounded-xl transition-colors duration-200 ${
                              selected ? 'bg-velia text-white' : 'bg-mist text-ink'
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          {selected && <CheckCircle2 className="h-4 w-4 text-velia-600" aria-hidden="true" />}
                        </span>
                        <span className="block text-[13.5px] font-semibold leading-tight text-ink">
                          {category.label}
                        </span>
                        <span className="block text-[11.5px] leading-snug text-graphite/55">{category.hint}</span>
                      </button>
                    )
                  })}
                </div>
                {errors.category && <FieldError id="aviso-categoria-error">{errors.category}</FieldError>}
              </div>

              <div>
                <StepLabel
                  number="3"
                  id="aviso-detalle-label"
                  title="Cuéntanos un poco más"
                  hint="Opcional: añade una referencia y una foto."
                />
                <div className="mt-3">
                  <label htmlFor="aviso-numero" className="field-label">
                    Número o referencia <span className="normal-case tracking-normal text-graphite/40">(opcional)</span>
                  </label>
                  <input
                    id="aviso-numero"
                    name="numero"
                    type="text"
                    autoComplete="off"
                    maxLength={60}
                    placeholder="Ej. junto al nº 12, frente al parque…"
                    value={form.number}
                    onChange={setField('number')}
                    className="field-input"
                  />
                </div>

                <div className="mt-4">
                  <div className="mb-2 flex items-baseline justify-between gap-3">
                    <label htmlFor="aviso-descripcion" className="field-label !mb-0">
                      ¿Qué ocurre? <span className="text-velia-600">*</span>
                    </label>
                    <span
                      className={`font-mono text-[11px] ${
                        form.note.length > NOTE_MAX - 40 ? 'text-[#8a5a00]' : 'text-graphite/45'
                      }`}
                      aria-hidden="true"
                    >
                      {form.note.length}/{NOTE_MAX}
                    </span>
                  </div>
                  <textarea
                    id="aviso-descripcion"
                    name="descripcion"
                    rows={4}
                    maxLength={NOTE_MAX}
                    placeholder="Ej. Hay bolsas de basura acumuladas junto al contenedor desde hace dos días."
                    value={form.note}
                    onChange={setField('note')}
                    aria-invalid={Boolean(errors.note)}
                    aria-describedby={errors.note ? 'aviso-descripcion-error' : 'aviso-descripcion-hint'}
                    className={`field-input resize-y ${errors.note ? '!border-red-400 focus:!ring-red-400/15' : ''}`}
                  />
                  {errors.note ? (
                    <FieldError id="aviso-descripcion-error">{errors.note}</FieldError>
                  ) : (
                    <p id="aviso-descripcion-hint" className="mt-2 text-[12.5px] text-graphite/55">
                      Mínimo {NOTE_MIN} caracteres. No incluyas datos personales.
                    </p>
                  )}
                </div>

                <div className="mt-4">
                  <p className="field-label">Foto <span className="normal-case tracking-normal text-graphite/40">(opcional)</span></p>
                  {form.photo ? (
                    <div className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-mist/50 p-3">
                      <img
                        src={form.photo}
                        alt="Vista previa de la foto adjunta"
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[13.5px] font-medium text-ink">Foto lista para adjuntar</p>
                        <p className="mt-0.5 text-[12px] leading-snug text-graphite/55">
                          Se ha reducido en tu dispositivo para ocupar menos espacio.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setForm((previous) => ({ ...previous, photo: null }))}
                        aria-label="Quitar foto"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-surface text-graphite transition-colors hover:border-ink/30 hover:text-ink"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <label
                      className={`inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-ink/20 bg-mist/40 px-4 py-3 text-[13.5px] font-medium text-graphite transition-colors duration-200 hover:border-velia/50 hover:bg-velia/[0.04] hover:text-ink focus-within:border-velia focus-within:ring-4 focus-within:ring-velia/15 ${
                        photoBusy ? 'pointer-events-none opacity-60' : ''
                      }`}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={onPhotoChange}
                        disabled={photoBusy}
                        aria-label="Añadir una foto del lugar"
                      />
                      <ImagePlus className="h-4 w-4 text-velia-600" aria-hidden="true" />
                      {photoBusy ? 'Procesando imagen…' : 'Añadir una foto del lugar'}
                    </label>
                  )}
                  {photoError && <FieldError id="aviso-foto-error">{photoError}</FieldError>}
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-ink/[0.07] pt-5">
                <button type="submit" className="btn-primary group w-full px-7">
                  <Send
                    aria-hidden="true"
                    className="relative z-10 h-[17px] w-[17px] transition-transform duration-300 ease-smooth group-hover:translate-x-0.5"
                  />
                  <span className="relative z-10">Enviar aviso</span>
                </button>
                <p className="text-center text-[12px] leading-relaxed text-graphite/50 sm:text-left">
                  Los campos marcados con <span className="text-velia-600">*</span> son obligatorios.
                </p>
              </div>
            </div>
          </form>
        ))}

      {/* ------------------------------------------------ Listado de avisos */}
      {tab === 'avisos' && (
        <div className="mt-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[16px] font-bold tracking-[-0.01em] text-ink">
              Avisos en este navegador
              <span className="ml-2 font-mono text-[11px] font-medium text-graphite/45">{sorted.length}</span>
            </h3>
            <p className="text-[12.5px] text-graphite/55">Los marcados como «Ejemplo» vienen precargados.</p>
          </div>
          {sorted.length > 0 ? (
            <div className="grid gap-3 lg:grid-cols-2">
              {sorted.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </div>
          ) : (
            <div className="rounded-[22px] border border-dashed border-ink/15 bg-surface p-8 text-center">
              <p className="text-[15px] font-medium text-ink">Todavía no hay avisos.</p>
              <p className="mt-1 text-[13.5px] text-graphite/60">
                Envía el primero desde la pestaña «Nuevo aviso».
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
