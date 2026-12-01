# Galería de imágenes — Ensamble Vocal Acrux (versión anterior)

> **Esta carpeta es la versión anterior archivada del sitio.** Los comandos de esta guía se ejecutan **desde `web-acrux-0/`**, no desde la raíz del repositorio. El sitio actual vive en la raíz y tiene su propio `GALERIA.md`.

Instrucciones para agregar, normalizar y sincronizar las imágenes de la galería de esta versión archivada.

## Dónde van las imágenes

Copiá las fotos nuevas en:

```
images/galeria/
```

Formatos aceptados: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.avif`.

## 1. Normalizar (recomendado antes de subir)

Redimensiona y comprime las imágenes para que el sitio cargue rápido y de forma consistente:

```bash
python scripts/normalizar-imagenes.py
```

Qué hace:
- Redimensiona a un máximo de 1600 px en cada lado (sin agrandar las pequeñas).
- Recomprime como JPEG progresivo, calidad 82.
- Mantiene el nombre de archivo, así que las referencias no se rompen.
- Procesa `images/galeria/` e `images/conciertos/` por defecto. Para otra carpeta: `python scripts/normalizar-imagenes.py ruta/carpeta`.

Requiere Python 3 con Pillow instalado.

## 2. Sincronizar el sitio

El navegador no puede leer el contenido de una carpeta, así que el sitio usa un array en `js/data.js`. Para regenerarlo automáticamente a partir de la carpeta:

```bash
node scripts/actualizar-galeria.js
```

Qué hace:
- Lee `images/galeria/`.
- Conserva el orden existente y agrega al final las imágenes nuevas.
- Elimina las entradas cuyos archivos ya no existen.
- Actualiza el array `galeria` entre los marcadores `// GALERIA_INICIO` y `// GALERIA_FIN`.

## 3. Verificar

1. Abrí `index.html` con Live Server (puerto 5501) o directamente en el navegador.
2. Revisá que las nuevas fotos aparecen en el carrusel y que el orden es el esperado.
3. Si el orden no te gusta, editá a mano el array `galeria` en `js/data.js` (respetando los marcadores).

## Flujo completo (resumen)

```bash
# 1. Copiar fotos nuevas a images/galeria/
# 2. Normalizar
python scripts/normalizar-imagenes.py
# 3. Sincronizar
node scripts/actualizar-galeria.js
# 4. Probar y commitear
```

## Notas

- No agregues imágenes directamente en `index.html`: el carrusel se genera desde `js/data.js`.
- Los flyers (`flyers/`) son piezas independientes y no comparten este flujo.
- Para más contexto del proyecto actual, ver `../MEMORY.md`.
