/* ============================================================
   Datos editables del sitio — Ensamble Vocal Acrux
   Este archivo no contiene lógica: solo contenido.
   ============================================================ */

window.ACRUX_DATA = {
    conciertos: [
        {
            id: 1,
            activo: true,
            mostrarDatos: true, // Muestra fecha, hora, lugar, dirección y entrada
            titulo: "Cierre de Temporada 2026",
            descripcion: "",
            img: "images/conciertos/flyerConciertoCierre2026.jpeg",
            fecha: "Viernes 04 de Diciembre 2026",
            hora: "21:00",
            lugar: "Sala Elina Alba",
            direccion: "España y Gutiérrez, Ciudad de Mendoza",
            entrada: "Libre y gratuita",

            programa: [
                // activo: true muestra la obra; activo: false la conserva fuera del programa
                {
                    activo: true,
                    orden: "2",
                    titulo: "SICUT LILIUM INTER SPINAS",
                    compositor: "M. Raczynski",
                    anio: "2006",
                    nota: "Inspirada en un pasaje del Cantar de los Cantares, esta obra evoca la belleza, la ternura y el amor a través de una delicada escritura coral. Su melodía repite con serenidad: \"Como el lirio entre las espinas, así eres tú, amada mía\", convirtiendo un antiguo poema en una experiencia musical íntima."
                },
                {
                    activo: false,
                    orden: "4",
                    titulo: "ALLELUIA",
                    compositor: "Fredrik Sixten",
                    anio: "2014",
                    nota: "Alleluia es una antigua expresión hebrea de alegría y alabanza. En esta obra, una sola palabra se transforma en un recorrido musical que va desde la contemplación hasta la celebración, expresando gratitud, esperanza y entusiasmo a través de una escritura coral luminosa y expansiva."
                },
                {
                    activo: false,
                    orden: "3",
                    titulo: "O NATA LUX",
                    compositor: "Morten Lauridsen",
                    anio: "1997",
                    nota: "Un abrazo de luz en la oscuridad. Una voz que se eleva en una súplica suave y muy sentida \"Luz nacida de la Luz, Jesús, Redentor del mundo, ten piedad de nosotros que te suplicamos\"."
                },
                {
                    activo: true,
                    orden: "11",
                    titulo: "DIES IRAE",
                    compositor: "Michael John Trotta",
                    anio: 2020,
                    texto: "Tradicional",
                    nota: "Inspirada en el célebre himno medieval Dies Irae (\"Día de la ira\"), esta obra recrea la intensidad del antiguo poema que describe el Juicio Final. La música alterna momentos de gran dramatismo con pasajes de recogimiento, reflejando tanto el temor como la esperanza y la búsqueda de misericordia."
                },
                {
                    activo: true,
                    orden: "6",
                    titulo: "EARTH SONG",
                    compositor: "Frank Ticheli",
                    anio: "2006",
                    nota: "\"Canción de la Tierra\" es una reflexión sobre el sufrimiento humano y los desafíos de nuestro tiempo. Frente al dolor y la incertidumbre, la obra propone un mensaje de esperanza, recordándonos que la música y el canto pueden ser un refugio, un consuelo y una fuerza capaz de inspirar un futuro mejor."
                },
                {
                    activo: true,
                    orden: "3",
                    titulo: "THERE WILL BE REST",
                    compositor: "Frank Ticheli",
                    letra: "Sara Teasdale (1884-1933)",
                    anio: "1999",
                    nota: "Sobre un poema de la escritora estadounidense Sara Teasdale, esta obra imagina un paisaje nocturno de silencio, estrellas y serenidad. La música invita a detenerse, respirar y encontrar un espacio de paz interior, donde el descanso y la belleza ofrecen consuelo frente a las inquietudes de la vida."
                },
                {
                    activo: false,
                    orden: "7",
                    titulo: "SIXTEEN TONS",
                    musica_letra: "Merle Travis",
                    arreglo: "Kirby Shaw",
                    anio: "2013",
                    nota: "Dieciséis toneladas. Un retrato crudo y sincero de la vida del trabajador del carbón. Un hombre fuerte, hecho de músculo y sangre, pero con una tragedia: la deuda. \"Cargas dieciséis toneladas, ¿qué obtienes? Otro día más viejo y más endeudado. San Pedro no me lleva porque le debo hasta mi alma a mi patrón\"."
                },
                {
                    activo: true,
                    orden: "9",
                    titulo: "LA MORENA",
                    arreglo: "Julio Morales",
                    anio: "2013",
                    nota: "Con el color y la vitalidad del folclore mexicano, esta canción narra el cortejo de un joven enamorado que promete a \"La Morena\" un viaje extraordinario a bordo de un tren imaginario, construido con durmientes de plata y rieles de marfil. Llena de humor, picardía y ritmo, celebra la alegría de la música popular."
                },
                {
                    activo: true,
                    orden: "8",
                    titulo: "LOS MAREADOS",
                    letra: "Enrique Cadícamo",
                    arreglo: "Liliana Cangiano",
                    anio: "1991",
                    nota: "Uno de los grandes clásicos del tango argentino. En un último encuentro, dos antiguos amantes brindan mientras intentan disimular el dolor de una despedida definitiva. La música combina nostalgia, pasión y elegancia, convirtiendo esta historia de amor perdido en una de las páginas más memorables del repertorio porteño. <br>Solistas: <strong>Ivana Morales y Mariano Arenas</strong>"
                },
                {
                    activo: true,
                    orden: "5",
                    titulo: "GLORIA CUM SANCTO SPIRITU",
                    compositor: "Hyo-Won Woo",
                    anio: "2002",
                    nota: "Basada en el tradicional texto del Gloria, esta obra celebra la alegría, la paz y la alabanza con un lenguaje musical contemporáneo. La compositora combina intensidad rítmica, contrastes expresivos y una escritura coral vibrante para dar nueva vida a uno de los himnos más antiguos de la tradición cristiana."
                },
                {
                    activo: true,
                    orden: "12",
                    titulo: "SWING LOW, SWEET CHARIOT",
                    genero: "Spiritual",
                    arreglo: "David L. Brunner",
                    anio: "1994",
                    nota: "Un emotivo espiritual afroamericano que nos trae una melodía de profunda esperanza. Es un canto de liberación, que utiliza la imagen de una \"dulce carroza\" (sweet chariot) que con su suave balanceo, viene a liberarme de las cadenas de la esclavitud para llevarme a casa."
                },
                {
                    activo: false,
                    orden: "13",
                    titulo: "BALDOSA FLOJA",
                    musica_original: "F. Sassone y J. Bocazzi",
                    letra_original: "Dante Gilardoni",
                    version_coral: "Rolando Budini",
                    genero: "Milonga",
                    anio:"2010",
                    nota: "Una milonga que en su versión coral adquiere una nueva dimensión de expresividad. La \"Baldosa Floja\" con su ritmo característico y su letra nostálgica, evoca la esencia del tango y la danza popular argentina, invitando a la reflexión sobre el destino y la constancia en el amor."
                },
                {
                    activo: false,
                    orden: "14",
                    titulo: "TE QUIERO",
                    letra: "Mario Benedetti",
                    musica: "Alberto Favero",
                    arreglo: "Liliana Cangiano",
                    anio: "1995",
                    nota: "Basado en el célebre poema de Mario Benedetti, este arreglo coral de Liliana Cangiano transforma la emotiva poesía en una experiencia musical conmovedora. La obra es un canto al amor en sus múltiples facetas, celebrando la complicidad, la rebeldía y la conexión profunda."
                },
                {
                    activo: false,
                    orden: "15",
                    titulo: "SAMBA LANDÓ",
                    compositores: "Manns / Salinas / Seves",
                    arreglo: "Joaquín Martínez Dávila",
                    anio: "2024",
                    nota: "Una enérgica samba con ritmos vibrantes y un mensaje de libertad. Este arreglo coral de \"Samba Landó\" invita a dejarse llevar por la percusión vocal y la cadencia de la música afro-latinoamericana, celebrando la libertad y la danza."
                },
                {
                    activo: true,
                    orden: "7",
                    titulo: "PRAYER",
                    compositor: "Henry Newmann",
                    arreglo: "René Clausen",
                    anio: "2009",
                    nota: "La obra toma como base un fragmento de una oración escrita por el cardenal John Henry Newman en el siglo XIX. Difundida posteriormente por la Madre Teresa de Calcuta dentro de la espiritualidad de su congregación, esta oración expresa el deseo de que la propia vida refleje el amor, la bondad y la luz de Dios hacia los demás. La música realza su carácter íntimo y profundamente meditativo."
                },
                {
                    activo: true,
                    orden: "10",
                    titulo: "LIGHT OF A CLEAR BLUE MORNING",
                    compositor: "Dolly Parton",
                    arreglo: "Craig Hella Johnson",
                    anio: "2010",
                    nota: "Escrita originalmente por Dolly Parton en 1977, esta canción nació como una expresión de esperanza después de un momento de cambio en su vida. El arreglo coral de Craig Hella Johnson potencia su fuerza emocional y convierte este clásico de la música popular en un canto a la resiliencia y a la confianza en que, tras los momentos difíciles, siempre puede aparecer una nueva luz."
                },
                {
                    activo: true,
                    orden: "1",
                    titulo: "AVE MARIS STELLA",
                    compositor: "Piotr Janczak",
                    anio: "2011",
                    nota: "Ave Maris Stella (Salve, estrella del mar) es un himno compuesto aproximadamente entre los siglos VIII y IX. Su letra es un canto de alabanza a la Virgen María, pidiendo su protección y guía. La música de Piotr Janczak combina solemnidad y lirismo, creando una experiencia espiritual y contemplativa. "
                },
                {
                    activo: true,
                    orden: "4",
                    titulo: "A LITTLE WHILE",
                    compositor: "Ily Mathew Maniano",
                    anio: "2020",
                    nota: "La traducción del texto dice: \"Por un breve tiempo, cuando yo me haya ido, mi vida vivirá en la música después de mí, como espuma hilada que se eleva y se arrastra tras la ola perdida en el mar embravecido. Por un breve tiempo, estas noches y días arderán en canciones con la brillante fragilidad de la espuma, viviendo en la luz antes de volver a la nada que es su hogar.\"\nLa música es un puente entre lo efímero y lo eterno, un recordatorio de que incluso en la ausencia, la belleza persiste y nos conecta con lo que somos y lo que dejamos atrás."
                }
            ]
        }
    ],

    integrantes: [
        { nombre: "Ángela Cano", cuerda: "Soprano" },
        { nombre: "Candelaria Vargas", cuerda: "Soprano" },
        { nombre: "Gianna Hoheb", cuerda: "Soprano" },
        { nombre: "Marcia Sanchez", cuerda: "Soprano" },
        { nombre: "Maria Ines Cabrera", cuerda: "Soprano" },
        { nombre: "Marina Faggian", cuerda: "Soprano" },
        { nombre: "Mercedes Bosch", cuerda: "Soprano" },
        { nombre: "Rocío Pascual", cuerda: "Soprano" },
        { nombre: "Romina Lombardo", cuerda: "Soprano" },
        { nombre: "Valeria Valdivieso", cuerda: "Soprano" },
        //        
        { nombre: "Claudia Corvalán", cuerda: "Contralto" },
        { nombre: "Florencia Adam", cuerda: "Contralto" },
        { nombre: "Jesuana Guerra", cuerda: "Contralto" },
        { nombre: "Jimena Moyano", cuerda: "Contralto" },
        { nombre: "Lourdes Céspedes", cuerda: "Contralto" },
        { nombre: "María Fernanda Lavenia", cuerda: "Contralto" },
        { nombre: "Marianela Severino", cuerda: "Contralto" },
        { nombre: "Valeria Echenique", cuerda: "Contralto" },
        { nombre: "Victoria Peinetti", cuerda: "Contralto" },
        //
        { nombre: "Bruno Bitar", cuerda: "Tenor" },
        { nombre: "Cristian Zúñiga", cuerda: "Tenor" },
        { nombre: "Emanuel Tuzzi", cuerda: "Tenor" },
        { nombre: "Javier Torres", cuerda: "Tenor" },
        { nombre: "Lucas Martinez", cuerda: "Tenor" },
        { nombre: "Lucio Marinsalda", cuerda: "Tenor" },
        { nombre: "Marcelo Ayos", cuerda: "Tenor" },
        { nombre: "Mariano Arenas", cuerda: "Tenor" },
        { nombre: "Denis Ozan", cuerda: "Tenor" },
        //
        { nombre: "Agustín Blanc", cuerda: "Bajo" },
        { nombre: "Bruno Schafer", cuerda: "Bajo" },
        { nombre: "Facundo Paez", cuerda: "Bajo" },
        { nombre: "Gustavo Longo", cuerda: "Bajo" },
        { nombre: "Kevin Caillet Bois", cuerda: "Bajo" },
        { nombre: "Matías Corvalán", cuerda: "Bajo" },
        { nombre: "Norberto Llopiz", cuerda: "Bajo" },
        { nombre: "Pablo Vergara", cuerda: "Bajo" }
    ],

    galeria: [
        // No editar a mano: usar `node scripts/actualizar-galeria.js`
        // GALERIA_INICIO
        "images/galeria/coro3.jpeg",
        "images/galeria/coro0.jpg",
        "images/galeria/coro1.jpeg",
        "images/galeria/coro2a.jpg",
        "images/galeria/coro2b.jpg",
        "images/galeria/coro4.jpeg",
        "images/galeria/coro5.jpeg",
        "images/galeria/coro6.jpeg",
        "images/galeria/coro7.jpeg",
        "images/galeria/coro8.jpeg",
        "images/galeria/coro9.jpeg",
        "images/galeria/coro10.jpeg",
        "images/galeria/coro11.jpeg",
        "images/galeria/coro12.jpeg",
        "images/galeria/coro13.jpg",
        "images/galeria/coro14.jpg",
        "images/galeria/coro15.jpg",
        "images/galeria/coro16.jpg",
        "images/galeria/coro17.jpg",
        "images/galeria/coro18.jpeg",
        "images/galeria/coro19.jpeg",
        "images/galeria/coro20.jpeg",
        "images/galeria/coro21.jpeg",
        "images/galeria/coro22.jpeg",
        "images/galeria/coro23.jpeg",
        "images/galeria/coro23.1.jpeg",
        // GALERIA_FIN
    ]
};
