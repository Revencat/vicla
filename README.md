# VELIA — Web corporativa

Sitio web de una sola página para **VELIA**, empresa de ingeniería y robótica que transforma vehículos municipales de limpieza convencionales en vehículos autónomos, más una **app de demostración** en `/app.html` (canal ciudadano para avisar de suciedad en la calle y panel municipal de supervisión de flota).

> «Tecnología autónoma para ciudades más limpias.»

Construido con **React 19 + Vite 8 + Tailwind CSS 3 + Framer Motion**, sin imágenes externas: toda la identidad visual (isotipo, barredora, escenas, maquetas de interfaz) son ilustraciones SVG/CSS originales. El estilo sigue un lenguaje editorial de marca —titulares de impacto en Satoshi 900 con palabras en cursiva Instrument Serif, alternancia de secciones crema y oscuras, trazos de contorno topográfico, grandes bandas marquesina de palabras sólidas y en contorno entre secciones y en el pie, textura sutil de grano de papel y un reel editorial con avance horizontal— adaptado a la identidad y al acento azul de VELIA. El proyecto compila dos páginas (`index.html` y `app.html`) con Vite en modo multipágina.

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

### 3. Tema claro / oscuro e ilustración de la barredora

- **Modo claro / oscuro**: botón con icono sol/luna en la cabecera (visible también en móvil). La preferencia se guarda en `localStorage` (`velia-theme`) y, si no hay preferencia guardada, se respeta la del sistema (`prefers-color-scheme`). Un script en `index.html` aplica la clase `.dark` antes del primer pintado para evitar destellos.
  - Los colores semánticos (`ink`, `graphite`, `mist`, `surface`, `panel`, `velia-600/700`) están definidos como variables CSS en `src/index.css` y expuestos en `tailwind.config.js`. La clase `.dark` en `<html>` invierte todos los tokens a la vez: fondos, superficies, textos, bordes y barra de desplazamiento.
  - El color de acento de la marca es **azul**: `#2B6BFF` (`velia` / `velia-500`) y `#6EA8FF` (`velia-400`) para textos y detalles sobre fondos oscuros; `velia-600` y `velia-700` son tokens adaptativos (azul más profundo en modo claro y más claro en modo oscuro) y `velia-800` (`#1B46C4`) se usa como estado hover de los botones sólidos. La paleta se define en `tailwind.config.js`, `src/index.css` y en las ilustraciones SVG (`Sweeper.jsx`, `CityPanorama.jsx`, `FleetDashboard.jsx` y `Platform.jsx`). La imagen para redes (`public/og-image.jpg`) usa la misma paleta.
  - Los paneles que deben ser siempre oscuros (Hero, pie, tarjetas de marca y el visual de supervisión de Soluciones) usan fondos propios (`bg-panel`, `#0B0D11` o la clase `.dark` en su contenedor) en lugar de depender del tema.
  - **Tecnología y Plataforma digital se adaptan al tema**: en claro usan fondo niebla (`bg-mist`) con texto tinta, tarjetas y franja de arquitectura en papel claro, borde `ink/10`, acentos `velia-600` y resplandor azul suave; en oscuro conservan exactamente el aspecto anterior (`bg-panel`, tarjetas `white/[0.035]`, acentos `velia-400`). El portátil y el teléfono de la maqueta cambian a marcos de aluminio claro, pantallas papel y tarjetas blancas con texto oscuro; el panel de supervisión y el mapa de flota usan clases adaptativas (`bg-white dark:bg-white/[0.025]`, tonos de estado con variante clara y oscura) y la paleta del mapa vive en variables CSS (`.fleet-map`, claras por defecto y oscuras bajo `.dark`), de modo que el visual de Soluciones puede forzarse siempre oscuro envolviéndolo en `.dark`.
