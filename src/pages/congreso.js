import React from 'react';
import { Redirect } from 'react-router-dom';
import Congreso from '../components/Congreso';
import Footer from '../components/Footer/Index';
import { congresoVisible } from '../data/congreso';

// Outside the dates in src/data/congreso.js ("mostrar"), /congreso goes to the homepage
const CongresoPage = () => (congresoVisible() ? (
    <>
        <Congreso />
        <Footer />
    </>
) : <Redirect to="/" />);

export default CongresoPage;
