/**
 * Configuración del sitio VELIA
 * ------------------------------------------------------------------
 * Edita este archivo para cambiar datos de contacto, redes sociales,
 * el endpoint del formulario o los textos legales, sin tocar componentes.
 */

export const site = {
  name: 'VELIA',
  slogan: 'Tecnología autónoma para ciudades más limpias',
  url: 'https://www.velia.example/', // ← dominio definitivo
  description:
    'VELIA transforma vehículos municipales de limpieza convencionales en vehículos autónomos mediante inteligencia artificial, robótica, sensores y telecomunicaciones.',

  /**
   * Datos de contacto (campos configurables).
   * - Los campos vacíos no se muestran en la web.
   * - `email` usa el dominio reservado .example para pruebas: sustitúyelo por el real.
   * - `formEndpoint`: URL de tu servicio de formularios (Formspree, Basin, Make, API propia…).
   *   Si se deja vacío, el formulario abre el cliente de correo con la solicitud redactada.
   */
  contact: {
    email: 'contacto@velia.example',
    phone: '',
    address: '',
    formEndpoint: '',
  },

  /** Enlaces a redes sociales. Los que estén vacíos no se muestran. */
  social: {
    linkedin: '',
    x: '',
    youtube: '',
    instagram: '',
  },
}

export const contactFields = [
  { key: 'email', label: 'Correo electrónico', type: 'email', href: (v) => `mailto:${v}` },
  { key: 'phone', label: 'Teléfono', type: 'tel', href: (v) => `tel:${v.replace(/\s+/g, '')}` },
  { key: 'address', label: 'Dirección', type: 'text', href: null },
]

export const socialNetworks = [
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'x', label: 'X' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'instagram', label: 'Instagram' },
]
