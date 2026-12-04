# MEMORY.md — Ensamble Vocal Acrux

> Documentación de contexto del proyecto. Última revisión: **03/12/2026**.

## 1. Resumen

Sitio web estático (HTML + CSS + JavaScript vanilla, sin build) del **Ensamble Vocal Acrux**, coro fundado en 2023 en Mendoza, Argentina. Difunde conciertos, programa, integrantes, galería y vías de contacto/audición.

- **Director:** Ricardo Portillo
- **Asistente de Dirección:** Marina Faggian (Lic. en Dirección Coral)
- **Contacto:** ensamblevocalacrux@gmail.com
- **Sitio publicado:** https://ensamblevocalacrux.netlify.app (mencionado en los flyers)
- **Repositorio:** GitHub (ver remotos en §9)

## 2. Estado actual del repositorio

- Rama activa: `main`
- **Fase 1 aplicada (28/11/2026):** tipografía corregida, footer con año dinámico, imágenes vacías eliminadas, formulario unificado, datos de integrantes corregidos y `flyers/flyers/index.html` reparado. Commit `690c97b`.
- **Fase 2 aplicada (28/11/2026):** datos separados en `js/data.js`, lógica en `js/app.js`, galería e integrantes generados dinámicamente, carrusel mejorado y `script.js` eliminado. Commit `9cea569`.
- **Fase 3 aplicada (28/11/2026):** refactor de CSS/HTML, `box-sizing`, corrección de overflow móvil, eliminación de selectores muertos, metadatos, skip link, foco visible, mejoras de contraste y `prefers-reduced-motion`. Commit `2cbb0f2`.
- **Fase 4 aplicada (28/11/2026):** SEO y performance básica: metadatos Open Graph/Twitter/JSON-LD, canonical, robots, preload del hero, hero convertido a JPEG optimizado, lazy loading en el póster y `fetchpriority` en la primera imagen de la galería. Commit `a4ff2b0`.
- **Fase 5 aplicada (28/11/2026):** mejoras en flyers y documentación: metadatos, fuentes consolidadas, fondo responsive, alt descriptivo en el QR y README de variantes. Commit `cefc2f2`.
- **Fase 6 aplicada (28/11/2026):** infraestructura y SEO técnico: `.gitignore`, `netlify.toml` con headers y cache, `robots.txt`, `sitemap.xml` y favicon SVG. Commit `ea536f5`.
- **Plan inicial completado:** se aplicaron las 6 fases acordadas. Los datos del próximo concierto, el apellido de Candelaria y la verificación del deploy en Netlify quedaron resueltos. La galería y los remotos ya estaban resueltos.
- **Remotos corregidos (28/11/2026):** `origin` → `https://github.com/nllopiz/acrux.git`; se eliminó el remoto erróneo `nlllopiz`. Push de `main` realizado (`c530653..6a7c4df`).
- **Mudanza (01/12/2026):** el rediseño pasó de `web-acrux-2/` a la raíz y el sitio anterior se archivó completo en `web-acrux-0/`. La raíz es ahora el sitio actual; la versión anterior no se enlaza. Ver §12.
- **SEO (01/12/2026):** la raíz pasó a `index, follow` con canonical, Open Graph, Twitter Card y JSON-LD (`MusicGroup`); `web-acrux-0/` quedó `noindex` con meta y `X-Robots-Tag` en `netlify.toml`.
- **Estado Git (02/12/2026):** commit `675e97c` con el subtítulo al doble y los datos del concierto de cierre; pusheado a `origin/main` y desplegado en Netlify.
- **Contenido publicado (02/12/2026):** hero con subtítulo "ENSAMBLE VOCAL" a `clamp(1.7rem, 3.6vw, 2.1rem)`; sección Conciertos con "Cierre de Temporada 2026" (viernes 4 de diciembre, 21:00, Sala Elina Alba, entrada libre y gratuita).
- **Programa editable (03/12/2026):** cada obra de `js/data.js` tiene `activo: true/false`; `js/app.js` filtra las inactivas. Las 8 obras que estaban comentadas ahora quedan en el array con `activo: false`. Commit `8d9c816`.
- **Galería y programa (03/12/2026):** la foto de la performance quedó como `coro23.jpeg` (800×447, ~62 KB) y la foto grupal anterior pasó a `coro24.jpeg`; el carrusel tiene 23 fotos (se quitaron `coro8.jpeg`, `coro18.jpeg` y `coro19.jpeg`). El programa del cierre quedó con 12 obras activas; EARTH SONG y LA MORENA pasaron a activas y se reordenaron las obras. Commits `c8be68d` (programa y primera foto), `4971abd` (reordenamiento `coro23`/`coro24`) y `af2a64a` (fotos quitadas).
- **Carrusel (03/12/2026):** el avance usa `translateX(-N × 100%)` en lugar de píxeles; se eliminó la medición con `clientWidth`, que acumulaba un resto de la foto anterior con anchos fraccionarios (zoom o escalado de Windows). Commit `eee9451`. Verificado a 390, 768 y 1440 px con anchos fraccionarios: resto 0 en los 23 slides y wrap-around correcto.
- Verificado con Chrome headless en 320, 390, 768 y 1440 px: sin overflow horizontal, subtítulo en 2 líneas a 320 px y 1 línea desde 390 px, 23 slides, 36 integrantes, 4 grupos por cuerda, sticky header, toggle del programa y póster nuevo cargando. La versión archivada también se verificó y conserva sus recursos.
- `MEMORY.md` se mantiene como documentación viva del proyecto.
- `.gitignore` restaurado en la raíz; `netlify.toml` sigue publicando `.` y el deploy es estático (sin build).

