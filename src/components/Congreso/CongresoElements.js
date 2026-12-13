import styled, { css, keyframes } from 'styled-components';
import { Link } from 'react-router-dom';

const c = (k) => ({ theme }) => theme.colors[k];

const rise = keyframes`
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: none; }
`;

export const Page = styled.div`
    background: ${c('ivory')};
    color: ${c('ink')};

    /* Cards ease in as they enter the screen (see the reveal effect in index.js) */
    [data-reveal] {
        opacity: 0;
        transform: translateY(22px);
        transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
        transition-delay: var(--d, 0ms);
    }

    [data-reveal][data-shown] {
        opacity: 1;
        transform: none;
    }

    @media (prefers-reduced-motion: reduce) {
        [data-reveal] { transform: none; transition: opacity 0.3s ease; transition-delay: 0ms; }
    }
`;

export const TopBar = styled.header`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2;
    height: 80px;
    max-width: 1180px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

export const Logo = styled.img`
    height: 54px;
    width: auto;
    display: block;
`;

export const BackLink = styled(Link)`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    color: ${c('cream')};
    font-weight: 700;
    text-decoration: none;

    &:hover { color: ${c('brassLight')}; }
`;

export const Hero = styled.section`
    position: relative;
    min-height: 600px;
    display: flex;
    align-items: flex-end;
    padding: 140px 24px 72px;
    color: ${c('cream')};
    background:
        linear-gradient(180deg, rgba(14, 26, 46, 0.72) 0%, rgba(20, 35, 60, 0.88) 70%, ${c('navy')} 100%),
        url('/images/Dallas.jpg') center 40% / cover no-repeat;

    @media screen and (max-width: 640px) {
        min-height: 560px;
        padding-bottom: 56px;
    }
