import React from 'react';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import {
    Section,
    Inner,
    PhotoWrap,
    PhotoFrame,
    PhotoCard,
    PhotoGlow,
    Photo,
    PhotoFade,
    Lema,
    Text,
    Eyebrow,
    Title,
    Divider,
    Verso,
    Cita,
    Pastores,
    Pastor,
    Rol,
    Nombre,
    Redes,
    RedLink,
    Ctas,
    CtaPrimary,
    CtaGhost,
} from './InfoElement';

const hoyDallas = () =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date());

const InfoSection = ({ id, eyebrow, titulo, tituloTemporada, lema, img, alt, verso, cita, pastores = [] }) => {
    const encabezado = tituloTemporada && hoyDallas() <= tituloTemporada.hasta ? tituloTemporada.texto : titulo;
    return (
    <Section id={id} aria-labelledby={`${id}-titulo`}>
        <Inner>
            <PhotoWrap>
                <PhotoFrame aria-hidden="true" />
                <PhotoCard>
                    <PhotoGlow aria-hidden="true" />
                    <Photo src={img} alt={alt} loading="lazy" />
                    <PhotoFade aria-hidden="true" />
                    {lema && <Lema>{lema}</Lema>}
                </PhotoCard>
            </PhotoWrap>

            <Text>
                <Eyebrow>{eyebrow}</Eyebrow>
                <Title id={`${id}-titulo`}>{encabezado}</Title>
                {verso && (
                    <Verso>
                        <p>«{verso}»</p>
                        {cita && <Cita>{cita}</Cita>}
                    </Verso>
                )}
                <Divider />
                <Pastores>
                    {pastores.map((p) => (
                        <Pastor key={p.nombre}>
                            <div>
                                <Rol>{p.rol}</Rol>
                                <Nombre>{p.nombre}</Nombre>
                            </div>
                            <Redes>
                                {p.facebook && (
                                    <RedLink href={p.facebook} target="_blank" rel="noopener noreferrer" aria-label={`Facebook de ${p.nombre}`}>
                                        <FaFacebookF />
                                    </RedLink>
                                )}
                                {p.instagram && (
                                    <RedLink href={p.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram de ${p.nombre}`}>
                                        <FaInstagram />
                                    </RedLink>
                                )}
                            </Redes>
                        </Pastor>
                    ))}
                </Pastores>
                <Ctas>
                    <CtaPrimary to="visita" href="#visita" smooth={true} duration={500} offset={-80}>
                        Planea tu visita
                    </CtaPrimary>
                    <CtaGhost to="/youtube">Ver en vivo</CtaGhost>
                </Ctas>
            </Text>
        </Inner>
    </Section>
    );
};

export default InfoSection;