## 3. Estructura de archivos

```
Web Acrux/
├── index.html                  # Página principal (sitio actual)
├── style.css                   # Sistema visual azul noche, plata y blanco
├── favicon.svg                 # Favicon SVG
├── .gitignore                  # Archivos ignorados por Git
├── netlify.toml                # Deploy, headers y X-Robots-Tag para web-acrux-0/
├── robots.txt                  # Reglas para crawlers
├── sitemap.xml                 # Mapa del sitio
├── README.md                   # Guía del sitio actual
├── GALERIA.md                  # Flujo de la galería actual
├── MEMORY.md                   # Este documento
├── js/
│   ├── data.js                 # Datos editables (conciertos, integrantes, galería)
│   └── app.js                  # Lógica de render e interacción
├── scripts/
│   ├── actualizar-galeria.js   # Sincroniza images/galeria/ con el array galeria de data.js
│   └── normalizar-imagenes.py  # Redimensiona y recomprime imágenes (max 1600 px, JPEG calidad 82)
├── .vscode/
│   ├── settings.json           # Live Server en puerto 5501
│   └── launch.json             # Launch de Chrome en http://localhost:5501
├── images/
│   ├── Estrella1.jpg           # Fondo del hero
│   ├── conciertos/             # 7 pósters (incluye flyerConciertoCierre2026.jpeg)
│   └── galeria/                # 23 fotos del carrusel
└── web-acrux-0/                # Versión anterior archivada y autocontenida
    ├── index.html
    ├── style.css
    ├── favicon.svg
    ├── GALERIA.md
    ├── .gitignore
    ├── js/
    ├── images/
    │   ├── galeria/            # 25 fotos
    │   ├── conciertos/         # 6 pósters
    │   └── convocatorias/      # 3 imágenes
    ├── scripts/
    └── flyers/
        ├── audiciones/
        └── flyers/
```

## 4. Sitio principal (`index.html`)

La página incluye un **skip link** ("Saltar al contenido") y un bloque `<noscript>` con vías de contacto. El `<main>` tiene `id="contenido"` y `tabindex="-1"` para recibir el foco.

Secciones dentro de `<main>`:

1. **Header sticky** con logo "ACRUX" y navegación: Inicio, Conciertos, Nosotros, Galería, Sumate, Contacto. Los enlaces usan anclas internas y el `<nav>` tiene `aria-label="Navegación principal"`.
2. **Hero** (`#inicio`): fondo `images/Estrella1.jpg` con overlay azul noche; título "ACRUX", subtítulo "ENSAMBLE VOCAL" y botones "Próximos conciertos" y "Conocenos". El hero se precarga con `<link rel="preload">`.
3. **Próximos Conciertos** (`#proxConciertos`): la sección tiene el id directamente (se eliminó el ancla vacía) y el contenedor `#conciertos-list` se llena desde `js/app.js` con los datos de `js/data.js`.
4. **Sobre Nosotros** (`#sobre-nosotros`, con `.section-alt`): historia del coro (nombre inspirado en Alpha Crucis), director y asistente, y grilla `.members-grid` generada por JS.
5. **Galería** (`#galeria`): carrusel con 23 imágenes. El HTML solo contiene `.carousel-slide` vacío; las imágenes se generan desde el array `galeria` de `js/data.js`. El carrusel es una región accesible (`role="region"`, `aria-roledescription="carrusel"`, `aria-label="Galería de fotos"`) y los botones tienen `type="button"` y etiquetas descriptivas.
6. **Sumate** (`#sumate`, con `.section-alt`): invitación a audiciones con enlace corto al Formulario de Google: `https://forms.gle/JcPsyFKEUiJkVZHD8` (verificado: "Formulario de audición para aspirantes 2026").
7. **Contacto** (`#contacto`): email de contacto. El enlace de Instagram está comentado.
8. **Footer**: "© 2026 Ensamble Vocal Acrux"; el año se actualiza dinámicamente con JS (`#year`).

