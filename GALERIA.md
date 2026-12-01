# Galería de imágenes — Ensamble Vocal Acrux

Instrucciones para agregar, normalizar y sincronizar las imágenes de la galería del sitio actual, que vive en la raíz del repositorio.

Todos los comandos se ejecutan **desde la raíz del repositorio**.

## Dónde van las imágenes

Copiá las fotos nuevas en:

```
images/galeria/
```

Formatos aceptados: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.avif`.

## 1. Normalizar

```bash
python scripts/normalizar-imagenes.py
```

Qué hace:

- Redimensiona a un máximo de 1600 × 1600 px (sin agrandar las pequeñas).
- Recomprime como JPEG progresivo, calidad 82.
- Mantiene el nombre de archivo, así que las referencias no se rompen.
- Procesa `images/galeria/` e `images/conciertos/` por defecto. Para otra carpeta: `python scripts/normalizar-imagenes.py ruta/carpeta`.

Requiere Python 3 con Pillow instalado.

## 2. Sincronizar el sitio

```bash
node scripts/actualizar-galeria.js
```

Qué hace:

- Lee `images/galeria/` de la raíz.
- Conserva el orden existente y agrega al final las imágenes nuevas.
- Elimina las entradas cuyos archivos ya no existen.
- Actualiza el array `galeria` entre los marcadores `// GALERIA_INICIO` y `// GALERIA_FIN` de `js/data.js`.

## 3. Verificar

1. Abrí `index.html` con Live Server o directamente en el navegador.
2. Revisá que las nuevas fotos aparezcan en el carrusel y que el orden sea el esperado.
3. Si el orden no te gusta, editá a mano el array `galeria` en `js/data.js` respetando los marcadores.

## Flujo completo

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
- Las imágenes de los conciertos van en `images/conciertos/` y se referencian desde el array `conciertos` de `js/data.js`.
- La versión anterior archivada tiene su propio flujo en `web-acrux-0/GALERIA.md`; no se mezcla con la galería actual.
- Para más contexto del proyecto, ver `README.md` y `MEMORY.md`.
