# MEMORY.md — Ensamble Vocal Acrux

> Documentación de contexto del proyecto. Última revisión: **29/11/2026**.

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
- **Plan inicial completado:** se aplicaron las 6 fases acordadas. Quedan pendientes los datos del próximo concierto, el apellido de Candelaria y la verificación del deploy en Netlify. La galería y los remotos ya quedaron resueltos.
- **Remotos corregidos (28/11/2026):** `origin` → `https://github.com/nllopiz/acrux.git`; se eliminó el remoto erróneo `nlllopiz`. Push de `main` realizado (`c530653..6a7c4df`).
- **Rediseño en paralelo (29/11/2026):** se creó `web-acrux-2/` como sitio autocontenido con estética azul noche, plata y blanco (Italiana + Inter). Ver §12.
- Verificado con Chrome headless en 320, 390, 768 y 1440 px: sin overflow horizontal, 25 slides, 36 integrantes, 4 grupos por cuerda, sticky header y toggle del programa funcionando.
- `MEMORY.md` se mantiene como documentación viva del proyecto.
- `.gitignore` y `netlify.toml` presentes; el deploy es estático (sin build).

## 3. Estructura de archivos

```
Web Acrux/
├── index.html                  # Página principal
├── style.css                   # Estilos del sitio principal
├── favicon.svg                 # Favicon SVG
├── .gitignore                  # Archivos ignorados por Git
├── netlify.toml                # Configuración de deploy y headers
├── robots.txt                  # Reglas para crawlers
├── sitemap.xml                 # Mapa del sitio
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
│   ├── Estrella1.jpg           # Fondo del hero (JPEG optimizado)
│   ├── conciertos/             # 6 imágenes de conciertos
│   ├── convocatorias/          # 3 imágenes de convocatorias
│   └── galeria/                # 24 fotos del carrusel
└── flyers/
    ├── audiciones/             # Póster de audiciones (HTML/CSS + QR)
    │   ├── index.html
    │   ├── style.css
    │   ├── estrellas.jpg
    │   └── QrFormAudiciones.png
    └── flyers/                 # Flyers de concierto (SVG embebido)
        ├── index.html
        ├── style.css           # Creado en Fase 1 para reparar index.html
        ├── flyer_acrux_2026.html
        ├── flyer_acrux_2026 copy.html
        └── estrellas.jpg
```

## 4. Sitio principal (`index.html`)

La página incluye un **skip link** ("Saltar al contenido") y un bloque `<noscript>` con vías de contacto. El `<main>` tiene `id="contenido"` y `tabindex="-1"` para recibir el foco.

Secciones dentro de `<main>`:

1. **Header sticky** con logo "ACRUX" y navegación: Inicio, Conciertos, Nosotros, Galería, Sumate, Contacto. Los enlaces usan anclas internas y el `<nav>` tiene `aria-label="Navegación principal"`.
2. **Hero** (`#inicio`): fondo `images/Estrella1.jpg` (JPEG optimizado, 94 KB) con overlay oscuro; título "ACRUX / ENSAMBLE VOCAL" y botón "Próximos Conciertos". El hero se precarga con `<link rel="preload">`.
3. **Próximos Conciertos** (`#proxConciertos`): la sección tiene el id directamente (se eliminó el ancla vacía) y el contenedor `#conciertos-list` se llena desde `js/app.js` con los datos de `js/data.js`.
4. **Sobre Nosotros** (`#sobre-nosotros`, con `.section-alt`): historia del coro (nombre inspirado en Alpha Crucis), director y asistente, y grilla `.members-grid` generada por JS.
5. **Galería** (`#galeria`): carrusel con 24 imágenes. El HTML solo contiene `.carousel-slide` vacío; las imágenes se generan desde el array `galeria` de `js/data.js`. El carrusel es una región accesible (`role="region"`, `aria-roledescription="carrusel"`, `aria-label="Galería de fotos"`) y los botones tienen `type="button"` y etiquetas descriptivas.
6. **Sumate** (`#sumate`, con `.section-alt`): invitación a audiciones con enlace corto al Formulario de Google: `https://forms.gle/JcPsyFKEUiJkVZHD8` (verificado: "Formulario de audición para aspirantes 2026").
7. **Contacto** (`#contacto`): email de contacto. El enlace de Instagram está comentado.
8. **Footer**: "© 2026 Ensamble Vocal Acrux"; el año se actualiza dinámicamente con JS (`#year`).