El `<head>` define título ("Ensamble Vocal Acrux | Coro de Mendoza"), `meta description`, `author`, `theme-color` (`#060F1A`), `robots` con `index, follow`, canonical, Open Graph, Twitter Card y JSON-LD (`MusicGroup`).

Dependencias externas: solo Google Fonts (**Italiana** y **Inter**).

SEO: title, meta description, author, theme-color, robots (`index, follow`), canonical, Open Graph, Twitter Card, JSON-LD (`MusicGroup`) y preload del hero. `robots.txt` y `sitemap.xml` apuntan a la URL publicada; el archivo `web-acrux-0/` se marca `noindex` por meta y por header `X-Robots-Tag`.

Carga de scripts al final del `<body>`:

```html
<script src="js/data.js"></script>
<script src="js/app.js"></script>
```

Son scripts clásicos (no módulos), por lo que el sitio funciona también abriendo `index.html` directamente con `file://`.

## 5. Datos y lógica

### 5.1 `js/data.js`

Define `window.ACRUX_DATA` con tres colecciones:

- **`conciertos`**: array de conciertos. Actualmente hay uno activo:
  ```js
  {
      id: 1,
      activo: true,
      mostrarDatos: true, // Muestra fecha, hora, lugar, dirección y entrada
      titulo: "Cierre de Temporada 2026",
      descripcion: "",
      img: "images/conciertos/flyerConciertoCierre2026.jpeg",
      fecha: "Viernes 04 de Diciembre 2026",
      hora: "21:00",
      lugar: "Sala Elina Alba",
      direccion: "España y Gutiérrez, Ciudad de Mendoza",
      entrada: "Libre y gratuita",
      programa: [ ... ]
  }
  ```
- **`integrantes`**: 36 personas con `nombre` y `cuerda`.
- **`galeria`**: rutas de imágenes en el orden en que se muestran. Se sincroniza con la carpeta `images/galeria/` mediante `node scripts/actualizar-galeria.js` (los marcadores `// GALERIA_INICIO` y `// GALERIA_FIN` delimitan la lista). Conserva el orden existente y agrega al final las imágenes nuevas.

El concierto de cierre se publicó el 02/12/2026 con `mostrarDatos: true`; la sección muestra el póster, los datos del evento y el programa completo (12 obras activas). El `id` numérico se usa para los `aria-controls` del toggle del programa.

Cada obra del `programa` tiene un campo booleano `activo`: las obras con `activo: false` quedan guardadas en el archivo pero no se renderizan. `js/app.js` filtra antes de ordenar por `orden`. Para sacar una obra del programa alcanza con poner `activo: false`; no hace falta comentar el objeto.

### 5.2 `js/app.js`

IIFE con `'use strict'` que lee `window.ACRUX_DATA` y ejecuta todo al `DOMContentLoaded`.

- **`renderConciertos()`**: filtra los conciertos con `activo: true` (o usa todos si ninguno está activo), genera una `.concierto-item` por concierto y muestra un mensaje si no hay datos. Filtra las obras con `activo: false` y ordena el programa con `Number(a.orden) - Number(b.orden)`.
- **`renderObra(obra)`**: arma cada `<li>` con los campos opcionales (compositor, letra, arreglo, género, año, etc.) y la nota.
- **`renderDatosConcierto(concierto)`**: solo renderiza fecha/hora/lugar/dirección/entrada si `mostrarDatos` es `true`.
- **Toggle del programa**: el botón alterna la clase `.is-open` en `.programa-detail`, actualiza `aria-expanded` y cambia el texto entre "Ver Programa" y "Ocultar Programa".
- **`renderGaleria()`**: genera las 23 `<img>` dentro de `.carousel-slide`; la primera carga de forma eager y el resto con `loading="lazy"` y `decoding="async"`.
- **`initCarrusel()`**:
  - Navegación manual (prev/next) con wrap-around.
  - Autoplay cada 5 s.
  - Pausa al pasar el mouse o al enfocar un control; reanuda al salir.
  - Pausa cuando la pestaña no está visible.
  - Swipe táctil (umbral de 50 px).
  - Respeta `prefers-reduced-motion` (no inicia autoplay).
  - Desplazamiento porcentual (`translateX(-N × 100%)`), exacto también con anchos fraccionarios.
