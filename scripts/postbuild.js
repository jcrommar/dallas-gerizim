// Runs after `npm run build`.
// 1. 404.html: lets GitHub Pages open any other app route (e.g. a shared deep link).
// 2. A real page file for routes people share on social media, so they load with
//    status 200 and show their own link preview (title, description, image).
const fs = require('fs');
const path = require('path');

const BUILD = path.join(__dirname, '..', 'build');
const SITE = 'https://ebenezerdallasgerizim.com';
const html = fs.readFileSync(path.join(BUILD, 'index.html'), 'utf8');

fs.writeFileSync(path.join(BUILD, '404.html'), html);

const pages = [
    {
        route: 'congreso',
        title: 'Congreso de la Palabra 2027 | Ebenezer Dallas Gerizim',
        ogTitle: 'Congreso de la Palabra 2027 · 21 al 24 de enero',
        description: 'Ebenezer Dallas Gerizim, Richardson, TX. Horarios, predicadores, hoteles, restaurantes y cómo llegar.',
        image: '/images/og-congreso-2027.jpg',
    },
    {
        route: 'youtube',
        title: 'Ver en vivo | Ebenezer Dallas Gerizim',
        ogTitle: 'Servicio en vivo · Ebenezer Dallas Gerizim',
        description: 'Mira nuestros servicios en vivo. Domingo 9:30 AM, martes y viernes 7:30 PM.',
        image: '/images/og-share.jpg',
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
    fs.mkdirSync(path.join(BUILD, p.route), { recursive: true });
    fs.writeFileSync(path.join(BUILD, p.route, 'index.html'), doc);
    console.log(`postbuild: wrote ${p.route}/index.html`);
});
