/**
 * Textos legales (plantillas configurables).
 * Sustituye los campos entre corchetes por los datos reales de la empresa y
 * revisa el contenido con tu asesoría antes de publicar.
 */

export const legalDocuments = {
  privacidad: {
    title: 'Política de privacidad',
    updated: 'Última actualización: [fecha]',
    intro:
      'Esta política describe cómo se tratan los datos personales que facilitas a través de este sitio web. Es una plantilla que debe completarse con los datos reales de la empresa.',
    sections: [
      {
        heading: '1. Responsable del tratamiento',
        body: [
          'Titular: [Denominación social]. NIF: [NIF]. Domicilio: [dirección completa]. Correo electrónico: [correo de privacidad].',
        ],
      },
      {
        heading: '2. Finalidad del tratamiento',
        body: [
          'Los datos que nos facilitas mediante el formulario de contacto se utilizan únicamente para atender tu solicitud de información y, en su caso, mantener la relación comercial derivada de ella.',
          'No se utilizan para finalidades distintas sin tu consentimiento previo.',
        ],
      },
      {
        heading: '3. Base jurídica',
        body: [
          'El tratamiento se basa en el consentimiento que otorgas al enviar el formulario (art. 6.1.a RGPD) y en el interés legítimo en responder a tu solicitud.',
        ],
      },
      {
        heading: '4. Conservación de los datos',
        body: [
          'Los datos se conservarán durante el tiempo necesario para atender tu solicitud y, posteriormente, durante los plazos legalmente exigibles. Cuando dejen de ser necesarios, se suprimirán de forma segura.',
        ],
      },
      {
        heading: '5. Destinatarios y encargados',
        body: [
          'No se cederán datos a terceros salvo obligación legal. Los proveedores de alojamiento, correo y formularios que actúen como encargados del tratamiento deberán ofrecer garantías suficientes conforme al RGPD.',
        ],
      },
      {
        heading: '6. Derechos',
        body: [
          'Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a [correo de privacidad]. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).',
        ],
      },
    ],
  },
  aviso: {
    title: 'Aviso legal',
    updated: 'Última actualización: [fecha]',
    intro:
      'Este aviso regula el uso del sitio web. Es una plantilla que debe completarse con los datos reales de la empresa.',
    sections: [
      {
        heading: '1. Datos identificativos',
        body: [
          'En cumplimiento del deber de información de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), se indican los siguientes datos: [Denominación social], con NIF [NIF], domicilio en [dirección completa] y correo electrónico [correo de contacto].',
        ],
      },
      {
        heading: '2. Objeto',
        body: [
          'Este sitio web tiene carácter informativo y presenta la actividad, la tecnología y las soluciones de VELIA. La información publicada no constituye una oferta comercial vinculante.',
        ],
      },
      {
        heading: '3. Propiedad intelectual e industrial',
        body: [
          'La identidad visual, el logotipo, los textos, las ilustraciones y el código de este sitio son titularidad de [Denominación social] o se utilizan con autorización. Queda prohibida su reproducción o transformación sin autorización expresa.',
        ],
      },
      {
        heading: '4. Plataforma digital',
        body: [
          'Las interfaces de la Plataforma Digital VELIA que se muestran en la web son maquetas de concepto con datos ficticios. No representan un producto comercializado ni un compromiso de disponibilidad futura.',
        ],
      },
      {
        heading: '5. Legislación aplicable',
        body: [
          'La relación entre el titular y el usuario se rige por la legislación española vigente. Cualquier controversia se someterá a los juzgados y tribunales de [ciudad].',
        ],
      },
    ],
  },
}
