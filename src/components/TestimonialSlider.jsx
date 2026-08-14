import React, { useState, useEffect, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import './TestimonialSlider.css';

const testimonials = [
  {
    id: 1,
    text: 'Gracias a David y su equipo, nuestro primer crucero fue una experiencia inolvidable. Su asesoramiento sobre el camarote y las excursiones marcó la diferencia.',
    author: 'María G.',
    location: 'Barcelona',
    rating: 5
  },
  {
    id: 2,
    text: 'Organizaron nuestro viaje de fin de curso y fue perfecto. Todo salió según lo planeado y los estudiantes disfrutaron muchísimo.',
    author: 'Carlos P.',
    location: 'Mataró',
    rating: 5
  },
  {
    id: 3,
    text: 'Llevamos 5 años reservando con Tope Cruceros. Su trato personalizado y conocimiento de los barcos no tiene comparación.',
    author: 'Ana y Jordi',
    location: 'Girona',
    rating: 5
  },
  {
    id: 4,
    text: 'Nuestra luna de miel en crucero fue mágica gracias a los detalles que preparó el equipo. Champagne, flores... ¡todo perfecto!',
    author: 'Laura y Marc',
    location: 'Tarragona',
    rating: 5
  }
];

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const goToSlide = (index) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <h2 className="testimonials-title">Lo que dicen nuestros clientes</h2>
        
        <div className="slider-wrapper">
          <button className="slider-arrow slider-arrow-prev" onClick={prevSlide} aria-label="Anterior testimonio">
            <ChevronLeft size={24} />
          </button>
          
          <div className="slider-card-container">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id}
                className={`testimonial-card ${index === currentIndex ? 'active' : ''} ${isAnimating && index === currentIndex ? 'animating' : ''}`}
                style={{ opacity: index === currentIndex ? 1 : 0, pointerEvents: index === currentIndex ? 'auto' : 'none' }}
              >
                <Quote className="quote-icon" size={64} />
                
                <div className="stars-container">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="star-icon" fill="#d4a853" color="#d4a853" />
                  ))}
                </div>
                
                <p className="testimonial-text">"{testimonial.text}"</p>
                
                <div className="testimonial-author">
                  <span className="author-name">{testimonial.author}</span>
                  <span className="author-location">, {testimonial.location}</span>
                </div>
              </div>
            ))}
          </div>
          
          <button className="slider-arrow slider-arrow-next" onClick={nextSlide} aria-label="Siguiente testimonio">
            <ChevronRight size={24} />
          </button>
        </div>
        
        <div className="slider-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`slider-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Ir al testimonio ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
