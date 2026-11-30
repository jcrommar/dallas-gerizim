import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    FaArrowLeft, FaMapMarkerAlt, FaHotel, FaUtensils, FaCamera, FaPlane,
    FaTrain, FaCar, FaInfoCircle, FaThermometerHalf, FaDollarSign, FaPlug,
    FaPhoneAlt, FaLanguage, FaRegCommentDots, FaRegCalendarAlt, FaExternalLinkAlt,
} from 'react-icons/fa';
import { congreso, hoteles, restaurantes, atracciones } from '../../data/congreso';
import {
    Page, TopBar, Logo, BackLink, Hero, HeroInner, Eyebrow, HeroTitle, HeroLema, HeroMeta,
    HeroActions, BtnPrimary, BtnGhost, SubNav, SubNavInner, SubNavLink, Section, Inner,
    SectionHead, Kicker, H2, Lead, Grid, Card, CardTitle, CardText, CardMeta, CardLinks,
    TextLink, Soon, Speakers, Speaker, SpeakerPhoto, SpeakerRole, SpeakerName, DayCols,
    Day, DayTitle, Slot, FlyerImg, DetailsRow, Category, CategoryTitle, Pill, IconBadge,
    TipGrid, Tip, Callout, ContactBand,
} from './CongresoElements';