- **`renderIntegrantes()`**: agrupa por cuerda en el orden Soprano → Contralto → Tenor → Bajo, ordena alfabéticamente con `localeCompare('es')` y agrega un título de grupo (`.members-group-title`).
- **Año dinámico**: actualiza `#year` con `new Date().getFullYear()`.

### 5.3 Programa activo (12 obras)

| Orden | Título | Autor / detalle |
|---|---|---|
| 1 | AVE MARIS STELLA | Piotr Janczak (2011) |
| 2 | SICUT LILIUM INTER SPINAS | M. Raczynski (2006) |
| 3 | THERE WILL BE REST | Frank Ticheli, letra de Sara Teasdale (1999) |
| 4 | A LITTLE WHILE | Ily Mathew Maniano (2020) |
| 5 | GLORIA CUM SANCTO SPIRITU | Hyo-Won Woo (2002) |
| 6 | EARTH SONG | Frank Ticheli (2006) |
| 7 | PRAYER | Henry Newmann, arreglo René Clausen (2009) |
| 8 | LOS MAREADOS | letra Enrique Cadícamo, arreglo Liliana Cangiano (1991); solistas Ivana Morales y Mariano Arenas |
| 9 | LA MORENA | arreglo Julio Morales (2013) |
| 10 | LIGHT OF A CLEAR BLUE MORNING | Dolly Parton, arreglo Craig Hella Johnson (2010) |
| 11 | DIES IRAE | Michael John Trotta, texto tradicional (2020) |
| 12 | SWING LOW, SWEET CHARIOT | Spiritual, arreglo David L. Brunner (1994) |

El array contiene 18 obras: 12 activas y 6 inactivas.

**Obras inactivas (6, `activo: false`):** ALLELUIA (Fredrik Sixten), O NATA LUX (Morten Lauridsen), SIXTEEN TONS (Merle Travis / Kirby Shaw), BALDOSA FLOJA (versión coral Rolando Budini), TE QUIERO (Benedetti / Favero / Cangiano) y SAMBA LANDÓ (Manns / Salinas / Seves, arreglo Joaquín Martínez Dávila).

### 5.4 Integrantes (36)

- **Sopranos (10):** Ángela Cano, Candelaria Vargas, Gianna Hoheb, Marcia Sanchez, Maria Ines Cabrera, Marina Faggian, Mercedes Bosch, Rocío Pascual, Romina Lombardo, Valeria Valdivieso.
- **Contraltos (9):** Claudia Corvalán, Florencia Adam, Jesuana Guerra, Jimena Moyano, Lourdes Céspedes, María Fernanda Lavenia, Marianela Severino, Valeria Echenique, Victoria Peinetti.
- **Tenores (9):** Bruno Bitar, Cristian Zúñiga, Emanuel Tuzzi, Javier Torres, Lucas Martinez, Lucio Marinsalda, Marcelo Ayos, Mariano Arenas, Denis Ozan.
- **Bajos (8):** Agustín Blanc, Bruno Schafer, Facundo Paez, Gustavo Longo, Kevin Caillet Bois, Matías Corvalán, Norberto Llopiz, Pablo Vergara.

Datos corregidos en la Fase 1: "Critian" → "Cristian" y Denis Ozan se movió al bloque de tenores (su cuerda declarada). El apellido de Candelaria ("Vargas") se completó y quedó en el grupo de sopranos.

## 6. Estilos (`style.css`)

Sistema visual del sitio actual: azul noche, plata y blanco.

Variables principales en `:root`:

| Variable | Valor | Uso |
|---|---|---|
| `--noche-950` | `#060F1A` | fondo general |
| `--noche-900` | `#0A1928` | secciones alternas |
| `--noche-800` | `#0F2438` | tarjetas y paneles |
| `--noche-700` | `#16324B` | hover de tarjetas |
| `--plata` | `#C7CEDA` | textos secundarios y bordes |
| `--blanco` | `#F7F9FC` | títulos y botones |
| `--acero` | `#7FA3C8` | acento y enlaces |
| `--texto` | `#B9C3D2` | texto corrido |
| `--texto-tenue` | `#8C99AC` | texto auxiliar |

