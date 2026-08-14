import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './CookieConsent.css';

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Small delay so page loads first
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem('cookie-consent', 'rejected');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <div className="cookie-content">
        <p>
          🍪 Utilizamos cookies para mejorar tu experiencia en nuestra web. 
          Consulta nuestra <Link to="/cookies">Política de Cookies</Link> para más información.
        </p>
        <div className="cookie-actions">
          <button className="cookie-btn cookie-accept" onClick={handleAccept}>
            Aceptar
          </button>
          <button className="cookie-btn cookie-reject" onClick={handleReject}>
            Rechazar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
