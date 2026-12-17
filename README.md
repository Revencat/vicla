# VELIA — Web corporativa

Sitio web de una sola página para **VELIA**, empresa de ingeniería y robótica que transforma vehículos municipales de limpieza convencionales en vehículos autónomos, más una **app de demostración** en `/app.html` (canal ciudadano para avisar de suciedad en la calle y panel municipal de supervisión de flota).

> «Tecnología autónoma para ciudades más limpias.»

Construido con **React 19 + Vite 8 + Tailwind CSS 3 + Framer Motion**, sin imágenes externas: toda la identidad visual (isotipo, barredora, escenas, maquetas de interfaz) son ilustraciones SVG/CSS originales. El proyecto compila dos páginas (`index.html` y `app.html`) con Vite en modo multipágina.

---

## Puesta en marcha

Requiere Node.js 20 o superior (probado con Node 26).

```bash
npm install
npm run dev       # desarrollo → web en http://localhost:5173  ·  app demo en http://localhost:5173/app.html
npm run build     # compilación de producción → dist/ (dist/index.html + dist/app.html)
npm run preview   # sirve la compilación de producción
npm run lint      # análisis estático con oxlint
```

La app de demostración admite el parámetro `?modo=ayuntamiento` (panel municipal) o `?modo=ciudadania` (valor por defecto). El resto de enlaces del sitio apuntan a `/app.html` o `/app.html?modo=ciudadania`.

---

## Configuración rápida

### 1. Contacto y redes sociales — `src/config/site.js`

| Campo | Uso |
| --- | --- |
| `site.contact.email` | Correo mostrado en contacto y pie, y destino del formulario cuando no hay endpoint. Por defecto `contacto@velia.example` (dominio reservado de ejemplo): **sustitúyelo por el real**. |
| `site.contact.phone` | Teléfono opcional. Si está vacío no se muestra. |
| `site.contact.address` | Dirección opcional. Si está vacía no se muestra. |
| `site.contact.formEndpoint` | URL de un servicio de formularios (Formspree, Basin, Make, API propia…). Si se define, el formulario envía un `POST` JSON con los datos. |
| `site.social.linkedin` / `x` / `youtube` / `instagram` | Enlaces a redes. Solo se muestran los que tengan valor. |
| `site.url` | Dominio definitivo (también en `index.html`: canonical, Open Graph y JSON-LD). |

**Comportamiento del formulario de contacto**

1. Si `formEndpoint` tiene valor → `POST` JSON y estado de éxito si la respuesta es correcta.
2. Si no hay endpoint pero sí `email` → se abre el cliente de correo del usuario con la solicitud redactada (`mailto:`) y se muestra el estado «Solicitud preparada».
3. Si no hay ninguno → se avisa de que el canal de envío no está configurado.

Incluye validación en el cliente (nombre, organización, correo, teléfono opcional, mensaje y consentimiento), errores accesibles, foco en el primer campo con error y un campo trampa antispam.

### 2. Textos legales — `src/config/legal.js`

La política de privacidad y el aviso legal son **plantillas con marcadores entre corchetes** (`[Denominación social]`, `[NIF]`, `[fecha]`…) que deben completarse con los datos reales y revisarse antes de publicar. Se muestran en una ventana emergente accesible desde el pie y desde el formulario.

### 3. Tema claro / oscuro y modelo del vehículo (2D / 3D)

- **Modo claro / oscuro**: botón con icono sol/luna en la cabecera (visible también en móvil). La preferencia se guarda en `localStorage` (`velia-theme`) y, si no hay preferencia guardada, se respeta la del sistema (`prefers-color-scheme`). Un script en `index.html` aplica la clase `.dark` antes del primer pintado para evitar destellos.
  - Los colores semánticos (`ink`, `graphite`, `mist`, `surface`, `panel`, `velia-600/700`) están definidos como variables CSS en `src/index.css` y expuestos en `tailwind.config.js`. La clase `.dark` en `<html>` invierte todos los tokens a la vez: fondos, superficies, textos, bordes, rejillas y barra de desplazamiento.
  - El color de acento de la marca es **azul**: `#2B6BFF` (`velia` / `velia-500`) y `#6EA8FF` (`velia-400`) para textos y detalles sobre fondos oscuros; `velia-600` y `velia-700` son tokens adaptativos (azul más profundo en modo claro y más claro en modo oscuro) y `velia-800` (`#1B46C4`) se usa como estado hover de los botones sólidos. La paleta se define en `tailwind.config.js`, `src/index.css` y en las ilustraciones SVG (`Sweeper.jsx`, `Sweeper3D.jsx`, `CityPanorama.jsx`, `FleetDashboard.jsx` y `Platform.jsx`). La imagen para redes (`public/og-image.jpg`) usa la misma paleta.
  - Los paneles que deben ser siempre oscuros (Hero, Plataforma digital, pie, tarjeta de marca…) usan `bg-panel` en lugar de `bg-ink`.