- Tipografía: **Italiana** para títulos y logo; **Inter** para cuerpo, etiquetas y botones.
- `--ancho: 1120px`; contenedor `min(1120px, 100% - 48px)`, y `100% - 32px` en móvil.
- Header sticky con `backdrop-filter`, borde inferior y navegación en mayúsculas; a 860 px pasa a dos filas.
- Hero de `100svh` con imagen `Estrella1.jpg`, overlays y botones primario/ghost.
- Subtítulo del hero: `clamp(1.7rem, 3.6vw, 2.1rem)`, mayúsculas y `letter-spacing: 0.32em`; a 320 px ocupa 2 líneas y desde 390 px entra en 1 línea.
- Secciones `.section` con espaciado fluido; `.section-alt` para Nosotros y Sumate.
- Directores en 2 columnas (1 en móvil); integrantes con `auto-fill, minmax(170px, 1fr)` y 2 columnas a 640 px.
- Carrusel con `height: clamp(260px, 56vw, 580px)`, `object-fit: cover`, botones circulares y transición de 620 ms.
- Programa oculto por defecto; `.programa-detail.is-open` lo muestra con animación.
- Breakpoints en 860 px y 640 px; sin overflow en 320 px.
- `:focus-visible`, skip link, `scroll-margin-top` (96 px; 150 px en móvil) y `prefers-reduced-motion`.
- Las variables y reglas del sitio anterior quedaron solo en `web-acrux-0/style.css`.

## 7. Pósters, flyers y convocatorias

### 7.1 Póster del concierto activo

- `images/conciertos/flyerConciertoCierre2026.jpeg` (1081×1351, ~374 KB) es el póster del concierto de cierre.
- `js/data.js` lo referencia con `mostrarDatos: true`: se muestran el título, la fecha (viernes 4 de diciembre de 2026, 21:00), el lugar (Sala Elina Alba), la dirección (España y Gutiérrez, Ciudad de Mendoza), la entrada libre y gratuita y el programa.
- Reemplazó al póster `EmocionesCompartidas-2026-10-19.jpeg`, que quedó archivado en `web-acrux-0/images/conciertos/`.

### 7.2 Material archivado en `web-acrux-0/`

Los flyers y las convocatorias se movieron junto con el sitio anterior:

- `web-acrux-0/flyers/audiciones/`: póster de audiciones de la Temporada Artística 2026 (fondo `estrellas.jpg`, QR al formulario, ensayos miércoles 20:30–23:00 en el Colegio de Abogados de Mendoza).
- `web-acrux-0/flyers/flyers/`: tres variantes del flyer del concierto del 5/7/2026 (`flyer_acrux_2026.html`, `flyer_acrux_2026 copy.html` e `index.html` con `style.css`). Basílica Nuestra Señora de Luján de Cuyo, entrada libre; fondo azul noche, Cruz del Sur y detalles dorados (`#C9A84C`).
- `web-acrux-0/images/convocatorias/`: 3 imágenes de convocatorias.
- El HTML del flyer indica 20:00 hs y el póster dice 21:00 hs; la discrepancia sigue sin resolver.
- `web-acrux-0/flyers/` es autocontenido: no tiene referencias `../` y no comparte el CSS del sitio actual.

## 8. Problemas conocidos / TODO

Las fases 1–6 se aplicaron al sitio anterior, hoy archivado en `web-acrux-0/`. Se conservan como historial; no describen todo el sitio actual.

**Resueltos en la mudanza (01/12/2026):**
- El rediseño pasó de `web-acrux-2/` a la raíz.
- El sitio anterior completo (HTML, CSS, JS, imágenes, scripts, flyers y convocatorias) se movió a `web-acrux-0/`.
- Se verificó que ambos sitios carguen sin imágenes rotas y con recursos locales.
- `README.md` y `GALERIA.md` de la raíz se actualizaron para describir el sitio actual.
- `web-acrux-0/GALERIA.md` aclara que sus comandos se ejecutan desde esa carpeta.
- Se restauró `.gitignore` en la raíz.
- SEO de la raíz: `index, follow`, canonical, Open Graph, Twitter Card, JSON-LD (`MusicGroup`), `lastmod` en el sitemap y `X-Robots-Tag` para `web-acrux-0/`.

**Resueltos en Fase 1 (28/11/2026):**
- Tipografía `Montserral` → `Montserrat`.
- Imágenes vacías del nav y de Sumate eliminadas.
- Formulario de audiciones unificado al enlace corto `forms.gle/JcPsyFKEUiJkVZHD8`.
- Nota de "AVE MARIS STELLA" sin Markdown literal (ahora usa `<strong>`).
- Footer con año dinámico.
- "Critian" → "Cristian" y Denis Ozan movido al bloque de tenores.
- `flyers/flyers/index.html` reparado con `flyers/flyers/style.css`.