- **Ilustración de la barredora** (`Sweeper.jsx`): una única ilustración vectorial en alzado (viewBox 1040×520), sin selector 2D/3D ni preferencia guardada. Sigue el plano de una barredora compacta de aspiración: tolva trasera elevada con tapa, baliza y plano inclinado; módulo de motor con tubo de escape; cabina adelantada con puerta, ventanilla, cristal de esquina, retrovisor y estribo; gran cepillo frontal y cepillo central; tobera de aspiración delantera con rueda guía; manguera corrugada central con tobera y rueda loca trasera. Comparte pintura por capas, brillos, franja corporativa azul (gris en la convencional), llantas de aleación con pinza de freno y radios en turbina, faros y pilotos LED.
  - **Convencional**: franja gris, balizas ámbar en el techo, conductor en la cabina, emblema municipal y rótulo «LIMPIEZA · SERVICIO MUNICIPAL»; matrícula `M-01`.
  - **Autónoma**: cabina sin conductor con consola y pantalla, LiDAR 360° en el techo con halo y anillos de percepción, cámara frontal, mástil GPS, LiDAR de esquina, franja azul, emblema de turbina VELIA y rótulo «VELIA · UNIDAD AUTÓNOMA»; matrícula `V-01`.
  - El componente `<Sweeper />` admite `variant="conventional" | "autonomous"`, `perception` (haces, barrido del suelo y anillos), `animated` (cepillos en movimiento para la apertura), `title` para texto alternativo y `className`. Está memorizado con `memo` y comparte `useId` para sus degradados.

### 4. Apertura cinemática — `src/components/ui/IntroSequence.jsx`

Al cargar la web se muestra una breve secuencia de marca (unos 3,35 s) antes de dejar paso a la portada:

1. **Arranque instantáneo**: `index.html` pinta un fondo oscuro con la turbina VELIA girando y el logotipo, de modo que nunca hay un destello en blanco mientras carga el JavaScript. React lo sustituye por la secuencia.
2. **Barredora en escena** (`0 → 0,8 s`): entra la barredora autónoma 2D desde la derecha con los cepillos girando, la línea de suelo y la percepción encendidas.
3. **Empuje de cámara** (`0,92 → 1,84 s`): la cámara se acerca al cepillo frontal, que barre y destella en azul.
4. **Fundido con la marca** (`1,62 → 2,6 s`): ondas expansivas y relevo del destello por la turbina del isotipo VELIA, que aparece girando hasta quedar fija, seguida del logotipo «VELIA», una línea de progreso y el lema «Tecnología autónoma para ciudades más limpias».
5. **Telón** (`2,62 → 3,35 s`): la cortina asciende mientras la cabecera y el hero inician sus animaciones de entrada; el scroll queda bloqueado hasta que termina.

Todo el movimiento es CSS sobre `transform`/`opacity` (compositor). Con `prefers-reduced-motion: reduce` se muestra solo el logotipo estático y la secuencia dura unos 0,5 s. `App.jsx` mantiene un temporizador de seguridad (4,5 s) para desbloquear la página aunque algo fallase.

### 5. Contenido editorial — `src/data/content.js`

Navegación, visión, tecnologías, fases del proceso, soluciones, beneficios y perfiles de audiencia. Separar el contenido de los componentes facilita los cambios sin tocar la interfaz. Los bloques «origen del nombre», «valores» y «líneas de evolución» (visión y plataforma) están definidos directamente en sus componentes (`Vision.jsx` y `Platform.jsx`).

---

## Sistema de diseño

La interfaz sigue un lenguaje editorial de marca, con una identidad propia construida sobre tokens y clases utilitarias en `src/index.css` y `tailwind.config.js`.