`;

export const HeroInner = styled.div`
    max-width: 1180px;
    width: 100%;
    margin: 0 auto;

    /* The top of the page eases in, one line after another */
    > * { animation: ${rise} 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
    > *:nth-child(2) { animation-delay: 0.08s; }
    > *:nth-child(3) { animation-delay: 0.16s; }
    > *:nth-child(4) { animation-delay: 0.24s; }
    > *:nth-child(5) { animation-delay: 0.32s; }

    @media (prefers-reduced-motion: reduce) {
        > * { animation: none; }
    }
`;

export const Eyebrow = styled.p`
    color: ${c('brass')};
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-bottom: 14px;
`;

export const HeroTitle = styled.h1`
    font-size: 72px;
    line-height: 1.02;
    max-width: 820px;

    @media screen and (max-width: 768px) { font-size: 52px; }
    @media screen and (max-width: 420px) { font-size: 42px; }
`;

export const HeroLema = styled.p`
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 30px;
    color: ${c('brassLight')};
    margin-top: 12px;
`;

export const HeroMeta = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 12px 28px;
    margin-top: 24px;
    font-size: 18px;
    color: #DCE2EA;

    span {
        display: inline-flex;
        align-items: center;
        gap: 10px;
    }

    svg { color: ${c('brass')}; }
`;

export const HeroActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 32px;
`;

const btn = css`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 14px 26px;
    border-radius: 999px;
    font-weight: 700;
    font-size: 16px;
    text-decoration: none;
    white-space: nowrap;
    transition: all 0.2s ease-in-out;
`;

export const BtnPrimary = styled.a`
    ${btn}
    background: ${c('brass')};
    color: ${c('navy')};

    &:hover { background: ${c('cream')}; }
`;

export const BtnGhost = styled.a`
    ${btn}
    border: 1px solid rgba(245, 241, 234, 0.6);
    color: ${c('cream')};

    &:hover {
        background: ${c('cream')};
        color: ${c('navy')};
    }
`;

export const SubNav = styled.nav`
    position: sticky;
    top: 0;
    z-index: 5;
    background: ${c('navy')};
    border-top: 1px solid rgba(245, 241, 234, 0.08);
    box-shadow: 0 6px 18px rgba(14, 26, 46, 0.18);
`;

export const SubNavInner = styled.div`
    max-width: 1180px;
    margin: 0 auto;
    padding: 0 16px;
    display: flex;
    gap: 4px;
    overflow-x: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar { display: none; }
`;

export const SubNavLink = styled.a`
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    min-height: 52px;
    padding: 0 14px;
    color: ${c('cream')};
    font-weight: 600;
    font-size: 15px;
    text-decoration: none;
    border-bottom: 3px solid transparent;

    transition: color 0.25s ease, border-color 0.25s ease;

    &:hover,
    &[aria-current='true'] {
        color: ${c('brassLight')};
        border-bottom-color: ${c('brass')};
    }
`;

export const Section = styled.section`
    padding: 96px 24px;
    scroll-margin-top: 52px;
    background: ${({ alt, theme }) => (alt ? theme.colors.mist : theme.colors.ivory)};

    @media screen and (max-width: 640px) { padding: 72px 20px; }
`;

export const Inner = styled.div`
    max-width: 1180px;
    margin: 0 auto;
`;

export const SectionHead = styled.div`
    max-width: 680px;
    margin-bottom: 40px;
`;

export const Kicker = styled.p`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: ${c('brassDark')};
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    margin-bottom: 12px;
`;

export const H2 = styled.h2`
    color: ${({ light, theme }) => (light ? theme.colors.cream : theme.colors.navy)};
    font-size: 46px;
    line-height: 1.1;
    margin-bottom: 14px;

    @media screen and (max-width: 480px) { font-size: 36px; }
`;

export const Lead = styled.p`
    font-size: 18px;
    line-height: 1.6;
    color: ${({ light }) => (light ? '#C7CFDA' : 'inherit')};
`;

export const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(${({ cols }) => cols || 3}, minmax(0, 1fr));
    gap: 20px;

    @media screen and (max-width: 960px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @media screen and (max-width: 600px) { grid-template-columns: 1fr; }
`;

export const Card = styled.div`
    background: ${c('white')};
    border: 1px solid rgba(20, 35, 60, 0.08);
    border-radius: 16px;
    padding: 26px 24px;
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

export const CardTitle = styled.h3`
    color: ${c('navy')};
    font-size: 20px;
    font-weight: 700;
    line-height: 1.3;
`;

export const CardMeta = styled.p`
    color: ${c('brassDark')};
    font-size: 14px;
    font-weight: 600;
`;

export const CardText = styled.p`
    font-size: 16px;
    line-height: 1.55;
`;

export const CardLinks = styled.div`
    margin-top: auto;
    padding-top: 12px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
`;

export const TextLink = styled.a`
    color: ${c('navy')};
    font-weight: 700;
    font-size: 15px;
    text-decoration: none;
    border-bottom: 2px solid ${c('brass')};
    padding-bottom: 1px;

    &:hover { color: ${c('brassDark')}; }
`;

export const Pill = styled.span`
    align-self: flex-start;
    background: rgba(184, 148, 86, 0.16);
    color: ${c('brassDark')};
    font-weight: 700;
    font-size: 14px;
    padding: 4px 12px;
    border-radius: 999px;
`;

export const Soon = styled.p`
    background: ${c('white')};
    border: 1px dashed rgba(127, 97, 48, 0.45);
    border-radius: 14px;
    padding: 20px 22px;
    font-size: 17px;
    margin-bottom: 36px;
`;

export const DetailsRow = styled.div`
    display: grid;
    grid-template-columns: ${({ hasFlyer }) => (hasFlyer ? 'minmax(0, 1fr) 380px' : '1fr')};
    gap: 48px;
    align-items: start;

    @media screen and (max-width: 900px) { grid-template-columns: 1fr; }
`;

export const FlyerImg = styled.img`
    width: 100%;
    border-radius: 16px;
    box-shadow: 0 18px 40px rgba(14, 26, 46, 0.2);
`;

export const Speakers = styled.div`
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));

    @media screen and (max-width: 960px) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    @media screen and (max-width: 600px) { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    gap: 20px;
    margin-bottom: 40px;
`;

export const Speaker = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    background: ${c('white')};
    border: 1px solid rgba(20, 35, 60, 0.08);
    border-radius: 16px;
    padding: 18px;
`;

export const SpeakerInitials = styled.div`
    width: 100%;
    aspect-ratio: 1;
    border-radius: 12px;
    margin-bottom: 12px;
    background: ${c('navy')};
    color: ${c('brass')};
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 52px;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const SpeakerPhoto = styled.img`
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 16px;
    margin-bottom: 10px;
    background: ${c('mist')};
`;

export const SpeakerRole = styled.span`
    color: ${c('brassDark')};
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
`;

export const SpeakerName = styled.span`
    color: ${c('navy')};
    font-size: 19px;
    font-weight: 700;
`;

export const DayCols = styled.div`
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;

    @media screen and (max-width: 960px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @media screen and (max-width: 480px) { grid-template-columns: 1fr; }
`;

export const Day = styled.div`
    background: ${c('white')};
    border-radius: 16px;
    padding: 24px 22px;
    border-top: 4px solid ${c('brass')};
    display: flex;
    flex-direction: column;
`;

export const DayName = styled.h3`
    font-family: ${({ theme }) => theme.fonts.heading};
    font-weight: 400;
    color: ${c('navy')};
    font-size: 32px;
    line-height: 1.1;
`;

export const DayDate = styled.p`
    color: ${c('brassDark')};
    font-weight: 700;
    font-size: 15px;
    margin: 4px 0 14px;
`;

export const Session = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 12px 0;
    border-top: 1px solid rgba(20, 35, 60, 0.08);

    span {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        color: #5A6474;
    }

    strong {
        color: ${c('navy')};
        font-size: 19px;
    }
`;

export const Category = styled.div`
    background: ${c('white')};
    border: 1px solid rgba(20, 35, 60, 0.08);
    border-radius: 16px;
    padding: 24px;

    a {
        display: grid;
        grid-template-columns: 1fr auto;
        column-gap: 10px;
        padding: 12px 0;
        border-top: 1px solid rgba(20, 35, 60, 0.08);
        text-decoration: none;
        color: ${c('ink')};
    }

    a:first-of-type { border-top: 0; }

    a strong {
        color: ${c('navy')};
        font-size: 17px;
    }

    a span {
        grid-column: 1;
        font-size: 14px;
        color: #5A6474;
    }

    a svg {
        grid-column: 2;
        grid-row: 1 / span 2;
        align-self: center;
        color: ${c('brassDark')};
        font-size: 13px;
    }

    a:hover strong { color: ${c('brassDark')}; }
`;

export const CategoryTitle = styled.h3`
    color: ${c('navy')};
    font-size: 22px;
    margin-bottom: 14px;
`;

export const IconBadge = styled.div`
    width: 46px;
    height: 46px;
    border-radius: 50%;
    background: rgba(184, 148, 86, 0.14);
    color: ${c('brassDark')};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 19px;
    margin-bottom: 6px;
`;

export const Callout = styled.div`
    margin-top: 24px;
    display: flex;
    gap: 16px;
    align-items: flex-start;
    background: ${c('navy')};
    color: #DCE2EA;
    border-radius: 16px;
    padding: 22px 24px;
    font-size: 16px;
    line-height: 1.6;

    > svg {
        color: ${c('brass')};
        font-size: 22px;
        flex-shrink: 0;
        margin-top: 3px;
    }

    strong { color: ${c('cream')}; }

    a {
        color: ${c('brassLight')};
        border-bottom-color: ${c('brass')};
    }
`;

export const TipGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(${({ cols }) => cols || 3}, minmax(0, 1fr));
    gap: 20px;

    @media screen and (max-width: 960px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @media screen and (max-width: 600px) { grid-template-columns: 1fr; }
`;

export const Tip = styled.div`
    background: ${c('white')};
    border-radius: 16px;
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    border: 1px solid rgba(20, 35, 60, 0.08);

    svg {
        color: ${c('brassDark')};
        font-size: 22px;
        margin-bottom: 4px;
    }

    strong {
        color: ${c('navy')};
        font-size: 18px;
    }

    span {
        font-size: 15px;
        line-height: 1.55;
    }
`;

export const ContactBand = styled.section`
    background: ${c('navy')};
    padding: 72px 24px;

    > div {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
    }
`;

export const AltStay = styled.div`
    margin-top: 20px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 24px;
    background: ${c('white')};
    border: 1px solid rgba(20, 35, 60, 0.08);
    border-radius: 16px;
    padding: 22px 24px;

    > div:first-child {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    strong {
        color: ${c('navy')};
        font-size: 19px;
    }

    span {
        font-size: 16px;
    }
`;

export const AltStayLinks = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 12px;

    a {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        min-height: 46px;
        padding: 10px 24px;
        border-radius: 999px;
        border: 1px solid ${c('navy')};
        color: ${c('navy')};
        font-weight: 700;
        font-size: 16px;
        text-decoration: none;
        transition: all 0.2s ease-in-out;
    }

    a svg {
        font-size: 12px;
        color: ${c('brassDark')};
        transition: color 0.2s ease-in-out;
    }

    a:hover {
        background: ${c('navy')};
        color: ${c('cream')};
    }

    a:hover svg { color: ${c('brassLight')}; }
`;
