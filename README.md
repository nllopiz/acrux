# Ensamble Vocal Acrux

Sitio web estático del Ensamble Vocal Acrux, coro de Mendoza fundado en 2023. La versión actual vive en la **raíz del repositorio** y es un sitio autocontenido: tiene sus propios datos, lógica, imágenes y scripts.

La versión anterior se conserva completa en [`web-acrux-0/`](web-acrux-0/), como archivo. No hay enlaces de comparación entre ambas.

> **Estado:** sitio actual en la raíz, indexable. La versión anterior está archivada, marcada `noindex` y no se enlaza desde la raíz.

El sitio incluye canonical, Open Graph, Twitter Card y JSON-LD (`MusicGroup`) apuntando a `https://ensamblevocalacrux.netlify.app/`.

## Dirección visual

- **Paleta:** azul noche (`#060F1A`, `#0A1928`, `#0F2438`), plata (`#C7CEDA`) y blanco (`#F7F9FC`).
- **Acento:** azul acero (`#7FA3C8`).
- **Tipografía:** Italiana para títulos y logo; Inter para texto y etiquetas.
- **Estilo:** sobrio, editorial, con mucho aire, bordes finos y esquinas casi rectas.

Los tokens están definidos al inicio de `style.css` dentro de `:root`.

## Estructura

```
Web Acrux/
├── index.html              # Estructura y contenido del sitio actual
├── style.css               # Sistema visual completo
├── favicon.svg             # Ícono en azul noche y plata
├── README.md               # Este archivo
├── GALERIA.md              # Instrucciones de la galería
├── MEMORY.md               # Contexto y estado del proyecto
├── netlify.toml            # Configuración de deploy y headers
├── robots.txt              # Reglas para crawlers
├── sitemap.xml             # Mapa del sitio
├── .gitignore              # Archivos ignorados por Git
├── .vscode/                # Live Server en el puerto 5501
├── js/
│   ├── data.js             # Datos editables (conciertos, integrantes, galería)
│   └── app.js              # Lógica de render, carrusel y toggle
├── images/
│   ├── Estrella1.jpg       # Fondo del hero
│   ├── galeria/            # 25 fotos del carrusel
│   └── conciertos/         # 7 pósters
├── scripts/
│   ├── actualizar-galeria.js
│   └── normalizar-imagenes.py
└── web-acrux-0/            # Versión anterior completa y archivada
```

`web-acrux-0/` tiene sus propios `index.html`, `style.css`, `js/`, `images/`, `scripts/` y `flyers/`. No comparte archivos con la raíz.

## Cómo abrir el sitio

No hay build ni dependencias. Se puede abrir directamente:

1. Abrir `index.html` en el navegador, o
2. Usar Live Server desde la raíz del proyecto.

Los scripts son clásicos (`<script src="...">`), así que también funcionan con `file://`.

## Funcionalidad

- Conciertos generados desde `js/data.js`, con botón “Ver Programa” / “Ocultar Programa”.
- Galería dinámica con autoplay, pausa en hover y foco, swipe táctil y respeto por `prefers-reduced-motion`.
- Integrantes agrupados por cuerda y ordenados alfabéticamente.
- Enlace al formulario de audiciones.
- Correo de contacto.
- Año del footer dinámico.
- Navegación sticky, skip link, foco visible y aviso `noscript`.

## Editar contenido

Todo el contenido editable vive en `js/data.js`:

- **`conciertos`**: póster, título, descripción, fecha, hora, lugar, dirección, entrada y programa. El campo `activo` decide qué conciertos se muestran; `mostrarDatos` controla si se muestran los datos del evento. El concierto activo es "Cierre de Temporada 2026" (4/12, 21:00, Sala Elina Alba) y usa `images/conciertos/flyerConciertoCierre2026.jpeg`.
- **`programa`**: cada obra tiene `activo: true` o `false`. Las obras con `activo: false` quedan guardadas en `data.js` pero no se muestran; no hace falta comentarlas ni borrarlas. Al activar una obra sin `orden`, asignarle uno.
- **`integrantes`**: nombre y cuerda (`Soprano`, `Contralto`, `Tenor`, `Bajo`).
- **`galeria`**: rutas de las imágenes. No se edita a mano: se sincroniza con `scripts/actualizar-galeria.js`.

`js/app.js` no necesita cambios para editar contenido.

## Galería

El flujo completo está en `GALERIA.md`. Resumen:

```bash
# Desde la raíz del repositorio
python scripts/normalizar-imagenes.py
node scripts/actualizar-galeria.js
```

## Verificación

La versión actual y la archivada se verificaron con Chrome/CDP en 320, 390, 768 y 1440 px:

- 25 imágenes en el carrusel.
- 36 integrantes en 4 cuerdas.
- Toggle del programa con 10 obras activas (18 en datos, 8 con `activo: false`).
- Navegación, flechas del carrusel y autoplay operativos.
- Sin overflow horizontal.
- Sin imágenes rotas; el póster nuevo carga correctamente.
- Subtítulo del hero: 2 líneas a 320 px y 1 línea desde 390 px, sin overflow.
- Producción (Netlify): subtítulo, datos del concierto y póster verificados el 02/12/2026.

## Versión anterior

`web-acrux-0/` es la versión previa del sitio: usa Montserrat + Italiana, conserva sus 25 fotos de galería, 6 pósters, las 3 imágenes de convocatorias y los flyers. Es un archivo autocontenido y no se enlaza desde la raíz. Está marcado con `noindex, nofollow` (meta y header `X-Robots-Tag`) para que no compita con el sitio actual.

Si se actualiza contenido en el sitio actual, no se replica automáticamente en la versión archivada. Solo hay que mantenerla si se decide conservarla como referencia navegable.

## Pendientes

- Evaluar si conviene excluir `web-acrux-0/` de la publicación de Netlify (hoy queda no indexado por header).
- Decidir si se agrega un lightbox a la galería.
- Evaluar WebP/AVIF y `srcset` para reducir el peso de las imágenes.