- **Paleta y fondos**: papel cálido `#F3F1EA` / `#FBF9F5` de base en modo claro y tinta `#101114` / paneles `#0B0D11` en modo oscuro. Las secciones alternan fondos crema (`bg-surface`), niebla (`bg-mist`) y bloques deliberadamente oscuros que no cambian con el tema (Hero, pie, tarjetas de marca y el visual de supervisión de Soluciones). Tecnología y Plataforma digital usan `bg-mist` en claro y `bg-panel` en oscuro, con todas sus tarjetas, maquetas y el mapa de flota adaptados a ambos temas. El acento es únicamente azul (`velia` `#2B6BFF`, `velia-400` `#7FB0FF` y los adaptativos `velia-600/700`); no se usan verdes, y el ámbar queda reservado a balizas y avisos.
- **Composición**: contenedor `.container-x` de 1240 px como máximo y ritmo vertical de secciones `py-20 sm:py-28 lg:py-32`. El pie es un campo azul con contornos sobre el que emerge una tarjeta oscura redondeada con el lema gigante, la navegación, el contacto y la barra legal. Los bloques principales usan radios amplios (32–48 px) y una capa fija `.grain` (`z-index: 85`, `pointer-events: none`) añade un grano de papel muy tenue (ruido SVG en línea, opacidad 0,045 en claro y 0,06 en oscuro) por encima de la cabecera y por debajo del progreso de scroll, los modales y la apertura.
- **Tipografía**: Satoshi (400/500/700/900) para titulares y cuerpo, con `.h-impact` (mayúsculas, peso 900, `leading-[0.84]`, `tracking-[-0.055em]`) como base de `.h-section` (`clamp(2.3rem, 5.6vw, 5.25rem)`, `leading-[0.88]`) y de los titulares a medida de cada sección; `.h-display` usa `leading-[0.88]` y `tracking-[-0.05em]`. Las palabras destacadas usan `.serif-accent` con **Instrument Serif** cursiva (autohospedada) en azul y 1,12em. `.text-stroke` y `.text-stroke-light` dibujan palabras gigantes solo en contorno (trazo de 1,2 px, 1,8 px desde `sm`, con relleno transparente y alternativa de color sólido si el navegador no soporta `text-stroke`). Los antetítulos (`.eyebrow`) combinan índice en píldora azul, etiqueta en IBM Plex Mono con mayúsculas y tracking amplio, y un punto azul; IBM Plex Mono se usa además en etiquetas técnicas y maquetas. Todo el juego de fuentes se sirve desde `public/fonts/`.
- **Bandas de impacto (`ImpactMarquee.jsx`)**: marquesina de gran formato (`clamp(3.1rem, 8vw, 7.6rem)`) que alterna palabras sólidas y en contorno separadas por el isotipo VELIA. Se usa como bisagra a todo el ancho entre secciones y en la cabecera del pie: tono papel al cierre de «Nuestra visión» («Convencional · Autónomo · Supervisado»), tinta en Tecnología («Percibir · Decidir · Actuar · Supervisar»), azul en Beneficios («Aprovechar · Automatizar · Supervisar · Modernizar») y azul también en el pie («VELIA · Tecnología autónoma · Ciudades más limpias»). Solo la primera copia es legible por lectores de pantalla (la segunda va `aria-hidden`), se pausa al salir del viewport con `useInViewport` y con `prefers-reduced-motion` queda estática mostrando el primer grupo. La banda azul de capacidades del Hero sigue usando `Marquee.jsx`, ahora a mayor tamaño (`clamp(1rem, 1.9vw, 1.55rem)`).
- **Componentes visuales**: botones en píldora (`.btn-*`, mayúsculas, `px-6 py-4`, 12 px desde móvil y 13 px desde `sm`, tracking `0.07em`), tarjetas y paneles `.card-surface` con `rounded-[28px]` y bordes de 1 px, tarjetas de información con línea y contorno, tarjetas estadísticas del Hero y la tarjeta clara del pie (convertida en panel oscuro con `rounded-[40px]`). Las tarjetas de Tecnología y Beneficios (radios 32 px) se rellenan por completo de azul al pasar el ratón o al enfocarlas, con texto, filete, botón circular y numeral serif de marca en blanco; el visual de supervisión de Soluciones amplía muy levemente la barredora al pasar sobre la tarjeta y las fases de «Cómo funciona» lucen numerales serif azules de gran tamaño.
- **Hero editorial**: la portada oscura incorpora una palabra gigante «VELIA» solo en contorno tras la barredora (visible desde `lg`, oculta en móvil para no competir con los botones), etiquetas verticales de registro HUD en los laterales desde `xl`, titular `.h-impact` con `clamp(2.35rem, min(6.3vw, 9.2vh), 6rem)` ajustado a la altura del viewport y tarjetas de telemetría y retrofit más grandes con cifras serif.
- **Movimiento**: `Reveal` y `RevealGroup` (Framer Motion) para entradas escalonadas; `Marquee` (`src/components/ui/Marquee.jsx`) para la banda azul de capacidades, con pista duplicada `aria-hidden`, pausa al pasar el ratón y sin animación con movimiento reducido; `ImpactMarquee` para las bandas de contorno; `Contours` (`src/components/ui/Contours.jsx`) dibuja trazos topográficos SVG originales (estáticos o con deriva lenta); `ManifestoReel` (`src/components/ui/ManifestoReel.jsx`) es el reel editorial «VELIA en movimiento»: cinco pasos con pista horizontal ligada al scroll y sección anclada en escritorio —la pista completa su recorrido antes del final del anclaje y se detiene en el último paso para poder leerlo antes de soltar la sección—, carril con snap en móvil y cuadrícula estática con `prefers-reduced-motion`. Todo el bloque se adapta al tema: en claro usa fondo papel, titulares en tinta y tarjetas blancas, azules y de tinta oscura; en oscuro mantiene el fondo oscuro y las tarjetas papel, azul y cristal. La marquesina y los contornos con deriva se pausan automáticamente cuando salen del viewport (`useInViewport`), y el reel monta solo la variante activa según el ancho (`useMediaQuery`): anclaje horizontal en escritorio o carril táctil en móvil.
- **Accesibilidad del movimiento**: con `prefers-reduced-motion: reduce` se desactivan animaciones, transiciones, marquesina (incluidas las bandas `ImpactMarquee`, que quedan fijas en su primer grupo) y contornos; el reel pasa a rejilla estática y la apertura cinemática se reduce a un logotipo estático.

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
  fonts/                 Tipografías autohospedadas (Satoshi, IBM Plex Mono,
                         Instrument Serif regular y cursiva)
  favicon.svg            Isotipo VELIA
  apple-touch-icon.png   Icono 180×180
  og-image.jpg           Imagen Open Graph 1200×630
  site.webmanifest       Manifiesto web
