import styled from 'styled-components';
import { Link as LinkR } from 'react-router-dom';
import { Link as LinkS } from 'react-scroll';

export const Section = styled.section`
    background: ${({ theme }) => theme.colors.ivory};
    color: ${({ theme }) => theme.colors.ink};
    padding: 112px 24px;

    @media screen and (max-width: 860px) {
        padding: 80px 20px 88px;
    }
`;

export const Inner = styled.div`
    max-width: 1100px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: minmax(0, 460px) minmax(0, 1fr);
    align-items: center;
    gap: 88px;

    @media screen and (max-width: 960px) {
        gap: 56px;
    }

    @media screen and (max-width: 860px) {
        grid-template-columns: 1fr;
        gap: 48px;
    }
`;

export const PhotoWrap = styled.div`
    position: relative;
    width: 100%;
    max-width: 460px;
    margin-right: 22px;

    @media screen and (max-width: 860px) {
        max-width: 400px;
        margin: 0 auto;
        padding-right: 14px;
        box-sizing: border-box;
    }
`;

export const PhotoFrame = styled.div`
    position: absolute;
    left: 22px;
    top: 22px;
    right: -22px;
    bottom: -22px;
    border: 1.5px solid ${({ theme }) => theme.colors.brass};
    border-radius: 28px;

    @media screen and (max-width: 860px) {
        left: 14px;
        top: 14px;
        right: 0;
        bottom: -14px;
        border-radius: 24px;
    }
`;

export const PhotoCard = styled.div`
    position: relative;
    width: 100%;
    aspect-ratio: 460 / 560;
    border-radius: 28px;
    overflow: hidden;
    background: ${({ theme }) => theme.colors.navy};
    box-shadow: 0 24px 48px -24px rgba(14, 26, 46, 0.45);

    @media screen and (max-width: 860px) {
        border-radius: 24px;
    }
`;

export const PhotoGlow = styled.div`
    position: absolute;
    left: -24%;
    top: -25%;
    width: 148%;
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(212, 183, 126, 0.35) 0%, rgba(212, 183, 126, 0) 65%);
`;

export const Photo = styled.img`
    position: absolute;
    left: 2%;
    top: 5%;
    width: 100%;
    height: auto;
`;

export const PhotoFade = styled.div`
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 32%;
    background: linear-gradient(180deg, rgba(20, 35, 60, 0) 0%, rgba(20, 35, 60, 0.92) 70%, #14233C 100%);
`;

export const Lema = styled.p`
    position: absolute;
    left: 32px;
    right: 24px;
    bottom: 28px;
    margin: 0;
    color: ${({ theme }) => theme.colors.brassLight};
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2.5px;
    text-transform: uppercase;

    @media screen and (max-width: 480px) {
        left: 24px;
        bottom: 22px;
        font-size: 12px;
        letter-spacing: 2px;
    }
`;

export const Text = styled.div`
    display: flex;
    flex-direction: column;
    max-width: 520px;

    @media screen and (max-width: 860px) {
        max-width: 520px;
        width: 100%;
        margin: 0 auto;
    }
`;

export const Eyebrow = styled.p`
    margin: 0 0 14px;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.brassDark};
`;

export const Title = styled.h2`
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-weight: 400;
    font-size: 60px;
    line-height: 1.05;
    color: ${({ theme }) => theme.colors.navy};

    @media screen and (max-width: 960px) {
        font-size: 50px;
    }

    @media screen and (max-width: 480px) {
        font-size: 40px;
    }
`;

export const Verso = styled.blockquote`
    margin: 24px 0 0;
    padding: 0 0 0 20px;
    border-left: 2px solid ${({ theme }) => theme.colors.brass};

    p {
        margin: 0;
        font-family: ${({ theme }) => theme.fonts.heading};
        font-style: italic;
        font-size: 20px;
        line-height: 1.5;
        color: ${({ theme }) => theme.colors.ink};

        @media screen and (max-width: 480px) {
            font-size: 18px;
        }
    }
`;

export const Cita = styled.cite`
    display: block;
    margin-top: 10px;
    font-style: normal;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.brassDark};
`;

export const Divider = styled.div`
    height: 1px;
    background: rgba(20, 35, 60, 0.12);
    margin: 32px 0 28px;
`;

export const Pastores = styled.div`
    display: flex;
    flex-direction: column;
    gap: 22px;
`;

export const Pastor = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
`;

export const Rol = styled.p`
    margin: 0 0 2px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.brassDark};
`;

export const Nombre = styled.p`
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 32px;
    line-height: 1.15;
    color: ${({ theme }) => theme.colors.navy};

    @media screen and (max-width: 480px) {
        font-size: 27px;
    }
`;

export const Redes = styled.div`
    display: flex;
    gap: 10px;
    flex-shrink: 0;
`;

export const RedLink = styled.a`
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid rgba(20, 35, 60, 0.25);
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${({ theme }) => theme.colors.navy};
    font-size: 17px;
    transition: all 0.2s ease-in-out;

    &:hover,
    &:focus-visible {
        background: ${({ theme }) => theme.colors.navy};
        border-color: ${({ theme }) => theme.colors.navy};
        color: ${({ theme }) => theme.colors.brassLight};
    }
`;

export const Ctas = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 36px;
`;

const ctaBase = `
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 0 26px;
    border-radius: 999px;
    font-weight: 700;
    font-size: 16px;
    text-decoration: none;
    cursor: pointer;
    white-space: nowrap;
    box-sizing: border-box;
    transition: all 0.2s ease-in-out;
`;

export const CtaPrimary = styled(LinkS)`
    ${ctaBase}
    background: ${({ theme }) => theme.colors.navy};
    color: ${({ theme }) => theme.colors.cream};
    border: 1px solid ${({ theme }) => theme.colors.navy};

    &:hover {
        background: ${({ theme }) => theme.colors.brass};
        border-color: ${({ theme }) => theme.colors.brass};
        color: ${({ theme }) => theme.colors.navy};
    }
`;

export const CtaGhost = styled(LinkR)`
    ${ctaBase}
    background: transparent;
    color: ${({ theme }) => theme.colors.navy};
    border: 1px solid ${({ theme }) => theme.colors.navy};

    &:hover {
        background: ${({ theme }) => theme.colors.navy};
        color: ${({ theme }) => theme.colors.cream};
    }
`;
