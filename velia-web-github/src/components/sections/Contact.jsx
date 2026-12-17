import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, CircleAlert, Loader2, Mail, MapPin, Phone, RotateCcw } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { CornerTicks } from '../ui/Decor.jsx'
import { Reveal } from '../ui/Reveal.jsx'
import { Button } from '../ui/Button.jsx'
import { VeliaMark } from '../Logo.jsx'
import LegalModal from '../ui/LegalModal.jsx'
import { contactFields, site } from '../../config/site.js'
import { EASE } from '../ui/Reveal.jsx'

const INITIAL = { nombre: '', empresa: '', email: '', telefono: '', mensaje: '' }

const CHANNEL_ICONS = { email: Mail, phone: Phone, address: MapPin }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/
const PHONE_RE = /^[+]?[\d\s().-]{7,20}$/

function validate(values, consent) {
  const errors = {}
  if (values.nombre.trim().length < 2) errors.nombre = 'Indica tu nombre y apellidos.'
  if (values.empresa.trim().length < 2) errors.empresa = 'Indica tu empresa o ayuntamiento.'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Introduce un correo electrónico válido.'
  if (values.telefono.trim() && !PHONE_RE.test(values.telefono.trim())) {
    errors.telefono = 'Introduce un teléfono válido (solo números, espacios o prefijo +).'
  }
  if (values.mensaje.trim().length < 10) errors.mensaje = 'Cuéntanos brevemente tu consulta (mínimo 10 caracteres).'
  if (!consent) errors.consent = 'Debes aceptar la política de privacidad para continuar.'
  return errors
}

const FIELD_ORDER = ['nombre', 'empresa', 'email', 'telefono', 'mensaje', 'consent']

