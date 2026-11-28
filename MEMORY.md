# MEMORY.md — Ensamble Vocal Acrux

> Documentación de contexto del proyecto. Última revisión: **28/11/2026**.

## 1. Resumen

Sitio web estático (HTML + CSS + JavaScript vanilla, sin build) del **Ensamble Vocal Acrux**, coro fundado en 2023 en Mendoza, Argentina. Difunde conciertos, programa, integrantes, galería y vías de contacto/audición.

- **Director:** Ricardo Portillo
- **Asistente de Dirección:** Marina Faggian (Lic. en Dirección Coral)
- **Contacto:** ensamblevocalacrux@gmail.com
- **Sitio publicado:** https://ensamblevocalacrux.netlify.app (mencionado en los flyers)
- **Repositorio:** GitHub (ver remotos en §9)

## 2. Estado actual del repositorio

- Rama activa: `main`
- Último commit antes de la Fase 1: `c530653` — "correccion ruta imagen"
- **Fase 1 aplicada (28/11/2026):** tipografía corregida, footer con año dinámico, imágenes vacías eliminadas, formulario unificado, datos de integrantes corregidos y `flyers/flyers/index.html` reparado con su `style.css`. Los cambios se commitearon en `690c97b` (ver §10).
- `MEMORY.md` se mantiene como documentación viva del proyecto.
- No hay `.gitignore` en el proyecto.
- No hay `netlify.toml` ni scripts de build: el deploy es estático.

## 3. Estructura de archivos

```
Web Acrux/
├── index.html                  # Página principal
├── style.css                   # Estilos del sitio principal
├── script.js                   # Datos y lógica (concierto, carrusel, integrantes)
├── MEMORY.md                   # Este documento
├── .vscode/
│   ├── settings.json           # Live Server en puerto 5501
│   └── launch.json             # Launch de Chrome en http://localhost:5501
├── images/
│   ├── Estrella1.png           # Fondo del hero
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

Secciones dentro de `<main>`:

1. **Header sticky** con logo "ACRUX" y navegación: Inicio, Conciertos, Nosotros, Galería, Sumate, Contacto. Los enlaces usan anclas internas.
2. **Hero** (`#inicio`): fondo `images/Estrella1.png` con overlay oscuro; título "ACRUX / ENSAMBLE VOCAL" y botón "Próximos Conciertos".
3. **Próximos Conciertos**: ancla vacía `<a id="proxConciertos">` y contenedor `#conciertos-list` que se llena desde `script.js`.
4. **Sobre Nosotros** (`#sobre-nosotros`): historia del coro (nombre inspirado en Alpha Crucis), director y asistente, y grilla `.members-grid` generada por JS.
5. **Galería** (`#galeria`): carrusel con 24 imágenes de `images/galeria/` (coro0–coro22, incluyendo coro2a y coro2b). Botones anterior/siguiente.
6. **Sumate** (`#sumate`): invitación a audiciones con enlace corto al Formulario de Google: `https://forms.gle/JcPsyFKEUiJkVZHD8` (verificado: "Formulario de audición para aspirantes 2026").
7. **Contacto** (`#contacto`): email de contacto. El enlace de Instagram está comentado.
8. **Footer**: "© 2026 Ensamble Vocal Acrux"; el año se actualiza dinámicamente con JS (`#year`).

Dependencias externas: Google Fonts (**Italiana**, **Montserrat**, **Open Sans**) y Font Awesome 7.0.0 (cargado pero actualmente sin uso, porque el link de Instagram está comentado).

Los placeholders `<img src="">` del `<nav>` y de Sumate fueron eliminados en la Fase 1.

## 5. Lógica (`script.js`)

Todo corre dentro de `DOMContentLoaded`.

### 5.1 `proximoConcierto`

```js
{
  titulo: "",          // VACÍO actualmente
  descripcion: "",     // VACÍO actualmente
  img: "images/conciertos/EmocionesCompartidas-2026-10-19.jpeg",
  programa: [ ... ]    // 10 obras activas; 8 comentadas
}
```