**Resueltos en Fase 2 (28/11/2026):**
- Datos separados de la lógica (`js/data.js` + `js/app.js`).
- Galería generada desde un array (ya no hay 24 `<img>` hardcodeadas en el HTML).
- Integrantes agrupados por cuerda y ordenados alfabéticamente.
- Carrusel con pausa en hover/foco, swipe, `prefers-reduced-motion` y pausa al ocultar la pestaña.
- Programa con clase `.is-open` y `aria-expanded`.
- `script.js` eliminado.

**Resueltos en Fase 3 (28/11/2026):**
- `box-sizing: border-box` global y corrección del overflow horizontal en móvil (verificado a 320 px).
- Reemplazo de `section:nth-child(even)` por `.container.section-alt`.
- Eliminación de selectores muertos, Open Sans y Font Awesome.
- Metadatos (title, description, author, theme-color), skip link, `aria-label` en nav y carrusel, `type="button"` y `noscript`.
- Contraste de enlaces, botones, tarjetas y textos secundarios.
- Foco visible, `scroll-margin-top` y `prefers-reduced-motion`.
- Corrección del selector `.contact-btn` (estaba bajo `#contacto` y el botón vive en `#sumate`).

**Resueltos en Fase 4 (28/11/2026):**
- Metadatos Open Graph, Twitter Card y JSON-LD (`MusicGroup`).
- Canonical, robots y preload del hero.
- Hero convertido de PNG (1.5 MB) a JPEG optimizado (94 KB).
- Lazy loading, `decoding="async"` y dimensiones en el póster.
- `fetchpriority="high"` en la primera imagen de la galería.

**Resueltos en Fase 5 (28/11/2026):**
- Metadatos, theme-color y fuentes consolidadas en `flyers/flyers`.
- `role="img"` y comentario de verificación de horario en el flyer.
- Metadatos y fondo responsive en `flyers/audiciones`.
- Alt descriptivo en el QR.
- README en `flyers/` con las variantes.

**Resueltos en Fase 6 (28/11/2026):**
- `.gitignore`, `netlify.toml` con headers y cache.
- `robots.txt` y `sitemap.xml`.
- Favicon SVG y su referencia en el head.

**Normalización de imágenes (28/11/2026):**
- Se agregó `scripts/normalizar-imagenes.py` (Pillow): redimensiona a máx. 1600×1600 px y recomprime como JPEG progresivo calidad 82.
- Se aplicó a `images/galeria/` e `images/conciertos/`: 31 imágenes; el conjunto quedó en ~5,7 MB. `coro12.jpeg` pasó de 1600×2843 a 900×1600.
- La galería se sincroniza con `node scripts/actualizar-galeria.js`; instrucciones en `GALERIA.md`.

**Resueltos (02/12/2026):**
- **Concierto:** la sección muestra el póster, el título, la fecha/hora/lugar/dirección/entrada y el programa del Cierre de Temporada 2026 (4/12, Sala Elina Alba).
- **Apellido de Candelaria:** "Candelaria Vargas", en sopranos.
- **Subtítulo del hero:** "ENSAMBLE VOCAL" al doble de tamaño (`clamp(1.7rem, 3.6vw, 2.1rem)`).
- **Commit:** `675e97c` con el subtítulo y los datos del concierto, pusheado y verificado en Netlify.

**Pendientes:**
1. **Netlify:** `netlify.toml` publica `.`, así que también publica `web-acrux-0/`, que se marca noindex por header. Evaluar si conviene excluir el archivo de la publicación.
2. **Horario del flyer archivado:** el HTML del 5/7/2026 indica 20:00 hs y el póster 21:00 hs. Resolver solo si se reutiliza ese material.
3. **Órdenes de obras inactivas:** ALLELUIA (4), O NATA LUX (3) y SIXTEEN TONS (7) comparten orden con obras activas; si se activan, reasignar. BALDOSA FLOJA (13), TE QUIERO (14) y SAMBA LANDÓ (15) ya tienen orden.
4. **Ícono de Instagram:** el enlace sigue comentado. Si se reactiva, agregar un SVG inline.
5. **Flyers duplicados:** las tres variantes quedaron en `web-acrux-0/flyers/`. Reevaluar si se conserva el archivo.

## 9. Configuración y remotos

- **Desarrollo local:** Live Server en el puerto **5501** (`.vscode/settings.json`) y launch de Chrome apuntando a `http://localhost:5501` (`.vscode/launch.json`). También se puede abrir `index.html` directamente porque los scripts son clásicos.
- **Remotos Git:**
  - `origin` → `https://github.com/nllopiz/acrux.git` (remoto real).
  - El remoto erróneo `nlllopiz` fue eliminado.
  - `main` trackea `origin/main`; push inicial realizado (`c530653..6a7c4df`).
