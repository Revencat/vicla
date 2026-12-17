import { useEffect, useState } from 'react'
import { Armchair, Droplets, Leaf, MoreHorizontal, SprayCan, Trash2 } from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  Almacenamiento local de la demo                                    */
/* ------------------------------------------------------------------ */

export const STORAGE_KEY = 'velia-app-v1'
export const THEME_KEY = 'velia-theme'

/* ------------------------------------------------------------------ */
/*  Mapa: calles y datos de ejemplo                                    */
/* ------------------------------------------------------------------ */

/**
 * Coordenadas en porcentaje sobre un lienzo de 600 × 520 unidades.
 * `d` es el trazado SVG que se resalta al elegir la calle.
 */
export const STREETS = [
  {
    id: 'mayor',
    name: 'Calle Mayor',
    kind: 'road',
    d: 'M -10 280 H 610',
    pin: { x: 24.5, y: 53.85 },
  },
  {
    id: 'parque',
    name: 'Av. del Parque',
    kind: 'road',
    d: 'M -10 362 L 610 148',
    pin: { x: 58.33, y: 45.7 },
  },
  {
    id: 'norte',
    name: 'Ronda Norte',
    kind: 'road',
    d: 'M -10 128 H 610',
    pin: { x: 86.7, y: 24.6 },
  },
  {
    id: 'sur',
    name: 'Ronda Sur',
    kind: 'road',
    d: 'M -10 430 H 610',
    pin: { x: 55, y: 82.7 },
  },
  {
    id: 'constitucion',
    name: 'Av. de la Constitución',
    kind: 'road',
    d: 'M 215 -10 V 530',
    pin: { x: 35.83, y: 90.4 },
  },
  {
    id: 'rio',
    name: 'Calle del Río',
    kind: 'road',
    d: 'M 465 -10 V 530',
    pin: { x: 77.5, y: 57.7 },
  },
  {
    id: 'alameda',
    name: 'Paseo de la Alameda',
    kind: 'road',
    d: 'M 352 360 H 448',
    pin: { x: 66.67, y: 69.23 },
  },
  {
    id: 'ayuntamiento',
    name: 'Plaza del Ayuntamiento',
    kind: 'area',
    d: 'M 276 58 H 344 V 112 H 276 Z',
    pin: { x: 51.67, y: 16.35 },
  },
]

export const CATEGORIES = [
  {
    id: 'residuos',
    label: 'Bolsas o restos',
    hint: 'Basura acumulada junto a contenedores o en la acera',
    icon: Trash2,
  },
  { id: 'hojas', label: 'Hojas o ramas', hint: 'Restos vegetales que necesitan barrido', icon: Leaf },
  {
    id: 'vertidos',
    label: 'Vertidos o manchas',
    hint: 'Líquidos, pintura o manchas en la calzada',
    icon: Droplets,
  },
  {
    id: 'mobiliario',
    label: 'Mobiliario dañado',
    hint: 'Papeleras, bancos o señales deteriorados',
    icon: Armchair,
  },
  { id: 'pintadas', label: 'Pintadas', hint: 'Graffiti en fachadas, muros o mobiliario', icon: SprayCan },
  { id: 'otros', label: 'Otros', hint: 'Cualquier otra incidencia de limpieza', icon: MoreHorizontal },
]

export const categoryById = (id) => CATEGORIES.find((category) => category.id === id) || CATEGORIES[CATEGORIES.length - 1]
export const streetById = (id) => STREETS.find((street) => street.id === id) || null

/* ------------------------------------------------------------------ */
/*  Estados del aviso ciudadano                                        */
/* ------------------------------------------------------------------ */

export const STATUS_FLOW = ['recibido', 'revision', 'programado', 'resuelto']

export const STATUS_META = {
  recibido: {
    label: 'Recibido',
    hint: 'El aviso ha llegado al ayuntamiento y está pendiente de revisión.',
    pill: 'border-ink/15 bg-mist text-graphite',
    dot: 'bg-graphite/55',
    stepActive: 'bg-ink/70',
  },
  revision: {
    label: 'En revisión',
    hint: 'El equipo municipal está comprobando la incidencia sobre el terreno.',
    pill: 'border-[#F2B33D]/45 bg-[#F2B33D]/12 text-[#8a5a00] dark:text-[#F5C15E]',
    dot: 'bg-[#F2B33D]',
    stepActive: 'bg-[#F2B33D]',
  },
  programado: {
    label: 'Programado',
    hint: 'La incidencia se ha incluido en la planificación de limpieza.',
    pill: 'border-velia/35 bg-velia/10 text-velia-700',
    dot: 'bg-velia-400',
    stepActive: 'bg-velia-400',
  },
  resuelto: {
    label: 'Resuelto',
    hint: 'La incidencia se ha limpiado o reparado.',
    pill: 'border-transparent bg-velia text-white',
    dot: 'bg-white',
    stepActive: 'bg-velia',
  },
}

