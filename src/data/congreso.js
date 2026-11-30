// CONGRESO DE LA PALABRA
// ----------------------------------------------------------------------------
// Todo lo que muestra la página /congreso sale de este archivo.
// Mientras "fechas", "predicadores" o "programa" estén vacíos, la página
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

    // Fechas. Ej: { texto: '21 al 24 de enero, 2027', dias: ['Jueves 21', 'Viernes 22', 'Sábado 23', 'Domingo 24'] }
    // Déjalo en null mientras no estén confirmadas.
    fechas: null,

    // Flyer oficial (opcional). Ej: '/images/congreso_2027.jpg'
    flyer: '',

    // Predicadores. Ej: { titulo: 'Apóstol', nombre: 'Raúl Martínez', foto: '/images/raul.jpg' }
    predicadores: [],

    // Programa por día. Ej:
    // { dia: 'Jueves 21', actividades: [{ hora: '7:00 PM', titulo: 'Servicio de apertura' }] }
    programa: [],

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
