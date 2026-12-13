// CONGRESO DE LA PALABRA
// ----------------------------------------------------------------------------
// Todo lo que muestra la página /congreso sale de este archivo.
//
// CUÁNDO SE MUESTRA: la página y el enlace "Congreso" del menú solo aparecen
// entre las fechas de "mostrar" (hora de Dallas). Fuera de esas fechas la
// página se oculta sola y /congreso lleva al inicio.
// Para el próximo año: cambia "anio", "mostrar", "fechas" y "horarios".
// Mientras "fechas", "predicadores" u "horarios" estén vacíos, la página
// muestra "Por anunciar". Cuando tengas los datos, llénalos y vuelve a publicar.
//
// Fotos de predicadores y flyer: ponlas en public/images y escribe
// '/images/nombre.jpg'.
// ----------------------------------------------------------------------------

export const congreso = {
    nombre: 'Congreso de la Palabra',
    anio: 2027,
    sigla: 'CDLP 2027',

    // Lema o tema del congreso (opcional). Ej: 'El Deleite'
    lema: '',

    // Desde y hasta cuándo se muestra la página (AAAA-MM-DD, ambos días incluidos)
    mostrar: { desde: '2026-11-30', hasta: '2027-01-24' },

    // Fechas del congreso (déjalo en null si aún no están confirmadas)
    fechas: { texto: '21 al 24 de enero, 2027' },

    // Horarios por día
    horarios: [
        { dia: 'Jueves', fecha: '21 de enero', sesiones: [
            { nombre: 'Noche', hora: '5:00 PM – 9:00 PM' },
        ] },
        { dia: 'Viernes', fecha: '22 de enero', sesiones: [
            { nombre: 'Mañana', hora: '8:00 AM – 1:00 PM' },
            { nombre: 'Noche', hora: '5:00 PM – 9:00 PM' },
        ] },
        { dia: 'Sábado', fecha: '23 de enero', sesiones: [
            { nombre: 'Mañana', hora: '8:00 AM – 1:00 PM' },
            { nombre: 'Noche', hora: '5:00 PM – 9:00 PM' },
        ] },
        { dia: 'Domingo', fecha: '24 de enero', sesiones: [
            { nombre: 'Mañana', hora: '9:00 AM – 1:00 PM' },
        ] },
    ],

    // Flyer oficial (opcional). Ej: '/images/congreso_2027.jpg'
    flyer: '',

    // Predicadores. Ej: { titulo: 'Apóstol', nombre: 'Raúl Martínez', foto: '/images/raul.jpg' }
    predicadores: [
        { titulo: 'Apóstol', nombre: 'Sergio Enríquez', foto: '/images/predicadores/sergio.jpg' },
        { titulo: 'Apóstol', nombre: 'Raúl Martínez', foto: '/images/predicadores/raul.jpg' },
        { titulo: 'Pastor', nombre: 'Estuardo Bran', foto: '/images/predicadores/estuardo.jpg' },
        { titulo: 'Profeta', nombre: 'Alex Burgos', foto: '/images/predicadores/alex.jpg' },
        { titulo: 'Pastor', nombre: 'Ramiro Monterroso', foto: '/images/predicadores/ramiro.jpg' },
    ],

    // true = muestra "Más predicadores por anunciar" debajo de la lista
    masPorAnunciar: false,

    // Registro o inscripción (opcional). Ej: { texto: 'Regístrate', enlace: 'https://...' }
    registro: null,

    sede: {
        nombre: 'Ebenezer Dallas Gerizim',
        direccion: '1200 West Shore Dr',
        ciudad: 'Richardson, TX 75080',
    },
};

// HOSPEDAJE — hoteles cerca de la iglesia, en Richardson.
// Si consiguen tarifa de grupo, escribe el código en "codigo".
export const hoteles = [
    { nombre: 'DoubleTree by Hilton Dallas - Richardson', direccion: '1981 N Central Expy, Richardson, TX 75080', nota: 'Estacionamiento gratis · piscina', codigo: '' },
    { nombre: 'Hilton Richardson Dallas', direccion: '701 E Campbell Rd, Richardson, TX 75081', nota: '', codigo: '' },
    { nombre: 'Hilton Garden Inn Dallas/Richardson', direccion: '1001 W President George Bush Tpke, Richardson, TX 75080', nota: '', codigo: '' },
    { nombre: 'Holiday Inn Dallas-Richardson', direccion: '1655 N Central Expy, Richardson, TX 75080', nota: '', codigo: '' },
    { nombre: 'Drury Plaza Hotel Dallas Richardson', direccion: '165 W CityLine Dr, Richardson, TX 75082', nota: 'En CityLine, cerca de la estación CityLine/Bush de DART', codigo: '' },
    { nombre: 'Renaissance Dallas Richardson Hotel', direccion: '900 E Lookout Dr, Richardson, TX 75082', nota: '', codigo: '' },
];