El `<head>` define título ("Ensamble Vocal Acrux | Coro de Mendoza"), `meta description`, `author` y `theme-color`.

Dependencias externas: solo Google Fonts (**Italiana** y **Montserrat**). Se quitaron **Open Sans** y **Font Awesome** por no tener uso.

SEO: title, meta description, author, theme-color, robots, canonical, Open Graph, Twitter Card, JSON-LD (`MusicGroup`) y preload del hero. El sitio también define un favicon SVG y hay `robots.txt`/`sitemap.xml` en la raíz.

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
      id: "emociones-compartidas",
      activo: true,
      mostrarDatos: false, // Fase 1: por ahora solo se muestra el póster
      titulo: "",
      descripcion: "",
      img: "images/conciertos/EmocionesCompartidas-2026-10-19.jpeg",
      // fecha, hora, lugar, direccion y entrada comentados
      programa: [ ... ]
  }
  ```
- **`integrantes`**: 36 personas con `nombre` y `cuerda`.
- **`galeria`**: rutas de imágenes en el orden en que se muestran. Se sincroniza con la carpeta `images/galeria/` mediante `node scripts/actualizar-galeria.js` (los marcadores `// GALERIA_INICIO` y `// GALERIA_FIN` delimitan la lista). Conserva el orden existente y agrega al final las imágenes nuevas.

La decisión del usuario (28/11/2026) es mostrar solo el póster y el programa, sin fecha/hora/lugar, hasta que se defina el próximo concierto. Los campos de datos del evento quedaron comentados y `mostrarDatos` en `false`.

### 5.2 `js/app.js`

IIFE con `'use strict'` que lee `window.ACRUX_DATA` y ejecuta todo al `DOMContentLoaded`.

- **`renderConciertos()`**: filtra los conciertos con `activo: true` (o usa todos si ninguno está activo), genera una `.concierto-item` por concierto y muestra un mensaje si no hay datos. Ordena el programa con `Number(a.orden) - Number(b.orden)`.
- **`renderObra(obra)`**: arma cada `<li>` con los campos opcionales (compositor, letra, arreglo, género, año, etc.) y la nota.
- **`renderDatosConcierto(concierto)`**: solo renderiza fecha/hora/lugar/dirección/entrada si `mostrarDatos` es `true`.
- **Toggle del programa**: el botón alterna la clase `.is-open` en `.programa-detail`, actualiza `aria-expanded` y cambia el texto entre "Ver Programa" y "Ocultar Programa".
- **`renderGaleria()`**: genera las 24 `<img>` dentro de `.carousel-slide`; la primera carga de forma eager y el resto con `loading="lazy"` y `decoding="async"`.
- **`initCarrusel()`**:
  - Navegación manual (prev/next) con wrap-around.
  - Autoplay cada 5 s.
  - Pausa al pasar el mouse o al enfocar un control; reanuda al salir.
  - Pausa cuando la pestaña no está visible.
  - Swipe táctil (umbral de 50 px).
  - Respeta `prefers-reduced-motion` (no inicia autoplay).
  - Recalcula el ancho en `resize` y en `load`.
- **`renderIntegrantes()`**: agrupa por cuerda en el orden Soprano → Contralto → Tenor → Bajo, ordena alfabéticamente con `localeCompare('es')` y agrega un título de grupo (`.members-group-title`).
- **Año dinámico**: actualiza `#year` con `new Date().getFullYear()`.

### 5.3 Programa activo (10 obras)

| Orden | Título | Autor / detalle |
|---|---|---|
| 1 | AVE MARIS STELLA | Piotr Janczak (2011) |
| 2 | SICUT LILIUM INTER SPINAS | M. Raczynski (2006) |
| 3 | THERE WILL BE REST | Frank Ticheli, letra de Sara Teasdale (1999) |
| 4 | A LITTLE WHILE | Ily Mathew Maniano (2020) |
| 5 | GLORIA CUM SANCTO SPIRITU | Hyo-Won Woo (2002) |
| 6 | PRAYER | Henry Newmann, arreglo René Clausen (2009) |
| 7 | LOS MAREADOS | letra Enrique Cadícamo, arreglo Liliana Cangiano (1991); solistas Ivana Morales y Mariano Arenas |
| 8 | LIGHT OF A CLEAR BLUE MORNING | Dolly Parton, arreglo Craig Hella Johnson (2010) |
| 9 | DIES IRAE | Michael John Trotta, texto tradicional (2020) |
| 10 | SWING LOW, SWEET CHARIOT | Spiritual, arreglo David L. Brunner (1994) |