src/
  App.jsx                Composición de la página, apertura y bloqueo de scroll
  config/
    site.js              Datos de contacto, redes y endpoint
    legal.js             Plantillas legales
  data/content.js        Contenido de las secciones (incluye navItems)
  hooks/
    useActiveSection.js  Sección activa para el scrollspy (orden DOM real, secciones memorizadas)
    useInViewport.js     IntersectionObserver para pausar animaciones fuera de pantalla
    useMediaQuery.js     Breakpoint reactivo (monta una sola variante del reel)
  components/
    Logo.jsx             Isotipo y logotipo
    Sweeper.jsx          Barredora 2D en alzado (convencional / autónoma)
    layout/Header.jsx    Cabecera fija, scrollspy, tema y menú móvil
    layout/Footer.jsx    Pie con enlaces legales, app demo y redes
    sections/            Hero, Vision, Technology, Transformation,
                         Solutions, Platform, Benefits, Audience, Contact
    platform/FleetDashboard.jsx   Maqueta de la Plataforma Digital (concepto)
    visuals/CityPanorama.jsx      Escena urbana ilustrada
    ui/                  Botones, modal accesible, animaciones de entrada,
                         iconos, apertura cinemática (IntroSequence.jsx),
                         montaje diferido (LazyMount.jsx), barra de progreso,
                         cabeceras de sección (SectionHeading.jsx), marquesina
                         (Marquee.jsx), bandas de impacto sólido/contorno
                         (ImpactMarquee.jsx), contornos SVG (Contours.jsx) y reel
                         editorial (ManifestoReel.jsx)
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

El orden real del DOM es: `#inicio` → `#empresa` → `#tecnologia` → «VELIA en movimiento» (reel editorial sin id de navegación) → `#como-funciona` → `#soluciones` → `#plataforma` → `#beneficios` → `#a-quien` → `#contacto` → pie. La barra de navegación muestra siete enlaces (Inicio, Empresa, Tecnología, Cómo funciona, Soluciones, Plataforma y Contacto) y el scrollspy sigue la posición real de scroll, tanto al bajar como al subir: el reel mantiene activo «Tecnología» y las secciones sin enlace propio (`#beneficios` y `#a-quien`) mantienen activo «Plataforma» mientras se está en ellas.