export default function Contact() {
  const [values, setValues] = useState(INITIAL)
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | mailto | error | unconfigured
  const [legalDoc, setLegalDoc] = useState(null)

  const closeLegal = useCallback(() => setLegalDoc(null), [])

  const setField = (key) => (event) => {
    const value = event.target.value
    setValues((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const handleBlur = (key) => () => {
    if (key === 'consent') return
    const fresh = validate({ ...values }, consent)
    if (fresh[key]) setErrors((prev) => ({ ...prev, [key]: fresh[key] }))
  }

  const reset = () => {
    setValues(INITIAL)
    setConsent(false)
    setErrors({})
    setStatus('idle')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return

    const found = validate(values, consent)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = FIELD_ORDER.find((key) => found[key])
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    if (honeypot) {
      setStatus('success')
      return
    }

    setStatus('sending')
    const payload = {
      ...values,
      consent: true,
      source: 'velia-web',
      submittedAt: new Date().toISOString(),
    }

    try {
      if (site.contact.formEndpoint) {
        const response = await fetch(site.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        setStatus('success')
      } else if (site.contact.email) {
        const subject = `Solicitud de información · ${values.empresa.trim()}`
        const body = [
          `Nombre y apellidos: ${values.nombre.trim()}`,
          `Empresa o ayuntamiento: ${values.empresa.trim()}`,
          `Correo electrónico: ${values.email.trim()}`,
          `Teléfono: ${values.telefono.trim() || 'No indicado'}`,
          '',
          'Mensaje:',
          values.mensaje.trim(),
        ].join('\n')
        window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        setStatus('mailto')
      } else {
        setStatus('unconfigured')
      }
    } catch {
      setStatus('error')
    }
  }

  const configuredChannels = contactFields
    .map((field) => ({ ...field, value: site.contact[field.key] }))
    .filter((field) => Boolean(field.value))

  const showSuccess = status === 'success' || status === 'mailto' || status === 'unconfigured'

  return (
    <section id="contacto" className="relative overflow-hidden bg-mist py-16 sm:py-24 lg:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint opacity-70 [mask-image:radial-gradient(75%_60%_at_80%_10%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-velia/10 blur-3xl"
      />
      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          {/* Columna editorial */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="08"
              label="Contacto"
              title={
                <>
                  Construyamos juntos el futuro de la{' '}
                  <span className="text-velia-600">limpieza urbana</span>.
                </>
              }
              description="¿Quieres conocer cómo VELIA puede modernizar tu flota de limpieza? Hablemos."
            />

            <Reveal delay={0.2} className="mt-10">
              <p className="eyebrow text-graphite/55">
                <span className="eyebrow-dot" aria-hidden="true" />
                Contacto directo
              </p>
              <ul className="mt-5 space-y-3">
                {configuredChannels.length > 0 ? (
                  configuredChannels.map((channel) => {
                    const Icon = CHANNEL_ICONS[channel.key] || Mail
                    const content = (
                      <>
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-ink transition-all duration-300 group-hover:bg-velia group-hover:text-white">
                          <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-graphite/45">
                            {channel.label}
                          </span>
                          <span className="mt-0.5 block text-[16px] font-medium text-ink transition-colors group-hover:text-velia-600">
                            {channel.value}
                          </span>
                        </span>
                      </>
                    )
                    return (
                      <li key={channel.key}>
                        {channel.href ? (
                          <a href={channel.href(channel.value)} className="group flex items-center gap-4">
                            {content}
                          </a>
                        ) : (
                          <div className="group flex items-center gap-4">{content}</div>
                        )}
                      </li>
                    )
                  })
                ) : (
                  <li className="text-[15px] text-graphite/60">
                    Los datos de contacto se configuran en <code className="rounded bg-mist px-1.5 py-0.5 font-mono text-[13px]">src/config/site.js</code>.
                  </li>
                )}
              </ul>
            </Reveal>

            {/* Tarjeta de marca */}
            <Reveal delay={0.28} className="mt-10">
              <div className="grain relative overflow-hidden rounded-[28px] border border-white/[0.06] bg-panel p-7 text-white sm:rounded-[32px] sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-blueprint-light opacity-50 [mask-image:radial-gradient(80%_70%_at_85%_15%,black,transparent)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-velia/25 blur-3xl"
                />
                <CornerTicks tone="light" inset="inset-4" />
                <VeliaMark className="relative h-10 w-10 animate-spin-slow text-white" />
                <p className="relative mt-5 max-w-xs text-[19px] font-bold leading-snug tracking-[-0.02em]">
                  Tecnología autónoma para ciudades más limpias.
                </p>
                <p className="relative mt-3 max-w-sm text-[14px] leading-relaxed text-white/55">
                  Transformamos vehículos municipales de limpieza convencionales en vehículos autónomos.
                </p>
                <p className="relative mt-6 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                  <span className="whitespace-nowrap">VE · Velocidad</span>
                  <span className="whitespace-nowrap">LI · Limpieza</span>
                  <span className="whitespace-nowrap">A · Autonomía</span>
                </p>
              </div>
            </Reveal>
          </div>

          {/* Formulario */}
          <div className="lg:col-span-7">
            <Reveal y={36}>
              <div className="relative rounded-[32px] border border-ink/[0.08] bg-surface p-6 shadow-[0_45px_95px_-60px_rgba(16,17,20,0.4)] sm:p-9 lg:p-10">
                <CornerTicks tone="dark" inset="inset-4" />
                <AnimatePresence mode="wait" initial={false}>
                  {showSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="flex min-h-[440px] flex-col items-start justify-center"
                      role="status"
                      aria-live="polite"
                    >
                      <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-velia text-white shadow-[0_16px_40px_-12px_rgba(43,107,255,0.8)]">
                        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                      </span>
                      <h3 className="mt-7 text-3xl font-bold tracking-[-0.03em] text-ink">
                        {status === 'success' ? 'Solicitud enviada' : 'Solicitud preparada'}
                      </h3>
                      <p className="mt-4 max-w-md text-[16px] leading-relaxed text-graphite/75">
                        {status === 'success'
                          ? 'Gracias por tu interés. Hemos recibido tu solicitud y nuestro equipo se pondrá en contacto contigo lo antes posible.'
                          : status === 'mailto'
                            ? 'Hemos abierto tu cliente de correo con la solicitud redactada. Solo tienes que pulsar «Enviar» para que nuestro equipo la reciba.'
                            : 'El formulario ha superado la validación, pero el canal de envío aún no está configurado. Define un endpoint o un correo en src/config/site.js.'}
                      </p>
                      <button
                        type="button"
                        onClick={reset}
                        className="group mt-8 inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-surface px-5 py-3 text-[15px] font-medium text-ink transition-all duration-300 hover:border-ink/35 hover:bg-mist"
                      >
                        <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" aria-hidden="true" />
                        Enviar otra solicitud
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      noValidate
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      aria-label="Formulario de solicitud de información"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-graphite/55">
                          Solicitud de información
                        </p>
                        <span className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-graphite/40 sm:inline-flex">
                          <span className="h-1.5 w-1.5 rounded-full bg-velia" aria-hidden="true" />
                          Respuesta personalizada
                        </span>
                      </div>

                      <div className="mt-7 grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-nombre" className="field-label">
                            Nombre y apellidos <span className="text-velia-600">*</span>
                          </label>
                          <input
                            id="contact-nombre"
                            name="nombre"
                            type="text"
                            autoComplete="name"
                            placeholder="Ej. María García López"
                            value={values.nombre}
                            onChange={setField('nombre')}
                            onBlur={handleBlur('nombre')}
                            aria-invalid={Boolean(errors.nombre)}
                            aria-describedby={errors.nombre ? 'contact-nombre-error' : undefined}
                            className={`field-input ${errors.nombre ? '!border-red-400 focus:!ring-red-400/15' : ''}`}
                          />
                          {errors.nombre && <FieldError id="contact-nombre-error" message={errors.nombre} />}
                        </div>

                        <div>
                          <label htmlFor="contact-empresa" className="field-label">
                            Empresa o ayuntamiento <span className="text-velia-600">*</span>
                          </label>
                          <input
                            id="contact-empresa"
                            name="empresa"
                            type="text"
                            autoComplete="organization"
                            placeholder="Ej. Ayuntamiento de…"
                            value={values.empresa}
                            onChange={setField('empresa')}
                            onBlur={handleBlur('empresa')}
                            aria-invalid={Boolean(errors.empresa)}
                            aria-describedby={errors.empresa ? 'contact-empresa-error' : undefined}
                            className={`field-input ${errors.empresa ? '!border-red-400 focus:!ring-red-400/15' : ''}`}
                          />
                          {errors.empresa && <FieldError id="contact-empresa-error" message={errors.empresa} />}
                        </div>

                        <div>
                          <label htmlFor="contact-email" className="field-label">
                            Correo electrónico <span className="text-velia-600">*</span>
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            placeholder="nombre@organizacion.com"
                            value={values.email}
                            onChange={setField('email')}
                            onBlur={handleBlur('email')}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'contact-email-error' : undefined}
                            className={`field-input ${errors.email ? '!border-red-400 focus:!ring-red-400/15' : ''}`}
                          />
                          {errors.email && <FieldError id="contact-email-error" message={errors.email} />}
                        </div>

                        <div>
                          <label htmlFor="contact-telefono" className="field-label">
                            Teléfono <span className="normal-case tracking-normal text-graphite/40">(opcional)</span>
                          </label>
                          <input
                            id="contact-telefono"
                            name="telefono"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder="+34 600 000 000"
                            value={values.telefono}
                            onChange={setField('telefono')}
                            onBlur={handleBlur('telefono')}
                            aria-invalid={Boolean(errors.telefono)}
                            aria-describedby={errors.telefono ? 'contact-telefono-error' : undefined}
                            className={`field-input ${errors.telefono ? '!border-red-400 focus:!ring-red-400/15' : ''}`}
                          />
                          {errors.telefono && <FieldError id="contact-telefono-error" message={errors.telefono} />}
                        </div>

                        <div className="sm:col-span-2">
                          <label htmlFor="contact-mensaje" className="field-label">
                            Mensaje <span className="text-velia-600">*</span>
                          </label>
                          <textarea
                            id="contact-mensaje"
                            name="mensaje"
                            rows={5}
                            placeholder="Cuéntanos sobre tu flota, tu municipio o el proyecto que tienes en mente."
                            value={values.mensaje}
                            onChange={setField('mensaje')}
                            onBlur={handleBlur('mensaje')}
                            aria-invalid={Boolean(errors.mensaje)}
                            aria-describedby={errors.mensaje ? 'contact-mensaje-error' : undefined}
                            className={`field-input resize-y ${errors.mensaje ? '!border-red-400 focus:!ring-red-400/15' : ''}`}
                          />
                          {errors.mensaje && <FieldError id="contact-mensaje-error" message={errors.mensaje} />}
                        </div>
                      </div>

                      {/* Campo trampa para robots */}
                      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                        <label htmlFor="contact-website">No rellenar</label>
                        <input
                          id="contact-website"
                          name="website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={honeypot}
                          onChange={(event) => setHoneypot(event.target.value)}
                        />
                      </div>

                      <div className="mt-6">
                        <label htmlFor="contact-consent" className="flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed text-graphite/75">
                          <input
                            id="contact-consent"
                            name="consent"
                            type="checkbox"
                            checked={consent}
                            onChange={(event) => {
                              setConsent(event.target.checked)
                              if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }))
                            }}
                            aria-invalid={Boolean(errors.consent)}
                            aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                            className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer rounded border-ink/25 accent-velia"
                          />
                          <span>
                            He leído y acepto la{' '}
                            <button
                              type="button"
                              onClick={() => setLegalDoc('privacidad')}
                              className="font-medium text-ink underline decoration-velia decoration-2 underline-offset-2 transition-colors hover:text-velia-600"
                            >
                              política de privacidad
                            </button>{' '}
                            y el tratamiento de mis datos para atender esta solicitud.{' '}
                            <span className="text-velia-600">*</span>
                          </span>
                        </label>
                        {errors.consent && <FieldError id="contact-consent-error" message={errors.consent} />}
                      </div>

                      {status === 'error' && (
                        <div
                          role="alert"
                          className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-[14px] leading-relaxed text-red-800"
                        >
                          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          No se ha podido completar el envío. Inténtalo de nuevo en unos instantes o escríbenos
                          directamente por correo.
                        </div>
                      )}

                      <div className="mt-7 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-[13px] leading-relaxed text-graphite/50">
                          Los campos marcados con <span className="text-velia-600">*</span> son obligatorios.
                        </p>
                        <Button
                          type="submit"
                          variant="primary"
                          icon={status === 'sending' ? undefined : ArrowRight}
                          disabled={status === 'sending'}
                          className="w-full disabled:cursor-wait disabled:opacity-80 sm:w-auto"
                        >
                          {status === 'sending' ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                              Enviando…
                            </>
                          ) : (
                            'Enviar solicitud'
                          )}
                        </Button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <LegalModal doc={legalDoc} onClose={closeLegal} />
    </section>
  )
}

function FieldError({ id, message }) {
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-start gap-1.5 text-[13px] leading-snug text-red-600">
      <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  )
}
