# Flyers del Ensamble Vocal Acrux

## `flyers/audiciones/`
Póster de audiciones para la Temporada Artística 2026. Independiente, con su propio CSS y fondo `estrellas.jpg`.

## `flyers/flyers/`
Tres variantes de un flyer SVG (viewBox 680×900) para un concierto:

- `flyer_acrux_2026.html` — variante con fondo y Cruz del Sur visibles, sin glow en ACRUX.
- `flyer_acrux_2026 copy.html` — variante con fondo, Cruz del Sur y glow (`acruxGlow`).
- `index.html` — variante que toma el fondo del CSS (`style.css`) y mantiene el glow. Es la que se repara en la Fase 1.

Las tres se conservan por decisión del usuario. Antes de imprimir o reutilizar, verificar el horario del concierto (el HTML dice 20:00; el póster impreso dice 21:00 según la documentación).

## Edición
- Los flyers son piezas independientes y no comparten el CSS del sitio principal.
- Para generar una imagen/PDF, abrir el HTML en el navegador e imprimir (Ctrl+P) o capturar con herramientas externas.
- Si se cambia el concierto o la fecha, actualizar las tres variantes para mantenerlas sincronizadas.