/* ------------------------------------------------------------------ */
/*  Flota (datos de ejemplo, estáticos)                                */
/* ------------------------------------------------------------------ */

export const VEHICLES = [
  {
    id: 'V-01',
    name: 'Barredora · Unidad 01',
    statusKey: 'limpiando',
    status: 'Limpiando',
    battery: 62,
    route: 'Ruta 3 de 5',
    zone: 'Av. del Parque',
    note: 'Recorrido autónomo supervisado',
    x: 58.33,
    y: 45.7,
    tone: 'brand',
  },
  {
    id: 'V-02',
    name: 'Barredora · Unidad 02',
    statusKey: 'supervision',
    status: 'En supervisión',
    battery: 38,
    route: 'Ruta 1 de 4',
    zone: 'Ronda Norte',
    note: 'Revisión del sensor trasero',
    x: 16.67,
    y: 24.6,
    tone: 'amber',
  },
  {
    id: 'V-03',
    name: 'Barredora · Unidad 03',
    statusKey: 'carga',
    status: 'En carga',
    battery: 84,
    route: 'Ruta 2 de 3',
    zone: 'Casco histórico',
    note: 'Base de carga · disponible a las 15:10',
    x: 84.2,
    y: 82.7,
    tone: 'blue',
  },
]

export const TONES = {
  brand: {
    dot: 'bg-[#6EA8FF]',
    ring: 'bg-[#6EA8FF]/25',
    pill: 'bg-[#2B6BFF]/18 text-[#9CC4FF]',
    bar: 'bg-[#2B6BFF]',
  },
  amber: {
    dot: 'bg-[#F2B33D]',
    ring: 'bg-[#F2B33D]/25',
    pill: 'bg-[#F2B33D]/14 text-[#F5C15E]',
    bar: 'bg-[#F2B33D]',
  },
  blue: {
    dot: 'bg-[#5AA7FF]',
    ring: 'bg-[#5AA7FF]/25',
    pill: 'bg-[#5AA7FF]/14 text-[#8CC2FF]',
    bar: 'bg-[#5AA7FF]',
  },
}

export const ALERTS = [
  {
    id: 'al-1',
    vehicle: 'V-02',
    title: 'Sensor trasero',
    text: 'Revisar limpieza del LiDAR',
    tone: 'amber',
    time: 'hace 12 min',
  },
  {
    id: 'al-2',
    vehicle: 'V-01',
    title: 'Actualización aplicada',
    text: 'Software de navegación actualizado',
    tone: 'brand',
    time: 'hace 26 min',
  },
]

export const HISTORY = [
  { zone: 'Av. del Parque', time: '06:10 — 07:25', state: 'Completado' },
  { zone: 'Casco histórico', time: '05:40 — 06:05', state: 'Completado' },
  { zone: 'Ronda Norte', time: '05:10 — 05:35', state: 'Completado' },
]

/* ------------------------------------------------------------------ */
/*  Datos de ejemplo: avisos ciudadanos                                */
/* ------------------------------------------------------------------ */

const HOUR = 60 * 60 * 1000

function seedReports() {
  const now = Date.now()
  const at = (hoursAgo) => new Date(now - hoursAgo * HOUR).toISOString()

  const build = ({ id, streetId, number, category, note, status, timeline }) => {
    const street = streetById(streetId)
    const events = timeline.map(([eventStatus, hoursAgo]) => ({ status: eventStatus, at: at(hoursAgo) }))
    return {
      id,
      demo: true,
      streetId,
      streetName: street ? street.name : '',
      number,
      category,
      note,
      photo: null,
      status,
      createdAt: events[0].at,
      updatedAt: events[events.length - 1].at,
      timeline: events,
    }
  }

  return [
    build({
      id: 'DEMO-1041',
      streetId: 'ayuntamiento',
      number: 'Junto a la puerta principal',
      category: 'residuos',
      note: 'Bolsas y cajas acumuladas junto al contenedor desde el sábado.',
      status: 'programado',
      timeline: [
        ['recibido', 30],
        ['revision', 26],
        ['programado', 7],
      ],
    }),
    build({
      id: 'DEMO-1036',
      streetId: 'parque',
      number: 'Tramo entre Calle Mayor y el parque',
      category: 'hojas',
      note: 'Gran cantidad de hojas y ramas en el arcén después del temporal.',
      status: 'revision',
      timeline: [
        ['recibido', 5],
        ['revision', 2],
      ],
    }),
    build({
      id: 'DEMO-1030',
      streetId: 'rio',
      number: 'Nº 18, junto al paso de cebra',
      category: 'vertidos',
      note: 'Mancha de aceite en la calzada; resbala y cuesta verla con lluvia.',
      status: 'recibido',
      timeline: [['recibido', 1.2]],
    }),
    build({
      id: 'DEMO-1024',
      streetId: 'alameda',
      number: 'Frente al estanque',
      category: 'mobiliario',
      note: 'Papelera volcada con residuos alrededor.',
      status: 'resuelto',
      timeline: [
        ['recibido', 52],
        ['revision', 49],
        ['programado', 30],
        ['resuelto', 8],
      ],
    }),
  ]
}