**Obras comentadas (8):** ALLELUIA (Fredrik Sixten), O NATA LUX (Morten Lauridsen), EARTH SONG (Frank Ticheli), SIXTEEN TONS (Merle Travis / Kirby Shaw), LA MORENA (Julio Morales), BALDOSA FLOJA (versión coral Rolando Budini), TE QUIERO (Benedetti / Favero / Cangiano) y SAMBA LANDÓ (Manns / Salinas / Seves, arreglo Joaquín Martínez Dávila).

### 5.4 Integrantes (36)

- **Sopranos (9):** Ángela Cano, Gianna Hoheb, Marcia Sanchez, Maria Ines Cabrera, Marina Faggian, Mercedes Bosch, Rocío Pascual, Romina Lombardo, Valeria Valdivieso.
- **Contraltos (10):** Candelaria, Claudia Corvalán, Florencia Adam, Jesuana Guerra, Jimena Moyano, Lourdes Céspedes, María Fernanda Lavenia, Marianela Severino, Valeria Echenique, Victoria Peinetti.
- **Tenores (9):** Bruno Bitar, Cristian Zúñiga, Emanuel Tuzzi, Javier Torres, Lucas Martinez, Lucio Marinsalda, Marcelo Ayos, Mariano Arenas, Denis Ozan.
- **Bajos (8):** Agustín Blanc, Bruno Schafer, Facundo Paez, Gustavo Longo, Kevin Caillet Bois, Matías Corvalán, Norberto Llopiz, Pablo Vergara.

Datos corregidos en la Fase 1: "Critian" → "Cristian" y Denis Ozan se movió al bloque de tenores (su cuerda declarada). Queda pendiente el apellido de "Candelaria".

## 6. Estilos (`style.css`)

Variables en `:root`:

| Variable | Valor | Uso |
|---|---|---|
| `--primary-color` | `#0d6372` | azul oscuro |
| `--secondary-color` | `#16A2BA` | azul medio |
| `--accent-color` | `#20d6f6` | celeste de acentos |
| `--text-color` | `rgb(203, 203, 203)` | texto claro |
| `--light-gray` | `#0c3146` | fondo de las secciones alternas |
| `--background` | `#051118` | fondo general |
| `--panel-color` | `#01090b` | fondo casi negro de las tarjetas (antes `--white`) |

- Reset global con `box-sizing: border-box` para todos los elementos.
- `html { scroll-behavior: smooth }`; se desactiva con `prefers-reduced-motion`.
- `body` usa `overflow-x: hidden` + `overflow-x: clip` como red de seguridad; el layout ya no desborda en 320 px.
- Tipografía: **Italiana** para títulos/logo/botones; **Montserrat** para el cuerpo. Se eliminó Open Sans.
- Header sticky con sombra; hero al 80 vh (mín. 70 vh en móvil) con overlay `rgba(0,0,0,0.3)`.
- `.container`: 80 % de ancho, máx. 1200 px, fondo negro, bordes redondeados; en móvil ocupa el 100 %.
- `.container.section-alt` pinta `--light-gray` en `#sobre-nosotros` y `#sumate`; reemplaza el frágil `section:nth-child(even)`.
- `[id]` tiene `scroll-margin-top` (110 px; 170 px en móvil) para compensar el header sticky.
- Skip link visible al enfocar y outlines `:focus-visible` para enlaces y botones.
- Grilla de integrantes: `repeat(auto-fit, minmax(180px, 1fr))`.
- `.members-group-title`: título de cuerda que ocupa toda la fila (`grid-column: 1 / -1`).
- Carrusel: alto fijo 450 px (300 px en tablet, 220 px en móvil), `object-fit: cover`, transición 0.5 s.
- `.concierto-img`: póster centrado, `max-width: 100%`, alto automático.
- `.programa-detail` oculto por defecto; `.programa-detail.is-open` lo muestra.
- `.obra-titulo`: color de acento para el título de cada obra.
- `.director-info` y `.member-card` usan texto claro `#eaeaea`; los títulos internos del director son blancos. Los enlaces usan `--accent-color` y hover blanco para mejorar el contraste.
- El botón `.btn` usa fondo `--accent-color` con texto `--background`; hover a `--primary-color` con texto blanco.
- Responsive: breakpoints en 768 px y 480 px (nav vertical, hero y títulos más chicos, grilla a 140 px, carrusel 300/220 px, `#conciertos-list` a una columna).
- `@media (prefers-reduced-motion: reduce)` desactiva scroll suave, transiciones y animaciones.
- Se eliminaron selectores muertos (`.profile-pic`, `.profile-pic-small`, `.sumateConvImg`) y la regla `.hero p`.

