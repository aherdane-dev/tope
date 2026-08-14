import React from 'react';
import './CruiseLineCarousel.css';

const partners = [
  { name: 'MSC Cruceros', image: `${import.meta.env.BASE_URL}images/slide-sunset.jpg` },
  { name: 'Costa Cruceros', image: `${import.meta.env.BASE_URL}images/mediterranean.jpg` },
  { name: 'Royal Caribbean', image: `${import.meta.env.BASE_URL}images/caribbean.jpg` },
  { name: 'Norwegian Cruise Line', image: `${import.meta.env.BASE_URL}images/northern-europe.jpg` }
];

const CruiseLineCarousel = () => {
  // Duplicate array multiple times for seamless infinite scroll
  const carouselItems = [...partners, ...partners, ...partners, ...partners];

  return (
    <section className="carousel-section">
      <div className="carousel-container">
        <h2 className="carousel-title">Nuestras Navieras Colaboradoras</h2>
        
        <div className="carousel-track-container">
          <div className="carousel-fade carousel-fade-left"></div>
          <div className="carousel-fade carousel-fade-right"></div>
          
          <div className="carousel-track">
            {carouselItems.map((partner, index) => (
              <div key={index} className="carousel-item">
                <div className="partner-card">
                  <img src={partner.image} alt={partner.name} className="partner-image" loading="lazy" />
                  <div className="partner-overlay">
                    <span className="partner-name">{partner.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CruiseLineCarousel;