/* ------------------------------------------------------------------ */
/*  Persistencia y sincronización entre pestañas                       */
/* ------------------------------------------------------------------ */

function parseStored(raw) {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw)
    if (parsed && Array.isArray(parsed.reports)) {
      return parsed.reports.filter((report) => report && typeof report.id === 'string' && Array.isArray(report.timeline))
    }
  } catch {
    /* contenido corrupto: se regeneran los datos de ejemplo */
  }
  return null
}

function readStoredReports() {
  try {
    return parseStored(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

function loadReports() {
  const stored = readStoredReports()
  if (stored) return stored
  const seeded = seedReports()
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, reports: seeded }))
  } catch {
    /* almacenamiento no disponible: la demo funciona solo en memoria */
  }
  return seeded
}

function makeCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  const random = new Uint8Array(6)
  if (window.crypto?.getRandomValues) window.crypto.getRandomValues(random)
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[(random[i] ?? Math.floor(Math.random() * 256)) % alphabet.length]
  }
  return `AV-${code}`
}

export function useReports() {
  const [reports, setReports] = useState(loadReports)
  const [storageError, setStorageError] = useState(false)

  // Guarda en localStorage y refleja si el navegador lo permite o no.
  const saveReports = (next) => {
    setReports(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, reports: next }))
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }

  // Si la app está abierta en otra pestaña, mantiene ambas vistas sincronizadas.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== STORAGE_KEY) return
      const next = parseStored(event.newValue)
      if (next) setReports(next)
      else if (event.newValue === null) setReports(seedReports())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const addReport = (input) => {
    const street = streetById(input.streetId)
    if (!street) return null
    const now = new Date().toISOString()
    const category = categoryById(input.category)
    const report = {
      id: makeCode(),
      demo: false,
      streetId: street.id,
      streetName: street.name,
      number: (input.number || '').trim().slice(0, 60),
      category: category.id,
      note: input.note.trim().slice(0, 300),
      photo: input.photo || null,
      status: 'recibido',
      createdAt: now,
      updatedAt: now,
      timeline: [{ status: 'recibido', at: now }],
    }
    saveReports([report, ...reports])
    return report
  }

  const setReportStatus = (id, status) => {
    if (!STATUS_FLOW.includes(status)) return
    const now = new Date().toISOString()
    let changed = false
    const next = reports.map((report) => {
      if (report.id !== id || report.status === status) return report
      changed = true
      return {
        ...report,
        status,
        updatedAt: now,
        timeline: [...report.timeline, { status, at: now }],
      }
    })
    if (changed) saveReports(next)
  }

  const resetDemo = () => {
    saveReports(seedReports())
  }

  return { reports, storageError, addReport, setReportStatus, resetDemo }
}

/* ------------------------------------------------------------------ */
/*  Utilidades                                                         */
/* ------------------------------------------------------------------ */

const DATE_FORMAT = new Intl.DateTimeFormat('es-ES', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

export function formatDate(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return DATE_FORMAT.format(date).replace(',', ' ·')
}

/**
 * Lee una imagen del dispositivo, la reduce (máx. 640 px) y la convierte a
 * JPEG en data URL para poder guardarla en localStorage sin agotar el cupo.
 */
export function readImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No se ha seleccionado ninguna imagen.'))
      return
    }
    if (!file.type.startsWith('image/')) {
      reject(new Error('Formato no admitido. Usa una imagen JPG, PNG o WebP.'))
      return
    }
    if (file.size > 12 * 1024 * 1024) {
      reject(new Error('La imagen pesa demasiado (máximo 12 MB).'))
      return
    }

    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      try {
        const max = 640
        const ratio = Math.min(1, max / Math.max(image.width, image.height))
        const width = Math.max(1, Math.round(image.width * ratio))
        const height = Math.max(1, Math.round(image.height * ratio))
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const context = canvas.getContext('2d')
        if (!context) throw new Error('sin contexto')
        context.drawImage(image, 0, 0, width, height)
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7)
        URL.revokeObjectURL(url)
        resolve(dataUrl)
      } catch {
        URL.revokeObjectURL(url)
        reject(new Error('No se ha podido procesar la imagen.'))
      }
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('No se ha podido leer la imagen.'))
    }
    image.src = url
  })
}
