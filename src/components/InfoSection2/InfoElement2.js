import styled from 'styled-components';

export const InfoContainer = styled.div`
    color: ${({ theme }) => theme.colors.cream};
    background: ${({ lightBg, theme }) => (lightBg ? theme.colors.ivory : theme.colors.navy)};

    @media screen and (max-width: 768px) {
        padding: 100px 0;
    }
`;

export const InfoWrapper = styled.div`
    display: grid;
    z-index: 1;
    min-height: 860px;
    width: 100%;
    max-width: 1100px;
    margin-right: auto;
    margin-left: auto;
    padding: 0 24px;
    justify-content: center;
`;

export const InfoRow = styled.div`
    display: grid;
    grid-auto-columns: minmax(auto, 1fr);
    align-items: center;
    grid-template-areas: ${({ imgStart }) => 
        imgStart ? `'col2 col1'` : `'col1 col2'`};

    @media screen and (max-width: 768px) {
        grid-template-areas: ${({ imgStart }) => 
        imgStart ? `'col1' 'col2'` : `'col1 col1' 'col2 col2'`};
    }
`;

export const Column1 = styled.div`
    margin-bottom: 15px;
    padding: 0 15px;
    grid-area: col1;
`;

export const Column2 = styled.div`
    margin-bottom: 15px;
    padding: 0 15px;
    grid-area: col2;
`;

export const TextWrapper = styled.div`
    max-width: 540px;
    padding-top: 0;
    padding-bottom: 60px;
`;

export const TopLine = styled.p`
    color: ${({ lightText, theme }) => (lightText ? theme.colors.brassLight : theme.colors.brassDark)};
    font-size: 20px;
    line-height: 16px;
    font-weight: 700;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    margin-bottom: 16px;
`;

export const Heading = styled.h1`
    margin-bottom: 24px;
    font-size: 38px;
    line-height: 1.1;
    font-weight: 400;
    color: ${({ lightText, theme }) => (lightText ? theme.colors.cream : theme.colors.navy)};

    @media screen and (max-width: 480px) {
        font-size: 32px;
    } 
`;

export const Subtitle = styled.p`
    max-width: 440px;
    margin-bottom: 35px;
    font-size: 18px;
    line-height: 24px;
    color: ${({ darkText, theme }) => (darkText ? theme.colors.ink : theme.colors.cream)};
`;

export const BtnWrap = styled.div`
    display: flex;
    justify-content: flex-start;
`;

export const ImgWrap = styled.div`
    max-width: 555px;
    height: 100%;
`;

export const Img = styled.img`
    width: 100%;
    margin: 0 0 10px 0;
    padding-right: 0;
    border-radius: 5px;
    box-shadow:
        0 2.8px 2.2px rgba(0, 0, 0, 0.034),
        0 6.7px 5.3px rgba(0, 0, 0, 0.048),
        0 12.5px 10px rgba(0, 0, 0, 0.06),
        0 22.3px 17.9px rgba(0, 0, 0, 0.072),
        0 41.8px 33.4px rgba(0, 0, 0, 0.086),
        0 100px 80px rgba(0, 0, 0, 0.12)
`;

export const MoreList = styled.div`
    margin-top: 40px;
    padding-top: 24px;
    border-top: 1px solid rgba(20, 35, 60, 0.12);
    display: flex;
    flex-direction: column;
    gap: 14px;

    h3 {
        font-size: 14px;
        margin-bottom: 4px;
    }
`;

export const MoreItem = styled.div`
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 10px;
    margin: 0 -10px;
    border-radius: 12px;
    text-decoration: none;
    color: ${({ theme }) => theme.colors.ink};
    font-size: 16px;
    transition: background 0.2s ease-in-out;

    img {
        width: 104px;
        height: 130px;
        object-fit: cover;
        border-radius: 8px;
        flex-shrink: 0;
        box-shadow: 0 8px 20px rgba(14, 26, 46, 0.18);
    }

    div {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    strong {
        color: ${({ theme }) => theme.colors.navy};
        font-size: 18px;
    }

    em {
        font-style: normal;
        font-weight: 700;
        font-size: 14px;
        color: ${({ theme }) => theme.colors.brassDark};
        margin-top: 4px;
    }

    &:hover { background: rgba(184, 148, 86, 0.1); }
`;

export const EmptyWrap = styled.div`
    max-width: 640px;
    margin: 0 auto;
    padding: 140px 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;

    p {
        margin-left: auto;
        margin-right: auto;
    }
`;
