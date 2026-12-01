import styled from 'styled-components';
import { Link as LinkS } from 'react-scroll';
import { Link as LinkR } from 'react-router-dom';
import { FaTimes } from 'react-icons/fa';

export const SidebarContainer = styled.aside`
    position: fixed;
    z-index: 999;
    inset: 0;
    background: ${({ theme }) => theme.colors.navy};
    overflow-y: auto;
    transition: opacity 0.3s ease-in-out, transform 0.3s ease-in-out;
    opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
    transform: translateY(${({ isOpen }) => (isOpen ? '0' : '-100%')});
    pointer-events: ${({ isOpen }) => (isOpen ? 'auto' : 'none')};
`;

export const CloseIcon = styled(FaTimes)`
    color: ${({ theme }) => theme.colors.cream};
`;

export const Icon = styled.button`
    position: absolute;
    top: 14px;
    right: 14px;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: 0;
    font-size: 1.6rem;
    cursor: pointer;
`;

export const SidebarWrapper = styled.div`
    min-height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 72px 32px 40px;
    color: ${({ theme }) => theme.colors.cream};
`;

export const SidebarImg = styled.img`
    width: 120px;
    height: auto;
    margin-bottom: 36px;
`;

export const SidebarMenu = styled.ul`
    width: 100%;
    max-width: 300px;
    list-style: none;
    margin: 0;
    padding: 0;
`;

export const SidebarItem = styled.li`
    border-top: 1px solid rgba(245, 241, 234, 0.12);

    &:last-child {
        border-bottom: 1px solid rgba(245, 241, 234, 0.12);
    }
`;

export const SidebarLink = styled(LinkS)`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 58px;
    font-size: 1.35rem;
    font-weight: 500;
    text-decoration: none;
    color: ${({ theme }) => theme.colors.cream};
    cursor: pointer;
    transition: color 0.2s ease-in-out;

    &:hover,
    &:focus-visible {
        color: ${({ theme }) => theme.colors.brassLight};
    }
`;

export const Highlight = styled(LinkR)`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    max-width: 300px;
    min-height: 52px;
    margin-bottom: 20px;
    border: 1px solid ${({ theme }) => theme.colors.brass};
    border-radius: 999px;
    color: ${({ theme }) => theme.colors.brass};
    font-size: 1.1rem;
    font-weight: 700;
    text-decoration: none;
    transition: all 0.2s ease-in-out;

    span {
        font-size: 0.7rem;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        background: ${({ theme }) => theme.colors.brass};
        color: ${({ theme }) => theme.colors.navy};
        padding: 3px 8px;
        border-radius: 999px;
    }

    &:hover {
        background: ${({ theme }) => theme.colors.brass};
        color: ${({ theme }) => theme.colors.navy};
    }
`;

export const SideBtnWrap = styled.div`
    width: 100%;
    max-width: 300px;
    margin-top: 28px;
`;

export const SidebarRoute = styled(LinkR)`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 54px;
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.brass};
    color: ${({ theme }) => theme.colors.navy};
    font-size: 1.05rem;
    font-weight: 700;
    text-decoration: none;
    transition: all 0.2s ease-in-out;

    &:hover {
        background: ${({ theme }) => theme.colors.cream};
    }
`;
