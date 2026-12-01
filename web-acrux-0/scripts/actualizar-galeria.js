const fs = require('node:fs');
const path = require('node:path');

const raiz = path.resolve(__dirname, '..');
const carpetaGaleria = path.join(raiz, 'images', 'galeria');
const archivoDatos = path.join(raiz, 'js', 'data.js');
const extensiones = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);

if (!fs.existsSync(carpetaGaleria)) {
    console.error(`No existe la carpeta: ${carpetaGaleria}`);
    process.exit(1);
}

const archivos = fs.readdirSync(carpetaGaleria)
    .filter((nombre) => extensiones.has(path.extname(nombre).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, 'es', { numeric: true, sensitivity: 'base' }));

if (archivos.length === 0) {
    console.error('No se encontraron imágenes en images/galeria.');
    process.exit(1);
}

const rutasDisponibles = new Set(archivos.map((nombre) => `images/galeria/${nombre}`));

const contenido = fs.readFileSync(archivoDatos, 'utf8');
const inicio = contenido.indexOf('// GALERIA_INICIO');
const fin = contenido.indexOf('// GALERIA_FIN');

if (inicio === -1 || fin === -1 || fin < inicio) {
    console.error('No se encontraron los marcadores GALERIA_INICIO / GALERIA_FIN en js/data.js.');
    process.exit(1);
}

const inicioLineEnd = contenido.indexOf('\n', inicio);
const antes = contenido.slice(0, inicioLineEnd + 1);
const segmento = contenido.slice(inicioLineEnd + 1, fin);
const despues = contenido.slice(fin);

const existentes = [...segmento.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const conservadas = existentes.filter((ruta) => rutasDisponibles.has(ruta));
const nuevas = [...rutasDisponibles].filter((ruta) => !existentes.includes(ruta));
const ordenadas = [...conservadas, ...nuevas];

const entradas = ordenadas.map((ruta) => `        "${ruta}",`).join('\n');
const nuevo = `${antes}${entradas}\n        ${despues}`;

fs.writeFileSync(archivoDatos, nuevo, 'utf8');

console.log(`Galería actualizada: ${archivos.length} imágenes.`);
archivos.forEach((nombre) => console.log(`  - ${nombre}`));
