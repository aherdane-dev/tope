import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import './Hero.css';

const Hero = ({ 
  title, 
  subtitle, 
  backgroundImage, 
  ctaText, 
  ctaLink, 
  overlay = true 
}) => {
  return (
    <div 
      className="hero-section"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {overlay && <div className="hero-overlay"></div>}
      
      <div className="hero-content">
        <h1 className="hero-title">{title}</h1>
        <div className="hero-decorator-line"></div>
        {subtitle && <p className="hero-subtitle">{subtitle}</p>}
        
        {ctaText && ctaLink && (
          <Link to={ctaLink} className="btn-primary hero-cta">
            {ctaText}
          </Link>
        )}
      </div>

      <div className="hero-scroll-indicator">
        <ChevronDown size={32} color="white" />
      </div>
    </div>
  );
};

export default Hero;