- **Modelo del vehículo (2D / 3D)**: selector segmentado en la cabecera (y en el menú móvil). La elección se comparte mediante `src/hooks/useVehicleModel.js`, se persiste en `localStorage` (`velia-vehicle-variant`) y afecta a **todas** las apariciones de la barredora (Hero, Visión, comparador, Soluciones y escena urbana).
  - **2D** (`Sweeper.jsx`): alzado técnico vectorial en dos versiones, convencional y autónoma, con el logotipo VELIA en la tolva.
  - **3D** (`Sweeper3D.jsx`): concepto isométrico construido proyectando coordenadas 3D reales a SVG (tolva, cabina, morro, ruedas, cepillos, LiDAR, etiquetas), también con logotipo e identidad VELIA. Es una ilustración original, no una fotografía ni un render externo.
  - El componente `<Sweeper />` elige una u otra vista automáticamente; se puede forzar una vista concreta con la prop `model="2d"` o `model="3d"`.

### 4. Contenido editorial — `src/data/content.js`

Navegación, visión, tecnologías, fases del proceso, soluciones, beneficios y perfiles de audiencia. Separar el contenido de los componentes facilita los cambios sin tocar la interfaz. Los bloques «origen del nombre», «valores» y «líneas de evolución» (visión y plataforma) están definidos directamente en sus componentes (`Vision.jsx` y `Platform.jsx`).

---

## App VELIA (demo) — `/app.html`

Aplicación independiente dentro del mismo proyecto Vite (`app.html` + `src/app/`), pensada como **prototipo de demostración** de las dos caras de la plataforma VELIA. **No es un servicio municipal real**: no envía datos a ningún servidor ni ayuntamiento; todo se guarda únicamente en el `localStorage` del navegador.

- **Acceso**: desde la sección «Plataforma digital» (botón «Probar la app VELIA (demo)» en escritorio, «Abrir la app VELIA (demo)» en móvil/tableta), desde la tarjeta «App ciudadana» de «Líneas de evolución» («Abrir la app (demo)», abre el modo Ciudadanía) y desde el pie («App VELIA · demo»).
- **Selector de modo** en la cabecera de la app: **Ciudadanía** (`/app.html`) y **Ayuntamiento** (`/app.html?modo=ayuntamiento`). El modo se refleja en la URL (se puede compartir o recargar) y cambia el título del documento.
- **Modo Ciudadanía** (`src/app/CitizenApp.jsx`): formulario en tres pasos para avisar de suciedad (calle en mapa o lista, tipo de suciedad, referencia opcional, descripción de 10 a 300 caracteres y foto opcional que se reduce en el navegador a un máximo de 640 px), validación accesible, código de seguimiento (`AV-XXXXXX`) y pestaña «Mis avisos» con la línea de tiempo del estado.
- **Modo Ayuntamiento** (`src/app/MunicipalApp.jsx`): réplica funcional de la maqueta de «Supervisión de flota»: cabecera oscura, barra lateral en escritorio y pestañas en móvil/tableta, vista **Panel** (mapa operativo con vehículos seleccionables, ficha del vehículo, indicadores y columna lateral con vehículos, alertas e historial), **Vehículos**, **Alertas** (marcar como revisada/pendiente) y **Avisos** (bandeja ciudadana con filtros por estado y cambio de estado de cada aviso, que se refleja al instante en el modo Ciudadanía).
- **Datos**: la clave de `localStorage` es `velia-app-v1` y contiene 4 avisos de ejemplo (`DEMO-1041`, `DEMO-1036`, `DEMO-1030`, `DEMO-1024`, marcados como «Ejemplo»), los avisos creados desde la app (marcados «Tu aviso») y los cambios de estado. Los vehículos (`V-01`…`V-03`), alertas e historial son datos estáticos de ejemplo definidos en `src/app/store.js`. «Restablecer demo» (con confirmación en dos pasos) recupera los cuatro avisos de ejemplo.
- **Sincronización**: los cambios se sincronizan entre pestañas abiertas mediante el evento `storage`. Si el navegador bloquea `localStorage`, la app sigue funcionando en memoria y avisa con un mensaje visible.
- **Tema claro/oscuro**: comparte la misma clave `velia-theme` y la clase `.dark` que la web corporativa, por lo que el tema elegido en la web se aplica a la app y viceversa (también entre pestañas). `app.html` aplica el tema antes del primer pintado con el mismo script insertado en `index.html`.
- **SEO**: `app.html` lleva `meta robots="noindex, follow"` para que la demo no compita con la web corporativa en buscadores.
- **Privacidad**: la app pide no incluir datos personales; aun así, es una demo y no debe usarse para enviar avisos reales.