// CASAS Y APARTAMENTOS — búsquedas en Richardson con las fechas del congreso.
// Para el próximo año, cambia las fechas en los enlaces (llegada y salida).
export const casas = [
    {
        nombre: 'Airbnb',
        enlace: 'https://www.airbnb.com/s/Richardson--TX--United-States/homes?checkin=2027-01-21&checkout=2027-01-24',
    },
    {
        nombre: 'Vrbo',
        enlace: 'https://www.vrbo.com/search?destination=Richardson%2C%20Texas%2C%20United%20States%20of%20America&startDate=2027-01-21&endDate=2027-01-24',
    },
];

// RESTAURANTES
export const restaurantes = [
    {
        categoria: 'Mexicano y latino',
        lugares: [
            { nombre: "Frankie's Mexican Cuisine", zona: 'Richardson' },
            { nombre: 'Pappasito\'s Cantina', zona: 'Richardson' },
            { nombre: 'Salvadorian Cuisine', zona: 'Richardson' },
        ],
    },
    {
        categoria: 'Barbacoa texana y carnes',
        lugares: [
            { nombre: 'Pecan Lodge', zona: 'Deep Ellum, Dallas' },
            { nombre: 'Lockhart Smokehouse', zona: 'Plano' },
            { nombre: 'Fogo de Chão', zona: 'Addison' },
            { nombre: 'Texas Roadhouse', zona: 'Garland' },
        ],
    },
    {
        categoria: 'Rápido y económico',
        lugares: [
            { nombre: 'Whataburger', zona: 'Varias ubicaciones (clásico de Texas)' },
            { nombre: 'Chick-fil-A', zona: 'Campbell Rd, Richardson' },
            { nombre: 'In-N-Out Burger', zona: 'LBJ Fwy, Dallas' },
        ],
    },
];

// QUÉ VISITAR — tiempos aproximados en auto desde la iglesia, sin tráfico.
export const atracciones = [
    { nombre: 'The Sixth Floor Museum at Dealey Plaza', zona: 'Centro de Dallas · ~25 min', texto: 'El museo sobre la vida y el asesinato del presidente John F. Kennedy, en el lugar donde ocurrió.' },
    { nombre: 'Reunion Tower', zona: 'Centro de Dallas · ~25 min', texto: 'La famosa esfera de Dallas, con mirador y vista de 360° de la ciudad.' },
    { nombre: 'Klyde Warren Park', zona: 'Centro de Dallas · ~20 min', texto: 'Parque construido sobre una autopista, con food trucks y actividades. Ideal para caminar.' },
    { nombre: 'Dallas Arboretum and Botanical Garden', zona: 'White Rock Lake · ~20 min', texto: 'Jardines botánicos a la orilla del lago White Rock.' },
    { nombre: 'Perot Museum of Nature and Science', zona: 'Centro de Dallas · ~25 min', texto: 'Museo de ciencias muy interactivo. Excelente para ir con niños.' },
    { nombre: 'Fort Worth Stockyards', zona: 'Fort Worth · ~50 min', texto: 'El Texas vaquero: rodeos, tiendas western y el arreo de ganado longhorn por la calle.' },
    { nombre: 'AT&T Stadium', zona: 'Arlington · ~40 min', texto: 'El estadio de los Dallas Cowboys. Ofrecen recorridos guiados.' },
    { nombre: 'NorthPark Center', zona: 'North Dallas · ~15 min', texto: 'Uno de los centros comerciales más conocidos de Dallas.' },
];

// ¿Se debe mostrar la página hoy? (según la hora de Dallas)
export const congresoVisible = (ahora = new Date()) => {
    const hoy = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit',
    }).format(ahora); // AAAA-MM-DD
    const { desde, hasta } = congreso.mostrar || {};
    return Boolean(desde && hasta && hoy >= desde && hoy <= hasta);
};
