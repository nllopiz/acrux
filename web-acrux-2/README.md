# Ensamble Vocal Acrux — rediseño

Versión nueva del sitio del Ensamble Vocal Acrux, desarrollada en paralelo al sitio actual. Es un sitio **autocontenido**: tiene sus propios datos, lógica, imágenes y scripts.

> **Estado:** prototipo. La página incluye `noindex, nofollow` para no competir con el sitio publicado.

## Dirección visual

- **Paleta:** azul noche (`#060F1A`, `#0A1928`, `#0F2438`), plata (`#C7CEDA`) y blanco (`#F7F9FC`).
- **Acento:** azul acero (`#7FA3C8`).
- **Tipografía:** Italiana para títulos y logo; Inter para texto y etiquetas.
- **Estilo:** sobrio, editorial, con mucho aire, bordes finos y esquinas casi rectas.

Los tokens están definidos al inicio de `style.css` dentro de `:root`.

## Estructura

```
web-acrux-2/
├── index.html              # Estructura y contenido
├── style.css               # Sistema visual completo
├── favicon.svg             # Ícono en azul noche y plata
├── README.md               # Este archivo
├── GALERIA.md              # Instrucciones de la galería
├── js/
│   ├── data.js             # Datos editables (conciertos, integrantes, galería)
│   └── app.js              # Lógica de render, carrusel y toggle
├── images/
│   ├── Estrella1.jpg       # Fondo del hero
│   ├── galeria/            # 25 fotos del carrusel
│   └── conciertos/         # 6 pósters
└── scripts/
    ├── actualizar-galeria.js
    └── normalizar-imagenes.py
```

## Cómo abrir el sitio

No hay build ni dependencias. Se puede abrir directamente:

1. Abrir `index.html` en el navegador, o
2. Usar Live Server desde esta carpeta.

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

- **`conciertos`**: póster, título, descripción, fecha, hora, lugar, dirección, entrada y programa. El campo `activo` decide qué conciertos se muestran; `mostrarDatos` controla si se muestran los datos del evento.
- **`integrantes`**: nombre y cuerda (`Soprano`, `Contralto`, `Tenor`, `Bajo`).
- **`galeria`**: rutas de las imágenes. No se edita a mano: se sincroniza con `scripts/actualizar-galeria.js`.

`js/app.js` no necesita cambios para editar contenido.

## Galería

El flujo completo está en `GALERIA.md`. Resumen:

```bash
# Desde web-acrux-2/
python scripts/normalizar-imagenes.py
node scripts/actualizar-galeria.js
```

## Verificación

La versión se verificó con Chrome headless en 320, 390, 768 y 1440 px:

- 25 imágenes en el carrusel.
- 36 integrantes en 4 cuerdas.
- Toggle del programa funcionando.
- Navegación y flechas del carrusel operativas.
- Sin overflow horizontal.

## Relación con el sitio actual

Este sitio no comparte archivos con la versión publicada. Si se actualiza el contenido en un sitio, hay que replicarlo en el otro hasta que se decida cuál queda como oficial.

## Pendientes

- Verificar el deploy en Netlify (postergado).
- Definir el próximo concierto y completar sus datos.
- Completar el apellido de Candelaria en `js/data.js`.
- Decidir si se agrega un lightbox a la galería.
- Evaluar WebP/AVIF y `srcset` para reducir el peso de las imágenes.
