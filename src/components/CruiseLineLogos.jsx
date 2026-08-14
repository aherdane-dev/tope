import React from 'react';
import { Ship } from 'lucide-react';
import './CruiseLineLogos.css';

const logos = [
  { name: 'MSC Cruceros', category: 'Contemporáneo & Lujo' },
  { name: 'Royal Caribbean', category: 'Contemporáneo & Premium' },
  { name: 'Costa Cruceros', category: 'Contemporáneo' },
  { name: 'Norwegian Cruise Line', category: 'Premium Freestyle' },
  { name: 'Celebrity Cruises', category: 'Premium' }
];

const CruiseLineLogos = () => {
  return (
    <section className="logos-section section-padding">
      <div className="container">
        <div className="logos-header animate-on-scroll">
          <h2 className="section-title">Navieras Colaboradoras</h2>
          <p className="section-subtitle">Trabajamos con las mejores compañías de cruceros del mundo para ofrecerte la experiencia perfecta.</p>
        </div>
        
        <div className="logos-grid">
          {logos.map((logo, index) => (
            <div 
              key={index} 
              className="logo-item animate-on-scroll"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="logo-icon-wrapper">
                <Ship size={32} />
              </div>
              <span className="logo-name">{logo.name}</span>
              <span className="logo-category">{logo.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CruiseLineLogos;
