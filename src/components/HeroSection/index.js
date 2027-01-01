import React, {useState, useEffect} from 'react';
import Video from '../../video/Fructificacion.mp4';
import VideoMovil from '../../video/FructificacionMovil.mp4';
import { congresoVisible } from '../../data/congreso';
import { Button } from '../ButtonElement';
import {FaFacebook, FaInstagram, FaYoutube, FaSpotify, FaPlay} from 'react-icons/fa';
import { 
    HeroContainer, 
    HeroBg, 
    VideoBg, 
    HeroContent, 
    HeroImg,
    HeroBtnWrapper, 
    ArrowDown,
    ArrowDown2,
    SocialIconLink,
    SocialIcons,
    SpotImg,
    HeroCtas,
    HeroCtaPrimary,
    HeroCtaGhost,
    HeroCtaCongreso,
    CongresoDot,
    CongresoTexto,
} from './HeroElements';

// Phones get the vertical video, everything else the wide one
const QUERY_MOVIL = '(max-width: 768px) and (orientation: portrait)';
const esMovil = () => typeof window !== 'undefined' && window.matchMedia(QUERY_MOVIL).matches;

const HeroSection = () => {
    const [hover, setHover] = useState(false)
    const [movil, setMovil] = useState(esMovil)

    // Congreso button text alternates between the name and the dates
    const TEXTOS_CONGRESO = ['Congreso 2027', '21–24 de enero'];
    const [textoIdx, setTextoIdx] = useState(0);
    const [textoFuera, setTextoFuera] = useState(false);
    useEffect(() => {
        if (!congresoVisible() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        let salida;
        const intervalo = setInterval(() => {
            setTextoFuera(true);
            salida = setTimeout(() => { setTextoIdx((i) => (i + 1) % 2); setTextoFuera(false); }, 350);
        }, 2800);
        return () => { clearInterval(intervalo); clearTimeout(salida); };
    }, []);

    useEffect(() => {
        const mq = window.matchMedia(QUERY_MOVIL);
        const cambio = () => setMovil(mq.matches);
        if (mq.addEventListener) mq.addEventListener('change', cambio); else mq.addListener(cambio);
        return () => { if (mq.removeEventListener) mq.removeEventListener('change', cambio); else mq.removeListener(cambio); };
    }, []);

    const onHover = () => {
        setHover(!hover)
    }

    return (
        <HeroContainer>
            <HeroBg>
                <VideoBg key={movil ? 'movil' : 'escritorio'} autoPlay loop muted playsInline preload='auto' poster={movil ? '/images/hero-poster-movil.jpg' : '/images/hero-poster.jpg'} src={movil ? VideoMovil : Video} type='video/mp4' />
            </HeroBg>
            <HeroContent>
                <h1 className="sr-only">Iglesia cristiana Ebenezer Dallas Gerizim en Richardson, TX</h1>
            <HeroImg src="/images/Gerizim2021LOGO_AllWHITE.png" alt="Ebenezer Dallas Gerizim" />
                <HeroCtas>
                    <HeroCtaPrimary to="/youtube" aria-label="Ver servicio en vivo">
                        <FaPlay size={12} /> Ver en vivo
                    </HeroCtaPrimary>
                    {/* While the Congreso page is shown, this button goes there; afterwards it is "Planea tu visita" again */}
                    {congresoVisible() ? (
                        <HeroCtaCongreso to="/congreso" aria-label="Congreso de la Palabra 2027, 21 al 24 de enero">
                            <CongresoDot aria-hidden="true" />
                            <CongresoTexto $fuera={textoFuera} aria-hidden="true">{TEXTOS_CONGRESO[textoIdx]}</CongresoTexto>
                        </HeroCtaCongreso>
                    ) : (
                        <HeroCtaGhost to="visita" href="#visita" smooth={true} duration={500} offset={-80}>
                            Planea tu visita
                        </HeroCtaGhost>
                    )}
                </HeroCtas>
                <SocialIcons>
                            <SocialIconLink to="//facebook.com/EbenezerDallasGerizim" target="_blank" aria-label="Facebook">
                                <FaFacebook />
                            </SocialIconLink>
                            <SocialIconLink to="//instagram.com/EbenezerDallasGerizim/?fbclid=IwAR3sOM_xz0s4vorox1qV_e_EALUMi7oOEKD8NLbU6yGOSfuylRGqYSdUsmk" target="_blank" aria-label="Instagram">
                                <FaInstagram />
                            </SocialIconLink>
                            <SocialIconLink to="//youtube.com/channel/UC81SMAEkXeXisfnRIYmw_yg" target="_blank" aria-label="YouTube">
                                <FaYoutube />
                            </SocialIconLink>
                            <SocialIconLink to="//open.spotify.com/show/2DoPcLbIxoW5uv6d32EWhB" target="_blank" aria-label="Spotify">
                                <FaSpotify />
                            </SocialIconLink>
                </SocialIcons>
                <SpotImg src="/images/spotify-podcast-badge-blk-grn-660x160.png" alt="Escúchanos en Spotify" />
                <HeroBtnWrapper>
                    <Button
                    to="about" 
                    onMouseEnter={onHover}
                    onMouseLeave={onHover}
                    smooth={true} 
                    duration={500} 
                    spy={true} 
                    exact='true' 
                    offset={-80}>{hover ? <ArrowDown /> : <ArrowDown2 />}
                    </Button>
                </HeroBtnWrapper>
            </HeroContent>
        </HeroContainer>
    );
};

export default HeroSection;
