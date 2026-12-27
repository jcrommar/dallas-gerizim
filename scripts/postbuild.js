// Runs after `npm run build`.
// 1. 404.html: lets GitHub Pages open any other app route (e.g. a shared deep link).
// 2. A real page file for routes people share on social media, so they load with
//    status 200 and show their own link preview (title, description, image).
// 3. Event info for Google (from src/data/events.js and src/data/congreso.js).
// 4. sitemap.xml for Google Search Console and Bing Webmaster Tools.
// The data files use `export`, so this needs Node 22 or newer (not Node 16).
const fs = require('fs');
const path = require('path');
const { eventos } = require('../src/data/events.js');
const { congreso } = require('../src/data/congreso.js');

const BUILD = path.join(__dirname, '..', 'build');
const SITE = 'https://ebenezerdallasgerizim.com';
let html = fs.readFileSync(path.join(BUILD, 'index.html'), 'utf8');

// Today in Dallas, as AAAA-MM-DD
const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date());
const congresoVisible = hoy >= congreso.mostrar.desde && hoy <= congreso.mostrar.hasta;

const lugar = {
    '@type': 'Place',
    name: 'Ebenezer Dallas Gerizim',
    address: {
        '@type': 'PostalAddress',
        streetAddress: '1200 West Shore Dr',
        addressLocality: 'Richardson',
        addressRegion: 'TX',
        postalCode: '75080',
        addressCountry: 'US',
    },
};
const organizador = { '@type': 'Organization', name: 'Ebenezer Dallas Gerizim', url: `${SITE}/` };

const eventoLD = (ev) => {
    const url = ev.enlace && ev.enlace.startsWith('/') ? `${SITE}${ev.enlace}/` : `${SITE}/#discover`;
    const ld = {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: ev.titulo,
        startDate: ev.fecha,
        endDate: ev.fechaFin || ev.fecha,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: lugar,
        organizer: organizador,
        url,
        inLanguage: 'es',
    };
    if (ev.detalle) ld.description = ev.detalle;
    if (ev.imagen) ld.image = [`${SITE}${ev.imagen}`];
    return ld;
};

const ldScript = (data) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`;

// Upcoming events (last day not over yet)
const proximos = eventos.filter((ev) => (ev.fechaFin || ev.fecha) >= hoy);
if (proximos.length) {
    html = html.replace('</head>', `${ldScript(proximos.map(eventoLD))}</head>`);
}
fs.writeFileSync(path.join(BUILD, 'index.html'), html);

// 404 page: same app, but tell search engines not to index it
fs.writeFileSync(path.join(BUILD, '404.html'),
    html.replace('content="index, follow, max-image-preview:large"', 'content="noindex"'));

const pages = [
    {
        route: 'congreso',
        title: 'Congreso de la Palabra 2027 | Ebenezer Dallas Gerizim',
        ogTitle: 'Congreso de la Palabra 2027 · 21 al 24 de enero',
        description: 'Ebenezer Dallas Gerizim, Richardson, TX. Horarios, predicadores, hoteles, restaurantes y cómo llegar.',
        image: '/images/og-congreso-2027.jpg',
        visible: congresoVisible,
        extraHead: (() => {
            const ev = eventos.find((e) => e.enlace === '/congreso');
            if (!ev) return '';
            const ld = eventoLD(ev);
            ld.description = `${congreso.nombre} ${congreso.anio} en Ebenezer Dallas Gerizim, Richardson, TX.`;
            ld.performer = congreso.predicadores.map((p) => ({ '@type': 'Person', name: `${p.titulo} ${p.nombre}` }));
            return ldScript(ld);
        })(),
    },
    {
        route: 'youtube',
        title: 'Ver en vivo | Ebenezer Dallas Gerizim',
        ogTitle: 'Servicio en vivo · Ebenezer Dallas Gerizim',
        description: 'Mira nuestros servicios en vivo. Domingo 9:30 AM, martes y viernes 7:30 PM.',
        image: '/images/og-share.jpg',
        visible: true,
    },
];

const setMeta = (doc, attr, key, value) => {
    const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`);
    if (!re.test(doc)) throw new Error(`postbuild: meta ${key} not found in index.html`);
    return doc.replace(re, `$1${value}$2`);
};

pages.forEach((p) => {
    const url = `${SITE}/${p.route}/`;
    let doc = html.replace(/<title>[^<]*<\/title>/, `<title>${p.title}</title>`);
    doc = setMeta(doc, 'name', 'description', p.description);
    doc = setMeta(doc, 'property', 'og:title', p.ogTitle);
    doc = setMeta(doc, 'property', 'og:description', p.description);
    doc = setMeta(doc, 'property', 'og:url', url);
    doc = setMeta(doc, 'property', 'og:image', `${SITE}${p.image}`);
    doc = doc.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
    // Only the congreso page lists the congreso event; the live page lists none
    doc = doc.replace(/<script type="application\/ld\+json">\[[^<]*<\/script>/, '');
    if (p.extraHead) doc = doc.replace('</head>', `${p.extraHead}</head>`);
    if (!p.visible) doc = doc.replace('content="index, follow, max-image-preview:large"', 'content="noindex"');
    fs.mkdirSync(path.join(BUILD, p.route), { recursive: true });
    fs.writeFileSync(path.join(BUILD, p.route, 'index.html'), doc);
    console.log(`postbuild: wrote ${p.route}/index.html`);
});

// sitemap.xml — the congreso page is listed only while it is shown on the site
const urls = [
    { loc: `${SITE}/`, freq: 'weekly', pri: '1.0' },
    { loc: `${SITE}/youtube/`, freq: 'weekly', pri: '0.7' },
    ...(congresoVisible ? [{ loc: `${SITE}/congreso/`, freq: 'weekly', pri: '0.9' }] : []),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${hoy}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.pri}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(BUILD, 'sitemap.xml'), sitemap);
console.log(`postbuild: wrote sitemap.xml (${urls.length} pages)`);