const IGLESIA = `${congreso.sede.direccion}, ${congreso.sede.ciudad}`;
const mapa = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const ruta = (desde) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(desde)}&destination=${encodeURIComponent(IGLESIA)}`;
const ext = { target: '_blank', rel: 'noopener noreferrer' };

const secciones = [
    ['detalles', 'Detalles'],
    ['hospedaje', 'Hospedaje'],
    ['comida', 'Dónde comer'],
    ['visitar', 'Qué visitar'],
    ['llegar', 'Cómo llegar'],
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

    const { fechas, predicadores, programa, registro, flyer } = congreso;

    return (
        <Page>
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

            <SubNav aria-label="Secciones de la página">
                <SubNavInner>
                    {secciones.map(([id, label]) => <SubNavLink key={id} href={`#${id}`}>{label}</SubNavLink>)}
                </SubNavInner>
            </SubNav>

            {/* DETALLES */}
            <Section id="detalles">
                <Inner>
                    <SectionHead>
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
                                    {predicadores.map((p) => (
                                        <Speaker key={p.nombre}>
                                            {p.foto && <SpeakerPhoto src={p.foto} alt={`${p.titulo} ${p.nombre}`} />}
                                            <SpeakerRole>{p.titulo}</SpeakerRole>
                                            <SpeakerName>{p.nombre}</SpeakerName>
                                        </Speaker>
                                    ))}
                                </Speakers>
                            ) : (
                                <Soon>Muy pronto anunciaremos a los predicadores invitados.</Soon>
                            )}

                            <CategoryTitle>Programa</CategoryTitle>
                            {programa.length ? (
                                <DayCols>
                                    {programa.map((d) => (
                                        <Day key={d.dia}>
                                            <DayTitle>{d.dia}</DayTitle>
                                            {d.actividades.map((a) => (
                                                <Slot key={a.hora + a.titulo}><strong>{a.hora}</strong><span>{a.titulo}</span></Slot>
                                            ))}
                                        </Day>
                                    ))}
                                </DayCols>
                            ) : (
                                <Soon>
                                    {fechas && fechas.dias
                                        ? `${fechas.dias.join(' · ')} — horarios por anunciar.`
                                        : 'El programa completo se publicará aquí cuando esté listo.'}
                                </Soon>
                            )}
                        </div>
                        {flyer && <FlyerImg src={flyer} alt={`Flyer del ${titulo}`} />}
                    </DetailsRow>
                </Inner>
            </Section>

            {/* HOSPEDAJE */}
            <Section id="hospedaje" alt>
                <Inner>
                    <SectionHead>
                        <Kicker><FaHotel aria-hidden="true" /> Hospedaje</Kicker>
                        <H2>Dónde quedarte</H2>
                        <Lead>
                            Hoteles en Richardson, a pocos minutos de la iglesia. Te recomendamos
                            reservar con anticipación.
                        </Lead>
                    </SectionHead>
                    <Grid>
                        {hoteles.map((h) => (
                            <Card key={h.nombre}>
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
                </Inner>
            </Section>

            {/* COMIDA */}
            <Section id="comida">
                <Inner>
                    <SectionHead>
                        <Kicker><FaUtensils aria-hidden="true" /> Dónde comer</Kicker>
                        <H2>Restaurantes</H2>
                        <Lead>Algunas opciones cerca de la iglesia y algunos clásicos de Texas que vale la pena probar.</Lead>
                    </SectionHead>
                    <Grid cols={3}>
                        {restaurantes.map((c) => (
                            <Category key={c.categoria}>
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
                    <SectionHead>
                        <Kicker><FaCamera aria-hidden="true" /> Qué visitar</Kicker>
                        <H2>Conoce Dallas–Fort Worth</H2>
                        <Lead>Si te quedas unos días más, aquí hay lugares que vale la pena conocer. Tiempos aproximados en auto desde la iglesia.</Lead>
                    </SectionHead>
                    <Grid>
                        {atracciones.map((a) => (
                            <Card key={a.nombre}>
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

            {/* CÓMO LLEGAR */}
            <Section id="llegar">
                <Inner>
                    <SectionHead>
                        <Kicker><FaPlane aria-hidden="true" /> Cómo llegar</Kicker>
                        <H2>Aeropuertos y transporte</H2>
                    </SectionHead>
                    <Grid cols={3}>
                        <Card>
                            <IconBadge><FaPlane aria-hidden="true" /></IconBadge>
                            <CardTitle>Aeropuerto DFW</CardTitle>
                            <CardMeta>Dallas/Fort Worth International · ~30 min en auto</CardMeta>
                            <CardText>El aeropuerto internacional principal, con vuelos directos desde muchas ciudades de América Latina.</CardText>
                            <CardLinks>
                                <TextLink href="https://www.dfwairport.com/" {...ext}>dfwairport.com</TextLink>
                                <TextLink href={ruta('DFW International Airport')} {...ext}>Ruta a la iglesia</TextLink>
                            </CardLinks>
                        </Card>
                        <Card>
                            <IconBadge><FaPlane aria-hidden="true" /></IconBadge>
                            <CardTitle>Dallas Love Field</CardTitle>
                            <CardMeta>Aeropuerto doméstico · ~25 min en auto</CardMeta>
                            <CardText>Más cerca de la iglesia. Ideal si vuelas desde otra ciudad de Estados Unidos.</CardText>
                            <CardLinks>
                                <TextLink href="https://www.dallas-lovefield.com/" {...ext}>dallas-lovefield.com</TextLink>
                                <TextLink href={ruta('Dallas Love Field Airport')} {...ext}>Ruta a la iglesia</TextLink>
                            </CardLinks>
                        </Card>
                        <Card>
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
                    <Callout>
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

            {/* CONSEJOS */}
            <Section id="consejos" alt>
                <Inner>
                    <SectionHead>
                        <Kicker><FaInfoCircle aria-hidden="true" /> Consejos</Kicker>
                        <H2>Bueno saber antes de venir</H2>
                    </SectionHead>
                    <TipGrid>
                        <Tip>
                            <FaThermometerHalf aria-hidden="true" />
                            <strong>Clima en enero</strong>
                            <span>
                                Días frescos y noches frías: en promedio 14 °C (57 °F) de día y 3 °C (37 °F) de noche.
                                A veces hay heladas, así que trae abrigo.
                            </span>
                        </Tip>
                        <Tip>
                            <FaDollarSign aria-hidden="true" />
                            <strong>Dinero y propinas</strong>
                            <span>
                                Se usan dólares y casi todo acepta tarjeta. En restaurantes se acostumbra dejar 15–20% de propina.
                                Los precios no incluyen el impuesto de venta, que se suma al pagar.
                            </span>
                        </Tip>
                        <Tip>
                            <FaPlug aria-hidden="true" />
                            <strong>Electricidad</strong>
                            <span>120 V con enchufes de patas planas (tipo A/B). Si vienes de fuera de América, trae un adaptador.</span>
                        </Tip>
                        <Tip>
                            <FaPhoneAlt aria-hidden="true" />
                            <strong>Emergencias</strong>
                            <span>Marca 911 para policía, bomberos o ambulancia.</span>
                        </Tip>
                        <Tip>
                            <FaLanguage aria-hidden="true" />
                            <strong>Idioma</strong>
                            <span>En el área de Dallas se habla mucho español; en tiendas y restaurantes es común encontrar quien te atienda en español.</span>
                        </Tip>
                        <Tip>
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
