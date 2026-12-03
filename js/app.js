/* ============================================================
   Lógica del sitio — Ensamble Vocal Acrux
   Los datos editables viven en js/data.js
   ============================================================ */

(() => {
    'use strict';

    const datos = window.ACRUX_DATA;

    if (!datos || !datos.conciertos || !datos.integrantes || !datos.galeria) {
        console.error('No se encontraron los datos de ACRUX_DATA. Revisá js/data.js.');
        return;
    }

    const { conciertos, integrantes, galeria } = datos;

    const ORDEN_CUERDAS = ['Soprano', 'Contralto', 'Tenor', 'Bajo'];
    const NOMBRES_CUERDAS = {
        Soprano: 'Sopranos',
        Contralto: 'Contraltos',
        Tenor: 'Tenores',
        Bajo: 'Bajos'
    };

    // --- Conciertos -------------------------------------------------

    function renderDatosConcierto(concierto) {
        if (!concierto.mostrarDatos) return '';

        const datosConcierto = [
            ['Fecha', concierto.fecha],
            ['Hora', concierto.hora],
            ['Lugar', concierto.lugar],
            ['Dirección', concierto.direccion],
            ['Entrada', concierto.entrada]
        ].filter(([, valor]) => valor);

        return datosConcierto
            .map(([etiqueta, valor]) => `<p><strong>${etiqueta}:</strong> ${valor}</p>`)
            .join('');
    }

    function renderObra(obra) {
        const campos = [
            ['Compositor', obra.compositor],
            ['Letra', obra.letra],
            ['Música y Letra', obra.musica_letra],
            ['Música Original', obra.musica_original],
            ['Letra Original', obra.letra_original],
            ['Versión Coral', obra.version_coral],
            ['Arreglo Coral', obra.arreglo],
            ['Género', obra.genero],
            ['Texto', obra.texto],
            ['Año', obra.anio]
        ].filter(([, valor]) => valor);

        return `
            <li>
                <strong><i class="obra-titulo">${obra.titulo}</i></strong>
                ${campos.map(([etiqueta, valor]) => `<br>${etiqueta}: ${valor}`).join('')}
                ${obra.nota ? `<p class="nota">${obra.nota}</p>` : ''}
            </li>
        `;
    }

    function renderConciertos() {
        const contenedor = document.getElementById('conciertos-list');
        if (!contenedor) return;

        const activos = conciertos.filter(concierto => concierto.activo);
        const lista = activos.length ? activos : conciertos;

        contenedor.innerHTML = '';

        if (!lista.length) {
            contenedor.innerHTML = '<p>Próximamente anunciaremos nuevos conciertos.</p>';
            return;
        }

        lista.forEach(concierto => {
            // Solo se muestran las obras activas; si falta el campo, se considera activa.
            const programa = [...(concierto.programa || [])]
                .filter(obra => obra.activo !== false)
                .sort((a, b) => Number(a.orden) - Number(b.orden));

            const programaHtml = programa.length
                ? programa.map(renderObra).join('')
                : '<li>Programa a confirmar.</li>';

            const item = document.createElement('div');
            item.classList.add('concierto-item');
            item.innerHTML = `
                ${concierto.titulo ? `<h3>${concierto.titulo}</h3>` : ''}
                ${concierto.descripcion ? `<h4>${concierto.descripcion}</h4>` : ''}
                <p><img class="concierto-img" width="260" height="462" loading="lazy" decoding="async" src="${concierto.img}" alt="Póster del concierto"></p>
                ${renderDatosConcierto(concierto)}
                <button class="btn btn-programa" type="button" aria-expanded="false" aria-controls="programa-${concierto.id}">Ver Programa</button>
                <div class="programa-detail" id="programa-${concierto.id}">
                    <h4>Programa</h4>
                    <ul>${programaHtml}</ul>
                </div>
            `;

            contenedor.appendChild(item);

            const boton = item.querySelector('.btn-programa');
            const detalle = item.querySelector('.programa-detail');

            boton.addEventListener('click', () => {
                const abierto = detalle.classList.toggle('is-open');
                boton.setAttribute('aria-expanded', String(abierto));
                boton.textContent = abierto ? 'Ocultar Programa' : 'Ver Programa';
            });
        });
    }

    // --- Galería ----------------------------------------------------

    function renderGaleria() {
        const slide = document.querySelector('.carousel-slide');
        if (!slide) return;

        slide.innerHTML = galeria.map((src, indice) => `
            <img src="${src}" alt="Foto ${indice + 1} del Ensamble Vocal Acrux"
                ${indice === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
        `).join('');
    }

    function initCarrusel() {
        const contenedor = document.querySelector('.carousel-container');
        const slide = document.querySelector('.carousel-slide');
        if (!contenedor || !slide) return;

        const imagenes = [...slide.querySelectorAll('img')];
        if (!imagenes.length) return;

        const prevBtn = contenedor.querySelector('.carousel-btn.prev');
        const nextBtn = contenedor.querySelector('.carousel-btn.next');
        const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let indice = 0;
        let ancho = 0;
        let intervalo = null;
        let hover = false;
        let foco = false;

        const medir = () => imagenes[0].clientWidth;
        const mover = () => {
            slide.style.transform = `translateX(${-ancho * indice}px)`;
        };

        const irA = (nuevoIndice) => {
            indice = (nuevoIndice + imagenes.length) % imagenes.length;
            mover();
        };

        const siguiente = () => irA(indice + 1);
        const anterior = () => irA(indice - 1);

        const puedeReproducir = () => !movimientoReducido && !hover && !foco && !document.hidden;

        const detener = () => {
            if (intervalo) {
                clearInterval(intervalo);
                intervalo = null;
            }
        };

        const iniciar = () => {
            detener();
            if (puedeReproducir()) {
                intervalo = setInterval(siguiente, 5000);
            }
        };

        const reiniciar = () => {
            detener();
            iniciar();
        };

        nextBtn?.addEventListener('click', () => {
            siguiente();
            reiniciar();
        });

        prevBtn?.addEventListener('click', () => {
            anterior();
            reiniciar();
        });

        contenedor.addEventListener('mouseenter', () => {
            hover = true;
            detener();
        });

        contenedor.addEventListener('mouseleave', () => {
            hover = false;
            iniciar();
        });

        contenedor.addEventListener('focusin', () => {
            foco = true;
            detener();
        });

        contenedor.addEventListener('focusout', (evento) => {
            if (!contenedor.contains(evento.relatedTarget)) {
                foco = false;
                iniciar();
            }
        });

        document.addEventListener('visibilitychange', iniciar);

        let toqueInicial = null;
        contenedor.addEventListener('touchstart', (evento) => {
            toqueInicial = evento.changedTouches[0].clientX;
        }, { passive: true });

        contenedor.addEventListener('touchend', (evento) => {
            if (toqueInicial === null) return;
            const desplazamiento = evento.changedTouches[0].clientX - toqueInicial;
            toqueInicial = null;

            if (Math.abs(desplazamiento) < 50) return;
            if (desplazamiento < 0) {
                siguiente();
            } else {
                anterior();
            }
            reiniciar();
        }, { passive: true });

        const actualizarMedidas = () => {
            ancho = medir();
            mover();
        };

        window.addEventListener('resize', actualizarMedidas);
        window.addEventListener('load', actualizarMedidas);

        actualizarMedidas();
        iniciar();
    }

    // --- Integrantes ------------------------------------------------

    function renderIntegrantes() {
        const grid = document.querySelector('.members-grid');
        if (!grid) return;

        grid.innerHTML = '';

        const grupos = integrantes.reduce((acumulador, persona) => {
            const cuerda = persona.cuerda || 'Sin cuerda';
            if (!acumulador[cuerda]) acumulador[cuerda] = [];
            acumulador[cuerda].push(persona);
            return acumulador;
        }, {});

        const cuerdas = [
            ...ORDEN_CUERDAS.filter(cuerda => grupos[cuerda]),
            ...Object.keys(grupos).filter(cuerda => !ORDEN_CUERDAS.includes(cuerda))
        ];

        cuerdas.forEach(cuerda => {
            const titulo = document.createElement('h3');
            titulo.className = 'members-group-title';
            titulo.textContent = NOMBRES_CUERDAS[cuerda] || cuerda;
            grid.appendChild(titulo);

            grupos[cuerda]
                .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' }))
                .forEach(persona => {
                    const tarjeta = document.createElement('div');
                    tarjeta.className = 'member-card';
                    tarjeta.innerHTML = `
                        <p class="member-name">${persona.nombre}</p>
                        <p>${persona.cuerda}</p>
                    `;
                    grid.appendChild(tarjeta);
                });
        });
    }

    // --- Inicio -----------------------------------------------------

    document.addEventListener('DOMContentLoaded', () => {
        renderConciertos();
        renderGaleria();
        initCarrusel();
        renderIntegrantes();

        const yearSpan = document.getElementById('year');
        if (yearSpan) {
            yearSpan.textContent = new Date().getFullYear();
        }
    });
})();