- `fecha`, `hora` y `lugar` están **comentados** en el objeto y en el template, por lo que no se muestran. **Decisión del usuario (28/11/2026):** la sección muestra solo el póster y el programa, sin datos de fecha/hora/lugar hasta que se defina el próximo concierto.
- El render omite `<h3>`/`<h4>` cuando `titulo`/`descripcion` están vacíos.
- La imagen del póster usa la clase `.concierto-img` (CSS) en lugar de estilos inline.
- El programa se ordena con `.sort((a, b) => a.orden - b.orden)` (coerción string→number).

**Obras activas (10), en el orden en que se muestran:**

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

### 5.2 Integrantes (`integrantesCoro`)

36 personas en total:

- **Sopranos (9):** Ángela Cano, Gianna Hoheb, Marcia Sanchez, Maria Ines Cabrera, Marina Faggian, Mercedes Bosch, Rocío Pascual, Romina Lombardo, Valeria Valdivieso.
- **Contraltos (10):** Candelaria, Claudia Corvalán, Florencia Adam, Jesuana Guerra, Jimena Moyano, Lourdes Céspedes, María Fernanda Lavenia, Marianela Severino, Valeria Echenique, Victoria Peinetti.
- **Tenores (9):** Bruno Bitar, Cristian Zúñiga, Emanuel Tuzzi, Javier Torres, Lucas Martinez, Lucio Marinsalda, Marcelo Ayos, Mariano Arenas, Denis Ozan.
- **Bajos (8):** Agustín Blanc, Bruno Schafer, Facundo Paez, Gustavo Longo, Kevin Caillet Bois, Matías Corvalán, Norberto Llopiz, Pablo Vergara.

Datos corregidos en la Fase 1: "Critian" → "Cristian" y Denis Ozan se movió al bloque de tenores (su cuerda declarada). Queda pendiente el apellido de "Candelaria".

### 5.3 Funcionalidades

1. **Render del concierto**: póster (260 px, centrado), botón "Ver Programa" y listado de obras con compositor/letra/arreglo/género/año/nota.
2. **Toggle del programa**: muestra/oculta `.programa-detail` y cambia el texto del botón a "Ocultar Programa".
3. **Carrusel**: navegación manual (prev/next) + rotación automática cada 5 s; recalcula el ancho en `resize`; vuelve al inicio/final al pasar el límite.
4. **Grilla de integrantes**: genera una `.member-card` por persona con nombre y cuerda.
5. **Año dinámico del footer**: toma el año actual con `new Date().getFullYear()`.

## 6. Estilos (`style.css`)

Variables en `:root`:

| Variable | Valor | Uso |
|---|---|---|
| `--primary-color` | `#0d6372` | azul oscuro |
| `--secondary-color` | `#16A2BA` | azul medio |
| `--accent-color` | `#20d6f6` | celeste de acentos |
| `--text-color` | `rgb(203, 203, 203)` | texto claro |
| `--light-gray` | `#0c3146` | fondo de secciones pares |
| `--background` | `#051118` | fondo general |
| `--white` | `#01090b` | "blanco" oscuro para tarjetas |

- Tipografía: **Italiana** para títulos/logo/botones; **Montserrat** para el cuerpo (typo corregido en Fase 1); Open Sans declarada pero poco usada.
- Header sticky con sombra; hero al 80 vh con overlay `rgba(0,0,0,0.3)`.
- `.container`: 80 % de ancho, máx. 1200 px, fondo negro, bordes redondeados.
- `section:nth-child(even)` pinta `--light-gray`; por el ancla intermedia `<a id="proxConciertos">`, los hijos pares reales son `#sobre-nosotros` y `#sumate` (el resto queda negro por `.container`).
- Grilla de integrantes: `repeat(auto-fit, minmax(180px, 1fr))`.
- Carrusel: alto fijo 450 px (300 px en móvil), `object-fit: cover`, transición 0.5 s.
- `.concierto-img`: póster centrado, `max-width: 100%`, alto automático.
- Responsive: único breakpoint en `max-width: 768px` (nav vertical, hero y títulos más chicos, grilla a 140 px mínimos).
- El botón `.btn` usa fondo `--accent-color` y hover a `--white` (queda casi negro).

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
- **Lugar:** Basílica Nuestra Señora de Luján de Cuyo, Santa María de Oro 289, Luján de Cuyo
- **Entrada libre**
- **Director:** Ricardo Portillo
- **Web:** ensamblevocalacrux.netlify.app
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

