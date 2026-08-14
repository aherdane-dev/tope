import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './HeroSlider.css';

const slides = [
  {
    image: `${import.meta.env.BASE_URL}images/slide-sunset.jpg`,
    cruiseLine: 'Tope Cruceros',
    title: 'Tu Agencia Especialista en Cruceros',
    subtitle: 'Más de 21 años de experiencia asesorándote para encontrar el crucero perfecto.',
  },
  {
    image: `${import.meta.env.BASE_URL}images/slide-aerial.jpg`,
    cruiseLine: 'Descubre el Mundo por Mar',
    title: 'Viajes Inolvidables',
    subtitle: 'Navega por los rincones más hermosos del mundo con la mejor compañía.',
  },
  {
    image: `${import.meta.env.BASE_URL}images/mediterranean.jpg`,
    cruiseLine: 'Mediterráneo',
    title: 'Cultura, Sol y Gastronomía',
    subtitle: 'Italia, Grecia, Croacia y España. El crucero perfecto por las joyas del sur de Europa.',
  },
  {
    image: `${import.meta.env.BASE_URL}images/slide-glacier.jpg`,
    cruiseLine: 'Aventuras Únicas',
    title: 'Destinos Tropicales',
    subtitle: 'Descubre paraísos naturales y playas de ensueño en los rincones más bellos del planeta.',
  },
  {
    image: `${import.meta.env.BASE_URL}images/slide-night.jpg`,
    cruiseLine: 'Escapadas Románticas',
    title: 'Atardeceres en Alta Mar',
    subtitle: 'Momentos mágicos bajo cielos dorados con la persona que más quieres.',
  }
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((index) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 700);
  }, [isTransitioning]);

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="hero-slider">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="hero-slide-overlay" />
        </div>
      ))}

      <div className="hero-slider-content">
        <span className="hero-slider-badge">{slides[current].cruiseLine}</span>
        <h1 className="hero-slider-title">{slides[current].title}</h1>
        <div className="hero-slider-line" />
        <p className="hero-slider-subtitle">{slides[current].subtitle}</p>
        <div className="hero-slider-ctas">
          <Link to="/cruceros" className="btn-primary">Descubre Cruceros</Link>
          <a href="https://wa.me/34630893027" target="_blank" rel="noopener noreferrer" className="btn-outline-light">
            WhatsApp
          </a>
        </div>
        <div className="hero-slider-contact">
          <a href="tel:+34930081439"><span>📞 +34 930 081 439</span></a>
          <a href="mailto:info@topecruceros.com"><span>✉️ info@topecruceros.com</span></a>
        </div>
      </div>

      <button className="slider-arrow slider-prev" onClick={prev} aria-label="Anterior">
        <ChevronLeft size={32} />
      </button>
      <button className="slider-arrow slider-next" onClick={next} aria-label="Siguiente">
        <ChevronRight size={32} />
      </button>

      <div className="slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`slider-dot ${index === current ? 'active' : ''}`}
            onClick={() => goTo(index)}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
