import React from 'react';
import { MessageCircle } from 'lucide-react';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
  return (
    <div className="whatsapp-container">
      <a
        href="https://wa.me/34630893027"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-button"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={28} color="white" />
      </a>
      <span className="whatsapp-tooltip">Háblanos por WhatsApp</span>
    </div>
  );
};

export default WhatsAppButton;