- **Deploy:** Netlify (URL `ensamblevocalacrux.netlify.app`), sitio estático sin build. `netlify.toml` publica `.` e incluye `web-acrux-0/` (noindex por `X-Robots-Tag`). Verificado el 02/12/2026: el push a `main` redeploya y producción sirve el subtítulo y el concierto actualizados.

## 10. Historial reciente

**Fase 1 aplicada el 28/11/2026** — commit `690c97b` ("fase 1: correcciones de datos, formulario y estilos").
**Fase 2 aplicada el 28/11/2026** — commit `9cea569` ("fase 2: separa datos y logica, galeria dinamica y carrusel mejorado").
**Fase 3 aplicada el 28/11/2026** — commit `2cbb0f2` ("fase 3: refactor de css y html, accesibilidad y responsive").
**Fase 4 aplicada el 28/11/2026** — commit `a4ff2b0` ("fase 4: seo y performance basica").
**Fase 5 aplicada el 28/11/2026** — commit `cefc2f2` ("fase 5: mejoras en flyers y documentacion").
**Fase 6 aplicada el 28/11/2026** — commit `ea536f5` ("fase 6: infraestructura y seo tecnico").
**Mudanza a la raíz (01/12/2026)** — el rediseño pasó a la raíz y el sitio anterior a `web-acrux-0/`; documentación actualizada, SEO de la raíz y verificación de ambos sitios. Commit `ddbe977`.
**Contenido (02/12/2026)** — subtítulo "ENSAMBLE VOCAL" al doble y datos del Cierre de Temporada 2026; commit `675e97c`.
**Programa editable (03/12/2026)** — campo `activo` por obra y filtro en `js/app.js`; commit `8d9c816`.
**Galería y programa (03/12/2026)** — 23 imágenes (`coro23.jpeg` y `coro24.jpeg` reordenadas; se quitaron `coro8`, `coro18` y `coro19`) y programa con 12 obras activas; commits `c8be68d`, `4971abd` y `af2a64a`.
**Galería y remotos (28/11/2026):**
- `5a2ca1e` — script `scripts/actualizar-galeria.js`.
- `868717c` — normalización de imágenes (Pillow).
- `467a736` — `GALERIA.md`.
- `feb88d0` — `coro23.jpeg` normalizada y agregada.
- `6a7c4df` — segunda pasada de normalización (máx. 1600×1600).
- Remoto corregido a `nllopiz/acrux` y push de `main` (`c530653..6a7c4df`).

```
eee9451 galeria: corrige el desplazamiento del carrusel
af2a64a galeria: quita coro8, coro18 y coro19
4971abd galeria: sincroniza coro23 y coro24
c8be68d contenido: agrega foto a la galeria y actualiza el programa
8d9c816 programa: agrega activo por obra y filtra las inactivas
6c23828 seo: actualiza lastmod del sitemap
07cfaed docs: actualiza MEMORY y README con el concierto y el subtitulo
675e97c contenido: subtitulo al doble y datos del concierto de cierre
b3c7111 datos
ddbe977 mudanza: sitio nuevo en la raiz, archivo web-acrux-0 y seo
6a7c4df chore: segunda pasada de normalizacion (max 1600x1600)
feb88d0 feat: agrega coro23 a la galeria (normalizada y sincronizada)
467a736 docs: agrega GALERIA.md con instrucciones de imagenes
868717c feat: normalizacion de imagenes de galeria y conciertos
5a2ca1e feat: script para sincronizar la galeria con la carpeta de imagenes
f53f2e3 docs: actualiza MEMORY.md con las fases 5 y 6
ea536f5 fase 6: infraestructura y seo tecnico
cefc2f2 fase 5: mejoras en flyers y documentacion
a4ff2b0 fase 4: seo y performance basica
2cbb0f2 fase 3: refactor de css y html, accesibilidad y responsive
63c0ce5 docs: actualiza MEMORY.md con la fase 2
9cea569 fase 2: separa datos y logica, galeria dinamica y carrusel mejorado
97cc18d docs: registra el commit de la fase 1 en MEMORY.md
690c97b fase 1: correcciones de datos, formulario y estilos
c530653 correccion ruta imagen
deefb2f cambio imagen concierto
41663ec correcciones
f9268f0 correcciones integrantes
fdfd4ac corrección json
058bb0c correccion json
569c778 concierto 19-10-2026
a59e242 corrección integrantes
640cd3c corrección rutas ultimas fotos
3974a86 fotos concierto 6
```

## 11. Convenciones para futuras ediciones