---

## Estructura

```
index.html               Web corporativa (entrada Vite «main»)
app.html                 App VELIA demo (entrada Vite «app», noindex)
public/
  fonts/                 Tipografías autohospedadas (Satoshi, IBM Plex Mono)
  favicon.svg            Isotipo VELIA
  apple-touch-icon.png   Icono 180×180
  og-image.jpg           Imagen Open Graph 1200×630
  site.webmanifest       Manifiesto web
src/
  App.jsx                Composición de la página + pantalla de carga
  config/
    site.js              Datos de contacto, redes y endpoint
    legal.js             Plantillas legales
  data/content.js        Contenido de las secciones (incluye navItems)
  hooks/
    useActiveSection.js  Sección activa para el scrollspy (orden DOM real)
    useVehicleModel.js   Preferencia global 2D / 3D (localStorage + suscripción)
  components/
    Logo.jsx             Isotipo y logotipo
    Sweeper.jsx          Barredora 2D (convencional / autónoma) + selector 2D/3D
    Sweeper3D.jsx        Concepto isométrico 3D en SVG (proyección real)
    layout/Header.jsx    Cabecera fija, scrollspy, tema, selector 2D/3D y menú móvil
    layout/Footer.jsx    Pie con enlaces legales, app demo y redes
    sections/            Hero, Vision, Technology, Transformation,
                         Solutions, Platform, Benefits, Audience, Contact
    platform/FleetDashboard.jsx   Maqueta de la Plataforma Digital (concepto)
    visuals/CityPanorama.jsx      Escena urbana ilustrada
    ui/                  Botones, modal accesible, animaciones de entrada,
                         iconos, pantalla de carga, barra de progreso,
                         cabeceras de sección y marcas técnicas (Decor.jsx)
  app/                   App VELIA demo (se carga solo desde app.html)
    main.jsx             Punto de entrada de la app
    App.jsx              Tema compartido, selector de modo, cabecera y pie propios
    CitizenApp.jsx       Modo Ciudadanía (nuevo aviso + mis avisos)
    MunicipalApp.jsx     Modo Ayuntamiento (panel, vehículos, avisos, alertas)
    CityMap.jsx          Mapa SVG interactivo (modos aviso y flota)
    parts.jsx            Piezas compartidas (estado, línea de tiempo, categoría)
    store.js             Datos de ejemplo, persistencia y sincronización
  index.css              Tokens de tema claro/oscuro (variables CSS), utilidades y clases de componentes
```

> Si cambias `tailwind.config.js`, reinicia el servidor de desarrollo (`Ctrl+C` y `npm run dev`) para que Tailwind regenere las clases nuevas. El contenido de Tailwind se escanea en `index.html`, `app.html` y `src/**/*.{js,jsx}`.

---

## Secciones de la página

El orden real del DOM (y el que siguen la navegación de escritorio y el scrollspy) es: `#inicio` → `#empresa` → `#tecnologia` → `#como-funciona` → `#soluciones` → `#plataforma` → `#beneficios` → `#a-quien` → `#contacto` → pie. La barra de navegación muestra siete enlaces (Inicio, Empresa, Tecnología, Cómo funciona, Soluciones, Plataforma y Contacto); las secciones sin enlace propio (`#beneficios` y `#a-quien`) mantienen activo «Plataforma» mientras se está entre ambas, y el indicador se actualiza según la posición real de scroll, tanto al bajar como al subir.