**Resueltos en la Fase 1 (28/11/2026):**
- Tipografía `Montserral` → `Montserrat`.
- Imágenes vacías del nav y de Sumate eliminadas.
- Formulario de audiciones unificado al enlace corto `forms.gle/JcPsyFKEUiJkVZHD8`.
- Nota de "AVE MARIS STELLA" sin Markdown literal (ahora usa `<strong>`).
- Footer con año dinámico.
- "Critian" → "Cristian" y Denis Ozan movido al bloque de tenores.
- `flyers/flyers/index.html` reparado con `flyers/flyers/style.css`.

**Pendientes:**
1. **Concierto:** por decisión del usuario, la sección muestra solo el póster y el programa, sin título/fecha/hora/lugar. Completar cuando se defina el próximo concierto (o cambiar la sección a "Último Concierto" si se quiere mostrar el del 18/10/2026).
2. **Desalineación con flyers:** el flyer del 5/7/2026 (21:00 según el póster, 20:00 según el HTML) no coincide con la imagen activa del 18/10/2026. Revisar contenido y horarios cuando se reutilicen.
3. **Flyers duplicados:** el usuario decidió conservar las tres variantes por ahora. Reevaluar más adelante.
4. **Apellido de Candelaria:** completar en `integrantesCoro`.
5. **Font Awesome sin uso:** se carga el CDN pero no hay íconos activos (Instagram está comentado).
6. **Órdenes duplicados en obras comentadas:** varias usan `orden: "3"` y `"7"` repetidos; si se reactivan, definir un orden único.
7. **Remotos Git inconsistentes:** ver §9.
8. **Sin `.gitignore`:** evaluar agregarlo (por ejemplo, para `.vscode/` si no se quiere versionar).

## 9. Configuración y remotos

- **Desarrollo local:** Live Server en el puerto **5501** (`.vscode/settings.json`) y launch de Chrome apuntando a `http://localhost:5501` (`.vscode/launch.json`). También se puede abrir `index.html` directamente.
- **Remotos Git:**
  - `acrux` → `https://github.com/nllopiz/acrux.git`
  - `origin` → `https://github.com/nlllopiz/acrux.git`
  - ⚠️ Los nombres de usuario difieren (`nllopiz` vs `nlllopiz`). Verificar cuál es el repositorio correcto y eliminar/renombrar el remoto erróneo antes de hacer `push`.
- **Deploy:** Netlify (URL `ensamblevocalacrux.netlify.app`), sitio estático sin build.

## 10. Historial reciente

**Fase 1 aplicada el 28/11/2026** — commit `690c97b` ("fase 1: correcciones de datos, formulario y estilos").

```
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

- El contenido editable (concierto, programa, integrantes) vive en `script.js`, no en el HTML.
- Mantener el idioma español (`lang="es"`) y el tono del contenido.
- Respetar las variables de color de `:root`; no introducir colores sueltos salvo en flyers (que usan su propia paleta dorada/azul noche).
- Las fotos de galería van en `images/galeria/` y se agregan también como `<img>` en `index.html` (el carrusel no se autogenera).
- Los flyers son piezas independientes y no comparten el CSS del sitio principal.
- Probar los cambios con Live Server en el puerto 5501 y en vista móvil (≤768 px).