## 7. Flyers

### 7.1 `flyers/audiciones/` — póster de audiciones

Página independiente con fondo `estrellas.jpg`, tarjeta semitransparente y tipografía Roboto.

- Convoca a audiciones para la **Temporada Artística 2026**: 2 tenores, 3 contraltos, 1 soprano; edades 18–55.
- Fecha: **marzo 2026**.
- Director: Ricardo Portillo. Ensayos: **miércoles 20:30–23:00**.
- Lugar: **Colegio de Abogados de Mendoza, Pedro Molina 447, Ciudad**.
- Inscripción: `https://forms.gle/JcPsyFKEUiJkVZHD8` + QR `QrFormAudiciones.png`.

### 7.2 `flyers/flyers/` — flyers de concierto

Tres variantes de un flyer SVG (viewBox 680×900) para el concierto:

- **Fecha:** 5 de julio de 2026, 20:00 hs en el HTML (el póster `EmocionesCompartidas.jpeg` dice 21:00 hs).
- **Lugar:** Basílica Nuestra Señora de Luján de Cuyo, Santa María de Oro 289, Luján de Cuyo.
- **Entrada libre.**
- **Director:** Ricardo Portillo.
- **Web:** ensamblevocalacrux.netlify.app.
- Estética: fondo azul noche, estrellas, Cruz del Sur, detalles y tipografía dorada (`#C9A84C`), ACRUX en blanco.

Diferencias entre variantes:

| Archivo | Fondo | Cruz del Sur | Glow en ACRUX | Subtítulo | CSS |
|---|---|---|---|---|---|
| `flyer_acrux_2026.html` | Sí | Visible | No | Sí | inline |
| `flyer_acrux_2026 copy.html` | Sí | Visible | Sí (`acruxGlow`) | Sí | inline |
| `index.html` | Comentado (lo aporta el CSS) | Comentada | Sí | Sí | `style.css` (creado en la Fase 1) |

**Fase 1:** se creó `flyers/flyers/style.css` para reparar `index.html` (fondo oscuro, centrado y escalado del SVG). El usuario decidió conservar las tres variantes por ahora.

`estrellas.jpg` en esta carpeta no es usada por ninguna de las tres variantes (los fondos son SVG).

## 8. Problemas conocidos / TODO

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

**Pendientes:**
1. **Concierto:** por decisión del usuario, la sección muestra solo el póster y el programa, sin título/fecha/hora/lugar. Completar cuando se defina el próximo concierto (o cambiar la sección a "Último Concierto" si se quiere mostrar el del 18/10/2026).
2. **Desalineación con flyers:** el flyer del 5/7/2026 (21:00 según el póster, 20:00 según el HTML) no coincide con la imagen activa del 18/10/2026. Revisar contenido y horarios cuando se reutilicen.
3. **Flyers duplicados:** el usuario decidió conservar las tres variantes por ahora. Reevaluar más adelante.
4. **Apellido de Candelaria:** completar en `js/data.js`.
5. **Órdenes duplicados en obras comentadas:** varias usan `orden: "3"` y `"7"` repetidos; si se reactivan, definir un orden único.
6. **Ícono de Instagram:** el enlace sigue comentado y se quitó Font Awesome. Si se reactiva, agregar un SVG inline o volver a cargar el CDN.
7. **Deploy en Netlify:** verificar que el sitio esté conectado a `nllopiz/acrux` y que el push haya redeployado.

## 9. Configuración y remotos

- **Desarrollo local:** Live Server en el puerto **5501** (`.vscode/settings.json`) y launch de Chrome apuntando a `http://localhost:5501` (`.vscode/launch.json`). También se puede abrir `index.html` directamente porque los scripts son clásicos.
- **Remotos Git:**
  - `origin` → `https://github.com/nllopiz/acrux.git` (remoto real).
  - El remoto erróneo `nlllopiz` fue eliminado.
  - `main` trackea `origin/main`; push inicial realizado (`c530653..6a7c4df`).
