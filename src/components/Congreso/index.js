import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FaArrowLeft, FaMapMarkerAlt, FaHotel, FaUtensils, FaCamera, FaPlane,
    FaTrain, FaCar, FaInfoCircle, FaThermometerHalf,
    FaRegCommentDots, FaRegCalendarAlt, FaExternalLinkAlt, FaRegClock,
} from 'react-icons/fa';
import { congreso, hoteles, casas, restaurantes, atracciones } from '../../data/congreso';
import {
    Page, TopBar, Logo, BackLink, Hero, HeroInner, Eyebrow, HeroTitle, HeroLema, HeroMeta,
    HeroActions, BtnPrimary, BtnGhost, SubNav, SubNavInner, SubNavLink, Section, Inner,
    SectionHead, Kicker, H2, Lead, Grid, Card, CardTitle, CardText, CardMeta, CardLinks,
    TextLink, Soon, Speakers, Speaker, SpeakerPhoto, SpeakerInitials, SpeakerRole, SpeakerName, DayCols,
    Day, DayName, DayDate, Session, FlyerImg, DetailsRow, Category, CategoryTitle, Pill, IconBadge,
    TipGrid, Tip, Callout, ContactBand, AltStay, AltStayLinks,
} from './CongresoElements';

const IGLESIA = `${congreso.sede.direccion}, ${congreso.sede.ciudad}`;
const mapa = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const ruta = (desde) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(desde)}&destination=${encodeURIComponent(IGLESIA)}`;
const ext = { target: '_blank', rel: 'noopener noreferrer' };

const secciones = [
    ['detalles', 'Detalles'],
    ['horarios', 'Horarios'],
    ['llegar', 'Cómo llegar'],
    ['hospedaje', 'Hospedaje'],
    ['comida', 'Dónde comer'],
    ['visitar', 'Qué visitar'],
    ['consejos', 'Consejos'],
];

const Congreso = () => {
    const titulo = `${congreso.nombre} ${congreso.anio}`;

    useEffect(() => {
        const anterior = document.title;
        document.title = `${titulo} | Ebenezer Dallas Gerizim`;
        if (!window.location.hash) window.scrollTo(0, 0);
        return () => { document.title = anterior; };
    }, [titulo]);

    const [activa, setActiva] = useState('');
    const pageRef = useRef(null);
    const navRef = useRef(null);

    // Smooth scroll for in-page links (#hospedaje, etc.), landing just under the sticky menu
    useEffect(() => {
        const root = pageRef.current;
        if (!root) return undefined;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const irA = (id, suave = true) => {
            const el = document.getElementById(id);
            if (!el) return;
            const navH = navRef.current ? navRef.current.offsetHeight : 0;
            const top = el.getBoundingClientRect().top + window.pageYOffset - navH + 1;
            window.scrollTo({ top, behavior: suave && !reduce ? 'smooth' : 'auto' });
        };
        const onClick = (e) => {
            const a = e.target.closest('a[href^="#"]');
            if (!a || !root.contains(a)) return;
            const id = a.getAttribute('href').slice(1);
            if (!document.getElementById(id)) return;
            e.preventDefault();
            irA(id);
            window.history.replaceState(null, '', `#${id}`);
        };
        root.addEventListener('click', onClick);
        // Arriving with a link like /congreso#hospedaje: go there once the page has drawn
        if (window.location.hash) {
            const id = window.location.hash.slice(1);
            requestAnimationFrame(() => irA(id, false));
        }
        return () => root.removeEventListener('click', onClick);
    }, []);

    // Highlight the section you're reading in the sticky menu
    useEffect(() => {
        const ids = secciones.map(([id]) => id);
        let frame = 0;
        const medir = () => {
            frame = 0;
            const navH = navRef.current ? navRef.current.offsetHeight : 0;
            let actual = '';
            ids.forEach((id) => {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top - navH <= window.innerHeight * 0.3) actual = id;
            });
            if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) {
                actual = ids[ids.length - 1];
            }
            setActiva(actual);
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(medir); };
        medir();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    // On phones the menu scrolls sideways: keep the current section's link in view
    useEffect(() => {
        const nav = navRef.current;
        if (!nav || !activa) return;
        const link = nav.querySelector(`a[href="#${activa}"]`);
        const fila = link && link.parentElement;
        if (!fila || fila.scrollWidth <= fila.clientWidth) return;
        const left = link.offsetLeft - fila.offsetLeft - (fila.clientWidth - link.offsetWidth) / 2;
        fila.scrollTo({ left, behavior: 'smooth' });
    }, [activa]);

    // Ease cards in as they scroll into view
    useEffect(() => {
        const root = pageRef.current;
        if (!root) return undefined;
        const els = Array.from(root.querySelectorAll('[data-reveal]'));
        const mostrar = (el) => el.setAttribute('data-shown', '');
        if (!('IntersectionObserver' in window)) { els.forEach(mostrar); return undefined; }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) { mostrar(en.target); io.unobserve(en.target); }
            });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    const { fechas, predicadores, horarios, registro, flyer } = congreso;

    return (
        <Page ref={pageRef}>
            <TopBar>
                <Link to="/" aria-label="Ir al inicio">
                    <Logo src="/images/Gerizim2021LOGO_AllWHITE.png" alt="Ebenezer Dallas Gerizim" />
                </Link>
                <BackLink to="/"><FaArrowLeft aria-hidden="true" /> Inicio</BackLink>
            </TopBar>

            <Hero>
                <HeroInner>
                    <Eyebrow>{congreso.sigla}</Eyebrow>
                    <HeroTitle>{titulo}</HeroTitle>
                    {congreso.lema && <HeroLema>{congreso.lema}</HeroLema>}
                    <HeroMeta>
                        <span><FaRegCalendarAlt aria-hidden="true" /> {fechas ? fechas.texto : 'Fechas por anunciar'}</span>
                        <span><FaMapMarkerAlt aria-hidden="true" /> {congreso.sede.nombre} · {congreso.sede.ciudad}</span>
                    </HeroMeta>
                    <HeroActions>
                        {registro
                            ? <BtnPrimary href={registro.enlace} {...ext}>{registro.texto}</BtnPrimary>
                            : <BtnPrimary href="#hospedaje">Planea tu viaje</BtnPrimary>}
                        <BtnGhost href={mapa(IGLESIA)} {...ext}><FaMapMarkerAlt aria-hidden="true" /> Ver la sede en el mapa</BtnGhost>
                    </HeroActions>
                </HeroInner>
            </Hero>

            <SubNav ref={navRef} aria-label="Secciones de la página">
                <SubNavInner>
                    {secciones.map(([id, label]) => (
                        <SubNavLink key={id} href={`#${id}`} aria-current={activa === id ? 'true' : undefined}>{label}</SubNavLink>
                    ))}
                </SubNavInner>
            </SubNav>

            {/* DETALLES */}
            <Section id="detalles">
                <Inner>
                    <SectionHead data-reveal>
                        <Kicker>El congreso</Kicker>
                        <H2>Detalles</H2>
                        <Lead>
                            Días de Palabra, adoración y comunión en Dallas. Aquí encontrarás
                            todo lo que necesitas para planear tu viaje.
                        </Lead>
                    </SectionHead>

                    <DetailsRow hasFlyer={!!flyer}>
                        <div>
                            <CategoryTitle>Predicadores</CategoryTitle>
                            {predicadores.length ? (
                                <Speakers>
                                    {predicadores.map((p, i) => (
                                        <Speaker key={p.nombre} data-reveal style={{ '--d': `${i * 70}ms` }}>
                                            {p.foto
                                                ? <SpeakerPhoto src={p.foto} alt={`${p.titulo} ${p.nombre}`} />
                                                : <SpeakerInitials aria-hidden="true">{p.nombre.split(' ').map((w) => w[0]).slice(0, 2).join('')}</SpeakerInitials>}
                                            <SpeakerRole>{p.titulo}</SpeakerRole>
                                            <SpeakerName>{p.nombre}</SpeakerName>
                                        </Speaker>
                                    ))}
                                </Speakers>
                            ) : null}
                            {predicadores.length && congreso.masPorAnunciar ? (
                                <Soon>Más predicadores por anunciar.</Soon>
                            ) : null}
                            {!predicadores.length ? (
                                <Soon>Muy pronto anunciaremos a los predicadores invitados.</Soon>
                            ) : null}
                        </div>
                        {flyer && <FlyerImg src={flyer} alt={`Flyer del ${titulo}`} />}
                    </DetailsRow>
                </Inner>
            </Section>

            {/* HORARIOS */}
            <Section id="horarios" alt>
                <Inner>
                    <SectionHead data-reveal>
                        <Kicker><FaRegClock aria-hidden="true" /> Horarios</Kicker>
                        <H2>Horarios del congreso</H2>
                        {fechas && <Lead>{fechas.texto} · Hora del centro (Dallas)</Lead>}
                    </SectionHead>
                    {horarios && horarios.length ? (
                        <DayCols>
                            {horarios.map((d, i) => (
                                <Day key={d.dia + d.fecha} data-reveal style={{ '--d': `${i * 70}ms` }}>
                                    <DayName>{d.dia}</DayName>
                                    <DayDate>{d.fecha}</DayDate>
                                    {d.sesiones.map((x) => (
                                        <Session key={x.nombre + x.hora}>
                                            <span>{x.nombre}</span>
                                            <strong>{x.hora}</strong>
                                        </Session>
                                    ))}
                                </Day>
                            ))}
                        </DayCols>
                    ) : (
                        <Soon>Los horarios se publicarán aquí muy pronto.</Soon>
                    )}
                </Inner>
            </Section>

            {/* CÓMO LLEGAR */}
            <Section id="llegar">
                <Inner>
                    <SectionHead data-reveal>
                        <Kicker><FaPlane aria-hidden="true" /> Cómo llegar</Kicker>
                        <H2>Aeropuertos y transporte</H2>
                    </SectionHead>
                    <Grid cols={3}>
                        <Card data-reveal style={{ '--d': '0ms' }}>
                            <IconBadge><FaPlane aria-hidden="true" /></IconBadge>
                            <CardTitle>Aeropuerto DFW</CardTitle>
                            <CardMeta>Dallas/Fort Worth International · ~30 min en auto</CardMeta>
                            <CardText>El aeropuerto internacional principal, con vuelos directos desde muchas ciudades de América Latina.</CardText>
                            <CardLinks>
                                <TextLink href="https://www.dfwairport.com/" {...ext}>dfwairport.com</TextLink>
                                <TextLink href={ruta('DFW International Airport')} {...ext}>Ruta a la iglesia</TextLink>
                            </CardLinks>
                        </Card>
                        <Card data-reveal style={{ '--d': '70ms' }}>
                            <IconBadge><FaPlane aria-hidden="true" /></IconBadge>
                            <CardTitle>Dallas Love Field</CardTitle>
                            <CardMeta>Aeropuerto doméstico · ~25 min en auto</CardMeta>
                            <CardText>Más cerca de la iglesia. Ideal si vuelas desde otra ciudad de Estados Unidos.</CardText>
                            <CardLinks>
                                <TextLink href="https://www.dallas-lovefield.com/" {...ext}>dallas-lovefield.com</TextLink>
                                <TextLink href={ruta('Dallas Love Field Airport')} {...ext}>Ruta a la iglesia</TextLink>
                            </CardLinks>
                        </Card>
                        <Card data-reveal style={{ '--d': '140ms' }}>
                            <IconBadge><FaTrain aria-hidden="true" /></IconBadge>
                            <CardTitle>Tren DART desde DFW</CardTitle>
                            <CardMeta>Línea Silver · ~48 min</CardMeta>
                            <CardText>
                                Desde la Terminal B de DFW, la Línea Silver llega a la estación CityLine/Bush en
                                Richardson. De ahí, toma un Uber o Lyft corto a la iglesia.
                            </CardText>
                            <CardLinks>
                                <TextLink href="https://www.dart.org/" {...ext}>dart.org</TextLink>
                            </CardLinks>
                        </Card>
                    </Grid>
                    <Callout data-reveal>
                        <FaCar aria-hidden="true" />
                        <div>
                            <strong>La sede:</strong> {congreso.sede.nombre}, {IGLESIA}.{' '}
                            Uber y Lyft funcionan en toda el área. Si rentas auto, las autopistas principales
                            cerca de la iglesia son la US-75 (Central Expressway) y la President George Bush Turnpike.{' '}
                            <TextLink href={mapa(IGLESIA)} {...ext}>Abrir en Google Maps</TextLink>
                        </div>
                    </Callout>
                </Inner>
            </Section>

            {/* HOSPEDAJE */}
            <Section id="hospedaje" alt>
                <Inner>
                    <SectionHead data-reveal>
                        <Kicker><FaHotel aria-hidden="true" /> Hospedaje</Kicker>
                        <H2>Dónde quedarte</H2>
                        <Lead>
                            Hoteles en Richardson, a pocos minutos de la iglesia. Te recomendamos
                            reservar con anticipación.
                        </Lead>
                    </SectionHead>
                    <Grid>
                        {hoteles.map((h, i) => (
                            <Card key={h.nombre} data-reveal style={{ '--d': `${i * 70}ms` }}>
                                <CardTitle>{h.nombre}</CardTitle>
                                <CardMeta>{h.direccion}</CardMeta>
                                {h.nota && <CardText>{h.nota}</CardText>}
                                {h.codigo && <Pill>Código de grupo: {h.codigo}</Pill>}
                                <CardLinks>
                                    <TextLink href={mapa(`${h.nombre}, ${h.direccion}`)} {...ext}>Ver hotel</TextLink>
                                    <TextLink href={ruta(h.direccion)} {...ext}>Ruta a la iglesia</TextLink>
                                </CardLinks>
                            </Card>
                        ))}
                    </Grid>
                    <AltStay data-reveal>
                        <div>
                            <strong>¿Prefieres una casa o un apartamento?</strong>
                            <span>Busca opciones en Richardson para las fechas del congreso.</span>
                        </div>
                        <AltStayLinks>
                            {casas.map((x) => (
                                <a key={x.nombre} href={x.enlace} {...ext}>
                                    {x.nombre} <FaExternalLinkAlt aria-hidden="true" />
                                </a>
                            ))}
                        </AltStayLinks>
                    </AltStay>
                </Inner>
            </Section>

            {/* COMIDA */}
            <Section id="comida">
                <Inner>
                    <SectionHead data-reveal>
                        <Kicker><FaUtensils aria-hidden="true" /> Dónde comer</Kicker>
                        <H2>Restaurantes</H2>
                        <Lead>Algunas opciones cerca de la iglesia y algunos clásicos de Texas que vale la pena probar.</Lead>
                    </SectionHead>
                    <Grid cols={3}>
                        {restaurantes.map((c, i) => (
                            <Category key={c.categoria} data-reveal style={{ '--d': `${i * 70}ms` }}>
                                <CategoryTitle>{c.categoria}</CategoryTitle>
                                {c.lugares.map((r) => (
                                    <a key={r.nombre} href={mapa(`${r.nombre} ${r.zona.split('(')[0]} TX`)} {...ext}>
                                        <strong>{r.nombre}</strong>
                                        <span>{r.zona}</span>
                                        <FaExternalLinkAlt aria-hidden="true" />
                                    </a>
                                ))}
                            </Category>
                        ))}
                    </Grid>
                </Inner>
            </Section>

            {/* QUÉ VISITAR */}
            <Section id="visitar" alt>
                <Inner>
                    <SectionHead data-reveal>
                        <Kicker><FaCamera aria-hidden="true" /> Qué visitar</Kicker>
                        <H2>Conoce Dallas–Fort Worth</H2>
                        <Lead>Si te quedas unos días más, aquí hay lugares que vale la pena conocer. Tiempos aproximados en auto desde la iglesia.</Lead>
                    </SectionHead>
                    <Grid>
                        {atracciones.map((a, i) => (
                            <Card key={a.nombre} data-reveal style={{ '--d': `${i * 70}ms` }}>
                                <CardMeta>{a.zona}</CardMeta>
                                <CardTitle>{a.nombre}</CardTitle>
                                <CardText>{a.texto}</CardText>
                                <CardLinks>
                                    <TextLink href={mapa(`${a.nombre} TX`)} {...ext}>Ver en el mapa</TextLink>
                                </CardLinks>
                            </Card>
                        ))}
                    </Grid>
                </Inner>
            </Section>

            {/* CONSEJOS */}
            <Section id="consejos">
                <Inner>
                    <SectionHead data-reveal>
                        <Kicker><FaInfoCircle aria-hidden="true" /> Consejos</Kicker>
                        <H2>Bueno saber antes de venir</H2>
                    </SectionHead>
                    <TipGrid cols={2}>
                        <Tip data-reveal style={{ '--d': '0ms' }}>
                            <FaThermometerHalf aria-hidden="true" />
                            <strong>Clima en enero</strong>
                            <span>
                                Días frescos y noches frías: en promedio 14 °C (57 °F) de día y 3 °C (37 °F) de noche.
                                A veces hay heladas, así que trae abrigo.
                            </span>
                        </Tip>
                        <Tip data-reveal style={{ '--d': '70ms' }}>
                            <FaCar aria-hidden="true" />
                            <strong>Transporte</strong>
                            <span>Dallas es una ciudad grande y extendida. Lo más práctico es auto rentado, Uber o Lyft.</span>
                        </Tip>
                    </TipGrid>
                </Inner>
            </Section>

            <ContactBand>
                <Inner>
                    <div>
                        <H2 light>¿Tienes preguntas sobre el congreso?</H2>
                        <Lead light>Escríbenos por Facebook.</Lead>
                    </div>
                    <BtnPrimary href="https://m.me/EbenezerDallasGerizim" {...ext}>
                        <FaRegCommentDots aria-hidden="true" /> Enviar mensaje
                    </BtnPrimary>
                </Inner>
            </ContactBand>
        </Page>
    );
};

export default Congreso;