1. **Hero** (`#inicio`) — escena oscura a pantalla completa con la barredora autónoma, palabra gigante «VELIA» en contorno al fondo, etiquetas HUD verticales, tarjetas de telemetría y retrofit, y la marquesina azul de capacidades.
2. **Nuestra visión** (`#empresa`) — «No necesitas un vehículo nuevo. Necesitas una nueva tecnología.», origen del nombre (VE·LI·A: Velocidad, Limpieza, Autonomía) en tres columnas con letras serif gigantes, ideas clave y valores; cierra con la banda de impacto en papel «Convencional · Autónomo · Supervisado».
3. **Tecnología** (`#tecnologia`) — arquitectura del sistema (percibir → decidir → actuar) en tira de tres pasos con numerales serif, y seis capacidades en tarjetas que se vuelven azules al pasar el ratón o enfocarlas, con ficha ampliada en ventana emergente; fondo niebla y tarjetas claras en modo claro, panel oscuro en modo oscuro; cierra con la banda de impacto en tinta «Percibir · Decidir · Actuar · Supervisar».
4. **VELIA en movimiento** — reel editorial de cinco pasos (percibir, decidir, actuar, supervisar y retrofit) con tarjetas de radio 36 px y titular grande, avance horizontal anclado al scroll en escritorio (con una pausa al final para leer el último paso antes de soltar la sección), carril deslizable en móvil, rejilla estática con movimiento reducido y colores adaptados al tema claro/oscuro.
5. **Cómo funciona** (`#como-funciona`) — comparador antes/después arrastrable y accesible por teclado (con marcadores numerados sobre la unidad autónoma y su leyenda) y cuatro fases.
6. **Soluciones** (`#soluciones`) — adaptación, supervisión y mantenimiento, con detalle ampliado.
7. **Plataforma digital** (`#plataforma`) — maqueta de concepto (portátil + móvil) **claramente señalizada como propuesta no comercializada**, con datos ficticios, accesos a la app demo (`/app.html`), y bloque «Líneas de evolución» (modelo de servicio, app ciudadana, mapas colaborativos, tecnología abierta) marcado como hipótesis en exploración procedentes del plan de negocio. La sección y toda la maqueta (marco del portátil, teléfono, panel de supervisión, mapa de flota y tarjetas) se adaptan al tema claro/oscuro.
8. **Beneficios** (`#beneficios`) — cuatro beneficios sin cifras inventadas en tarjetas que se vuelven azules al hover, con escena urbana ilustrada y cierre con la banda de impacto azul «Aprovechar · Automatizar · Supervisar · Modernizar».
9. **A quién nos dirigimos** (`#a-quien`) — ayuntamientos, empresas de limpieza viaria y operadores, con índices serif y `/03` en mono.
10. **Contacto** (`#contacto`) — canales configurados y formulario validado, con la tarjeta oscura de lema en cursiva.
11. **Pie** — campo azul con contornos y banda de impacto azul en la cabecera, y tarjeta oscura con marca de agua del isotipo: lema gigante, navegación, contacto, app demo, redes (si están configuradas), textos legales y aviso de maqueta.

---

## Accesibilidad y rendimiento

- HTML semántico, un solo `h1`, jerarquía de encabezados, enlaces «Saltar al contenido» y `aria-current` en la navegación activa.
- Scrollspy calculado con la posición real de las secciones en el DOM y la posición de scroll (no con índices de una lista fija): sigue el orden real de la página al bajar y al subir, se actualiza al redimensionar y se limita a la última sección con enlace al llegar al final del documento.
- Diseño adaptable revisado a 320, 390, 768, 1024, 1100, 1280, 1366 y 1440 px sin desbordamiento horizontal: espaciado vertical de secciones reducido en móvil, arquitectura de la sección Tecnología apilada, panel de mantenimiento sin altura fija en móvil, bloque de plataforma con el teléfono y el botón de la app visibles sin recortes, pie con enlaces en dos columnas, menú móvil de tipografía grande con los siete enlaces y la llamada a la acción, y palabra de contorno del Hero oculta por debajo de `lg` para dejar limpios los botones en móvil y tableta.
- Campos de formulario a 16 px en móvil (evita el zoom automático de iOS) y objetivos táctiles de al menos 44 px en botones, enlaces del pie, selector de tema y menú.
- App demo: enlace «Saltar al contenido», `aria-pressed`/`aria-current` en pestañas, filtros y vehículos, etiquetas accesibles en los controles del mapa, errores con `role="alert"`, foco visible, controles de 44 px y avisos explícitos de que los datos son de ejemplo y solo se guardan en el navegador.
- Ventanas emergentes con `role="dialog"`, foco atrapado, cierre con `Escape` y restauración del foco.
- Comparador antes/después operable con teclado (`←`/`→`, `Inicio`/`Fin`).
- Modo claro / oscuro con botón accesible (`aria-label` dinámico), persistencia y respeto inicial por `prefers-color-scheme`.
- Soporte de `prefers-reduced-motion`: desactiva animaciones, parallax y desplazamientos suaves; la marquesina y los contornos quedan quietos, el reel «VELIA en movimiento» pasa a una rejilla estática y la apertura cinemática se reduce a un logotipo estático de medio segundo. El preloader de arranque de `index.html` también detiene la turbina.
- Apertura cinemática con `aria-hidden="true"`, sin capturar el foco ni el puntero, y temporizador de seguridad para no bloquear nunca la página.
- SEO: metadatos en español, Open Graph/Twitter, canonical, JSON-LD (`Organization`), manifiesto e iconos. La app demo (`app.html`) queda fuera de la indexación (`noindex, follow`).
- Sin peticiones a imágenes externas: solo fuentes locales y recursos propios.

