import React from 'react';
import { Link } from 'react-router-dom';
import { Ship, Home, ArrowLeft } from 'lucide-react';
import './NotFound.css';
import { Helmet } from 'react-helmet-async';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <Helmet>
        <title>Página no encontrada | Tope Cruceros</title>
      </Helmet>
      <div className="not-found-container">
        <Ship className="not-found-icon" size={80} aria-hidden="true" />
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">¡Barco no encontrado!</h2>
        <p className="not-found-text">
          Parece que esta ruta se ha perdido en alta mar. 
          No te preocupes, te ayudamos a volver a puerto seguro.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary not-found-btn">
            <Home size={18} />
            Volver al Inicio
          </Link>
          <Link to="/contacto" className="btn btn-outline not-found-btn">
            <ArrowLeft size={18} />
            Contactar
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