1. **Hero** (`#inicio`) — escena oscura a pantalla completa con la barredora autónoma.
2. **Nuestra visión** (`#empresa`) — «No necesitas un vehículo nuevo. Necesitas una nueva tecnología.», origen del nombre (VE·LI·A: Velocidad, Limpieza, Autonomía), ideas clave y valores.
3. **Tecnología** (`#tecnologia`) — arquitectura del sistema (percibir → decidir → actuar) y seis capacidades con ficha ampliada en ventana emergente.
4. **Cómo funciona** (`#como-funciona`) — comparador antes/después arrastrable y accesible por teclado (con marcadores sobre la unidad en vista 2D y leyenda adaptada en 3D) y cuatro fases.
5. **Soluciones** (`#soluciones`) — adaptación, supervisión y mantenimiento, con detalle ampliado.
6. **Plataforma digital** (`#plataforma`) — maqueta de concepto (portátil + móvil) **claramente señalizada como propuesta no comercializada**, con datos ficticios, accesos a la app demo (`/app.html`), y bloque «Líneas de evolución» (modelo de servicio, app ciudadana, mapas colaborativos, tecnología abierta) marcado como hipótesis en exploración procedentes del plan de negocio.
7. **Beneficios** (`#beneficios`) — cuatro beneficios sin cifras inventadas y escena urbana ilustrada.
8. **A quién nos dirigimos** (`#a-quien`) — ayuntamientos, empresas de limpieza viaria y operadores.
9. **Contacto** (`#contacto`) — canales configurados y formulario validado.
10. **Pie** — navegación, contacto, redes (si están configuradas), textos legales y marca.

---

## Accesibilidad y rendimiento

- HTML semántico, un solo `h1`, jerarquía de encabezados, enlaces «Saltar al contenido» y `aria-current` en la navegación activa.
- Scrollspy calculado con la posición real de las secciones en el DOM y la posición de scroll (no con índices de una lista fija): sigue el orden real de la página al bajar y al subir, se actualiza al redimensionar y se limita a la última sección con enlace al llegar al final del documento.
- Diseño adaptable revisado a 320, 390, 768, 1024, 1280 y 1440 px sin desbordamiento horizontal: espaciado vertical de secciones reducido en móvil, arquitectura de la sección Tecnología apilada, panel de mantenimiento sin altura fija en móvil, bloque de plataforma con el teléfono y el botón de la app visibles sin recortes, pie con enlaces en dos columnas y menú móvil compacto con los siete enlaces, el selector 2D/3D y la llamada a la acción.
- Campos de formulario a 16 px en móvil (evita el zoom automático de iOS) y objetivos táctiles de al menos 44 px en botones, enlaces del pie, selector de tema y menú.
- App demo: enlace «Saltar al contenido», `aria-pressed`/`aria-current` en pestañas, filtros y vehículos, etiquetas accesibles en los controles del mapa, errores con `role="alert"`, foco visible, controles de 44 px y avisos explícitos de que los datos son de ejemplo y solo se guardan en el navegador.
- Ventanas emergentes con `role="dialog"`, foco atrapado, cierre con `Escape` y restauración del foco.
- Comparador antes/después operable con teclado (`←`/`→`, `Inicio`/`Fin`).
- Modo claro / oscuro con botón accesible (`aria-label` dinámico), persistencia y respeto inicial por `prefers-color-scheme`; selector 2D/3D con `aria-pressed` y `role="group"`.
- Soporte de `prefers-reduced-motion`: desactiva animaciones, parallax y desplazamientos suaves.
- Pantalla de carga con el isotipo, con tiempo máximo de espera para no bloquear nunca la página.
- SEO: metadatos en español, Open Graph/Twitter, canonical, JSON-LD (`Organization`), manifiesto e iconos. La app demo (`app.html`) queda fuera de la indexación (`noindex, follow`).
- Sin peticiones a imágenes externas: solo fuentes locales y recursos propios.

---

## Notas antes de publicar

- [ ] Sustituir `contacto@velia.example` y el dominio `velia.example` en `src/config/site.js` e `index.html`.
- [ ] Configurar `formEndpoint` o confirmar el envío por `mailto:`.
- [ ] Completar y revisar los textos legales en `src/config/legal.js`.
- [ ] Añadir teléfono, dirección y redes sociales si procede.
- [ ] Sustituir `og-image.jpg` si se dispone de fotografía o arte final propio.
- [ ] La app de `/app.html` es una demostración local: antes de un uso real hay que conectar un backend/API municipal, sustituir los datos de ejemplo de `src/app/store.js`, revisar los avisos legales y decidir si debe seguir con `noindex`. El acceso desde la web está en `Platform.jsx` (botones «Probar la app VELIA (demo)» / «Abrir la app VELIA (demo)», tarjeta «App ciudadana») y en el pie (`Footer.jsx`).