### Optimizaciones de rendimiento aplicadas

- **Montaje diferido bajo el pliegue** (`LazyMount.jsx`): los vehículos SVG, mapas y paneles de plataforma que no están en la primera pantalla se montan cuando su contenedor se acerca al viewport (700 px de margen). Cada bloque reserva exactamente la misma caja que el contenido real (`aspect-[2/1]` para las barredoras, esqueleto con la misma altura para la escena urbana y alturas fijas para los paneles), de modo que la altura total del documento y los saltos a anclas no cambian. En la carga inicial se pasa de ~4.900 a ~1.950 nodos DOM (≈ −60 %), y al recorrer la página se montan todos sin variar la altura total.
- **Sin filtros `blur` decorativos**: los pocos resplandores que quedan (Hero, Plataforma, tarjetas oscuras y cabecera) son gradientes radiales (`radial-gradient`), no `filter: blur(...)` sobre bloques grandes. El comparador y la escena urbana tampoco aplican `drop-shadow` a la barredora animada. El único desenfoque de fondo que quedaba (`backdrop-filter` en las píldoras de la cabecera y en las tarjetas del Hero) se ha sustituido por fondos casi opacos (90–95 %), evitando repintar el desenfoque de toda la página en cada fotograma de scroll.
- **Animaciones que solo trabajan cuando se ven**: `Marquee` y `Contours` con deriva usan `useInViewport` (`IntersectionObserver` con 120 px de margen) y reciben `animation-play-state: paused` (y `will-change: auto`) al salir de pantalla; el scrollspy memoriza las secciones ordenadas para no consultar el DOM en cada fotograma; la pista del reel horizontal lleva `will-change: transform` y solo se monta la variante activa (escritorio o móvil) con `useMediaQuery`.
- **Carga inicial más ligera**: la ilustración SVG de la barredora del Hero se monta cuando arranca la portada (tras la apertura), reservando su caja `aspect-[2/1]` para no provocar saltos de layout; el resto de vehículos, mapas y paneles siguen usando `LazyMount`.
- **Framer Motion bajo demanda**: la web usa `LazyMotion` con `domAnimation` y componentes `m` (en lugar de `motion`), de modo que solo se carga el conjunto de funciones de animación que realmente se usa (animaciones, variantes, gestos y salidas). Esto reduce el chunk de movimiento de ~171 kB a ~118 kB (~43,6 kB gzip).
- **Carga de fuentes**: se precargan Satoshi 700/400/900, IBM Plex Mono 400 e Instrument Serif cursiva (las variantes usadas en portada, titulares y logotipo) y todas las fuentes siguen autohospedadas.
- **Modelo memorizado**: `Sweeper` está envuelto en `memo`, comparte `useId` para sus degradados y solo se vuelve a renderizar cuando cambia la variante, la percepción o el estado animado.
- **Reparto de paquetes**: React, Framer Motion, iconos y el código de la web van en chunks separados para aprovechar la caché del navegador; la app demo es una entrada independiente que la web solo descarga al abrir `/app.html`.
- Se valoró `content-visibility: auto` en secciones, pero se descartó porque los tamaños intrínsecos provisionales descolocaban los saltos de ancla; el montaje diferido consigue el ahorro sin ese efecto.

---

## Notas antes de publicar

- [ ] Sustituir `contacto@velia.example` y el dominio `velia.example` en `src/config/site.js` e `index.html`.
- [ ] Configurar `formEndpoint` o confirmar el envío por `mailto:`.
- [ ] Completar y revisar los textos legales en `src/config/legal.js`.
- [ ] Añadir teléfono, dirección y redes sociales si procede.
- [ ] Sustituir `og-image.jpg` si se dispone de fotografía o arte final propio.
- [ ] La app de `/app.html` es una demostración local: antes de un uso real hay que conectar un backend/API municipal, sustituir los datos de ejemplo de `src/app/store.js`, revisar los avisos legales y decidir si debe seguir con `noindex`. El acceso desde la web está en `Platform.jsx` (botones «Probar la app VELIA (demo)» / «Abrir la app VELIA (demo)», tarjeta «App ciudadana») y en el pie (`Footer.jsx`).