- **Deploy:** Netlify (URL `ensamblevocalacrux.netlify.app`), sitio estático sin build. Pendiente verificar que esté conectado a `nllopiz/acrux` y que el push haya redeployado.

## 10. Historial reciente

**Fase 1 aplicada el 28/11/2026** — commit `690c97b` ("fase 1: correcciones de datos, formulario y estilos").
**Fase 2 aplicada el 28/11/2026** — commit `9cea569` ("fase 2: separa datos y logica, galeria dinamica y carrusel mejorado").
**Fase 3 aplicada el 28/11/2026** — commit `2cbb0f2` ("fase 3: refactor de css y html, accesibilidad y responsive").
**Fase 4 aplicada el 28/11/2026** — commit `a4ff2b0` ("fase 4: seo y performance basica").
**Fase 5 aplicada el 28/11/2026** — commit `cefc2f2` ("fase 5: mejoras en flyers y documentacion").
**Fase 6 aplicada el 28/11/2026** — commit `ea536f5` ("fase 6: infraestructura y seo tecnico").
**Galería y remotos (28/11/2026):**
- `5a2ca1e` — script `scripts/actualizar-galeria.js`.
- `868717c` — normalización de imágenes (Pillow).
- `467a736` — `GALERIA.md`.
- `feb88d0` — `coro23.jpeg` normalizada y agregada.
- `6a7c4df` — segunda pasada de normalización (máx. 1600×1600).
- Remoto corregido a `nllopiz/acrux` y push de `main` (`c530653..6a7c4df`).

```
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

- **Contenido** (conciertos, programa, integrantes, galería): editar `js/data.js`, no el HTML.
- **Lógica**: editar `js/app.js`. Mantener los scripts clásicos (sin módulos) para conservar la compatibilidad con `file://`.
- No agregar imágenes de galería directamente en `index.html`: copiarlas a `images/galeria/` y ejecutar `node scripts/actualizar-galeria.js` (o editar el array `galeria` de `js/data.js` respetando los marcadores).
- Antes de subir imágenes nuevas, normalizarlas con `python scripts/normalizar-imagenes.py` (máx. 1600 px, JPEG calidad 82).
- Mantener el idioma español (`lang="es"`) y el tono del contenido.
- Respetar las variables de color de `:root`; no introducir colores sueltos salvo en flyers (que usan su propia paleta dorada/azul noche).
- Para alternar el fondo de una sección, usar `.container.section-alt`; no depender de `nth-child`.
- Mantener las mejoras de accesibilidad: textos `alt`, `aria-label`, foco visible, skip link y contraste suficiente.
- Evitar reintroducir Font Awesome u Open Sans si no se usan.
- Los flyers son piezas independientes y no comparten el CSS del sitio principal.
- Probar los cambios con Live Server en el puerto 5501 y en 320, 390, 768 y 1440 px. También se puede validar el render con Chrome headless (`--dump-dom` y `--screenshot`) o con CDP para emular viewports chicos.
- Mientras convivan ambas versiones, replicar los cambios de contenido en `web-acrux-2/js/data.js` (o definir una única fuente de datos).

## 12. Rediseño `web-acrux-2`

- **Objetivo:** nueva versión visual del sitio, autocontenida e independiente del sitio actual.
- **Carpeta:** `web-acrux-2/` (no comparte `js/` ni `images/` con la raíz).
- **Paleta:** azul noche (`#060F1A`, `#0A1928`, `#0F2438`), plata (`#C7CEDA`) y blanco (`#F7F9FC`); acento acero (`#7FA3C8`).
- **Tipografía:** Italiana (títulos) + Inter (texto).
- **Estructura:** `index.html`, `style.css`, `favicon.svg`, `README.md`, `GALERIA.md`, `js/`, `images/` y `scripts/` propios.
- **Funcionalidad:** conserva conciertos, programa con toggle, carrusel, integrantes por cuerda, formulario, contacto y año dinámico. `js/app.js` y `js/data.js` son copias sin cambios.
- **Estado:** prototipo con `noindex, nofollow`; no se publicó ni se enlazó desde el sitio actual.
- **Verificación (29/11/2026):** Chrome/CDP en 320, 390, 768 y 1440 px; sin overflow horizontal, 25 slides, 36 integrantes, 4 cuerdas, toggle del programa, carrusel, autoplay y pausa en hover.
- **Pendientes:** revisar el diseño, definir si reemplaza al sitio actual, agregar `netlify.toml` propio si se publica standalone y actualizar el contenido duplicado en ambas versiones.
