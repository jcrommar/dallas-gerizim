import React from 'react';
import { FaPlay } from 'react-icons/fa';
import { congreso, congresoVisible } from '../../data/congreso';
import {
    SidebarContainer,
    Icon,
    CloseIcon,
    SidebarWrapper,
    SidebarImg,
    SidebarMenu,
    SidebarItem,
    SidebarLink,
    Highlight,
    SideBtnWrap,
    SidebarRoute,
} from './SidebarElements';

const links = [
    ['about', 'Pastores'],
    ['discover', 'Eventos'],
    ['services', 'Servicios'],
    ['visita', 'Planea tu visita'],
    ['signup', 'Ubicación'],
    ['facebook', 'Facebook'],
];

const Sidebar = ({ isOpen, toggle }) => (
    <SidebarContainer isOpen={isOpen} aria-hidden={!isOpen}>
        <Icon onClick={toggle} aria-label="Cerrar menú">
            <CloseIcon />
        </Icon>
        <SidebarWrapper>
            <SidebarImg src="/images/Gerizim2021LOGO_AllWHITE.png" alt="Ebenezer Dallas Gerizim" />

            {congresoVisible() && (
                <Highlight to="/congreso" onClick={toggle}>
                    {`Congreso ${congreso.anio}`} <span>Nuevo</span>
                </Highlight>
            )}

            <SidebarMenu>
                {links.map(([to, label]) => (
                    <SidebarItem key={to}>
                        <SidebarLink to={to} href={`#${to}`} smooth duration={500} offset={-80} onClick={toggle}>
                            {label}
                        </SidebarLink>
                    </SidebarItem>
                ))}
            </SidebarMenu>

            <SideBtnWrap>
                <SidebarRoute to="/youtube" onClick={toggle}>
                    <FaPlay size={12} aria-hidden="true" /> Ver en vivo
                </SidebarRoute>
            </SideBtnWrap>
        </SidebarWrapper>
    </SidebarContainer>
);

export default Sidebar;
