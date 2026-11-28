#!/usr/bin/env python3
"""Normaliza las imágenes de una carpeta: redimensiona si superan un ancho máximo
y recomprime como JPEG progresivo. Pensado para la galería y los pósters."""

import os
import sys
from pathlib import Path
from PIL import Image

MAX_ANCHO = 1600
CALIDAD = 82
EXTENSIONES = {'.jpg', '.jpeg', '.png', '.webp'}

carpetas = sys.argv[1:] or ['images/galeria', 'images/conciertos']

total_antes = 0
total_despues = 0
procesadas = 0

for carpeta in carpetas:
    ruta_carpeta = Path(carpeta)
    if not ruta_carpeta.is_dir():
        print(f'Omitida (no existe): {carpeta}')
        continue

    for archivo in sorted(ruta_carpeta.iterdir()):
        if not archivo.is_file() or archivo.suffix.lower() not in EXTENSIONES:
            continue

        antes = archivo.stat().st_size
        total_antes += antes

        with Image.open(archivo) as im:
            im = im.convert('RGB')
            if im.width > MAX_ANCHO or im.height > MAX_ANCHO:
                im.thumbnail((MAX_ANCHO, MAX_ANCHO), Image.LANCZOS)

            sufijo = archivo.suffix.lower()
            if sufijo in ('.jpg', '.jpeg', '.webp'):
                im.save(archivo, format='JPEG', quality=CALIDAD, optimize=True, progressive=True)
            else:
                im.save(archivo, format='PNG', optimize=True)

        despues = archivo.stat().st_size
        total_despues += despues
        procesadas += 1
        print(f'{archivo.name}: {im.size[0]}x{im.size[1]}  {antes//1024}KB -> {despues//1024}KB')

print(f'\nProcesadas: {procesadas}')
print(f'Tamaño total: {total_antes//1024}KB -> {total_despues//1024}KB '
      f'({100*(1-total_despues/total_antes):.1f}% menos)')
