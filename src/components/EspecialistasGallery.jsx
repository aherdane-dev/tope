import React from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import './EspecialistasGallery.css';

const galleryItems = [
  {
    id: 1,
    image: `${import.meta.env.BASE_URL}images/slide-sunset.jpg`,
    brand: 'MSC',
    logoPosition: 'bottom-right'
  },
  {
    id: 2,
    image: `${import.meta.env.BASE_URL}images/mediterranean.jpg`,
    brand: 'Costa',
    logoPosition: 'top-left'
  },
  {
    id: 3,
    image: `${import.meta.env.BASE_URL}images/slide-sunset.jpg`,
    brand: 'MSC',
    logoPosition: 'bottom-right'
  },
  {
    id: 4,
    image: `${import.meta.env.BASE_URL}images/northern-europe.jpg`,
    brand: 'Norwegian',
    logoPosition: 'bottom-right'
  },
  {
    id: 5,
    image: `${import.meta.env.BASE_URL}images/slide-aerial.jpg`,
    brand: 'Tope Cruceros',
    logoPosition: 'top-right'
  },
  {
    id: 6,
    image: `${import.meta.env.BASE_URL}images/slide-night.jpg`,
    brand: 'Tope Cruceros',
    logoPosition: 'top-left'
  },
  {
    id: 7,
    image: `${import.meta.env.BASE_URL}images/slide-glacier.jpg`,
    brand: 'Royal Caribbean',
    logoPosition: 'top-right'
  },
  {
    id: 8,
    image: `${import.meta.env.BASE_URL}images/caribbean.jpg`,
    brand: 'Royal Caribbean',
    logoPosition: 'top-right'
  }
];

const EspecialistasGallery = () => {
  return (
    <section className="especialistas-section">
      <div className="especialistas-header">
        <h2 className="section-title">Especialistas en Cruceros</h2>
        <div className="title-underline"></div>
      </div>
      
      <div className="especialistas-grid">
        {galleryItems.map((item) => (
          <div key={item.id} className="gallery-card">
            <div 
              className="gallery-bg" 
              style={{ backgroundImage: `url(${item.image})` }}
            ></div>
            <div className="gallery-overlay">
              
              {/* Brand Logo Placeholder (To match old site feel) */}
              <div className={`gallery-brand ${item.logoPosition}`}>
                {item.brand === 'Tope Cruceros' ? (
                  <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Tope Cruceros" className="gallery-tope-logo" />
                ) : (
                  <div className={`brand-badge badge-${item.brand.toLowerCase().replace(' ', '-')}`}>
                    {item.brand}
                  </div>
                )}
              </div>

              {/* Contact Info Overlay */}
              <div className="gallery-contact contact-left">
                {item.brand !== 'Tope Cruceros' && (
                  <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Tope Cruceros" className="gallery-tope-logo-small" />
                )}
                <h4>Información y reservas:</h4>
                <div className="contact-line">
                  <MessageCircle size={16} className="text-green" />
                  <span>Tel. +34 930 081 439</span>
                </div>
                <div className="contact-line">
                  <Mail size={16} />
                  <span>info@topecruceros.com</span>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EspecialistasGallery;