- **Sitio actual:** la raíz del repositorio. **Archivo:** `web-acrux-0/`, completo y autocontenido.
- **Contenido** (conciertos, programa, integrantes, galería): editar `js/data.js`, no el HTML.
- **Programa:** para sacar una obra del programa, poner `activo: false` en su objeto; para incluirla, `activo: true`. No comentar ni borrar el objeto. Si la obra no tiene `orden`, asignarlo al activarla.
- **Lógica**: editar `js/app.js`. Mantener los scripts clásicos (sin módulos) para conservar la compatibilidad con `file://`.
- No agregar imágenes de galería directamente en `index.html`: copiarlas a `images/galeria/` y ejecutar `node scripts/actualizar-galeria.js` (o editar el array `galeria` de `js/data.js` respetando los marcadores).
- Antes de subir imágenes nuevas, normalizarlas con `python scripts/normalizar-imagenes.py` (máx. 1600 px, JPEG calidad 82), desde la raíz.
- Mantener el idioma español (`lang="es"`) y el tono del contenido.
- Respetar las variables de color de `:root` del sitio actual (azul noche, plata y blanco); no introducir colores sueltos.
- Para alternar el fondo de una sección, usar `.section-alt` en la `<section>`; no depender de `nth-child`.
- Mantener las mejoras de accesibilidad: textos `alt`, `aria-label`, foco visible, skip link y contraste suficiente.
- Tipografía actual: **Italiana + Inter**. No reintroducir Montserrat, Open Sans ni Font Awesome en la raíz.
- No actualizar `web-acrux-0/` salvo que se quiera mantener el archivo como referencia: sus cambios no se propagan al sitio actual.
- Los flyers y las convocatorias viven en `web-acrux-0/`; no forman parte del sitio actual.
- Probar los cambios con Live Server en el puerto 5501 y en 320, 390, 768 y 1440 px. También se puede validar el render con Chrome headless (`--dump-dom` y `--screenshot`) o con CDP para emular viewports chicos.
- Si se publica: verificar que Netlify aplique el `X-Robots-Tag` del archivo, que el canonical y el sitemap usen el dominio final y que no se exponga documentación interna si no corresponde.

## 12. Mudanza a la raíz y archivo `web-acrux-0`

- **Objetivo:** dejar el rediseño como sitio actual en la raíz y conservar la versión anterior completa como archivo navegable.
- **Raíz (sitio actual):** `index.html`, `style.css`, `favicon.svg`, `README.md`, `GALERIA.md`, `MEMORY.md`, `netlify.toml`, `robots.txt`, `sitemap.xml`, `.gitignore`, `js/`, `images/`, `scripts/` y `.vscode/`.
- **Archivo:** `web-acrux-0/` con `index.html`, `style.css`, `favicon.svg`, `GALERIA.md`, `.gitignore`, `js/`, `images/` (25 fotos, 6 pósters y 3 convocatorias), `scripts/` y `flyers/`. No tiene `netlify.toml`, `robots.txt` ni `sitemap.xml`.
- **Paleta actual:** azul noche (`#060F1A`, `#0A1928`, `#0F2438`), plata (`#C7CEDA`) y blanco (`#F7F9FC`); acento acero (`#7FA3C8`).
- **Tipografía actual:** Italiana (títulos) + Inter (texto). La versión archivada usa Montserrat + Italiana.
- **Funcionalidad:** conserva conciertos, programa con toggle, carrusel, integrantes por cuerda, formulario, contacto y año dinámico. `js/app.js` y `js/data.js` funcionan sin cambios.
- **Relación entre versiones:** son autocontenidas y no se enlazan entre sí. Cambiar una no modifica la otra.
- **Estado:** la raíz es `index, follow` y tiene canonical, Open Graph, Twitter Card y JSON-LD (`MusicGroup`); `robots.txt` y `sitemap.xml` apuntan a la URL publicada. `web-acrux-0/` es `noindex` por meta y por `X-Robots-Tag`; `netlify.toml` publica `.` e incluye el archivo.
- **Verificación (01/12/2026):** Chrome/CDP en 320, 390, 768 y 1440 px para ambos sitios; sin overflow horizontal, 25 slides, 36 integrantes, 4 cuerdas, toggle de 10 obras, carrusel, autoplay y pausa en hover. El póster nuevo (`flyerConciertoCierre2026.jpeg`, 1081×1351, ~374 KB) carga sin errores; no hay imágenes rotas.
- **Estado (02/12/2026):** mudanza commiteada (`ddbe977`) y Netlify verificado; el póster nuevo queda publicado en la sección Conciertos.
