import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Compass, Handshake } from 'lucide-react';
import Hero from '../components/Hero';
import './About.css';
import { Helmet } from 'react-helmet-async';

const About = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  const timelineData = [
    { year: '2003', text: 'Primeros pasos como asesores de cruceros' },
    { year: '2008', text: 'Creación de Crucerista VIP' },
    { year: '2015', text: 'Expansión y nuevas colaboraciones con navieras internacionales' },
    { year: '2020', text: 'Lanzamiento de Tope Cruceros como marca principal' },
    { year: '2024', text: 'Más de 5000 viajeros satisfechos y creciendo' }
  ];

  const philosophyData = [
    { icon: Heart, title: 'Trato Familiar', desc: 'No somos un call center ni un portal masivo. Cada cliente es único y recibe la atención que merece, con tiempo y dedicación.' },
    { icon: Compass, title: 'Experiencia Real', desc: 'Hemos navegado en los barcos que te recomendamos. No vendemos de catálogo: hablamos desde la experiencia propia.' },
    { icon: Handshake, title: 'Sin Sobrecostes', desc: 'Reservar con nosotros no cuesta más que hacerlo directamente con la naviera. Además, ofrecemos ventajas exclusivas y atención postventa integral.' }
  ];

  return (
    <div className="about-page">
      <Helmet>
        <title>Sobre Nosotros | Tope Cruceros</title>
        <meta name="description" content="Conoce a David Damas y el equipo de Tope Cruceros. Más de 21 años de experiencia en cruceros, fundada en Mataró, Barcelona." />
      </Helmet>
      <Hero 
        title="Sobre Nosotros"
        subtitle="Apasionados por los cruceros desde hace más de 21 años"
        backgroundImage={`${import.meta.env.BASE_URL}images/about-cruise.jpg`}
      />

      <section className="founder-section section-padding">
        <div className="container founder-grid">
          <div className="founder-image-container animate-on-scroll fade-in-left">
            <div className="founder-image-wrapper">
              <img src={`${import.meta.env.BASE_URL}images/david-damas.jpg`} alt="David Damas - Fundador de Tope Cruceros" className="founder-image" loading="lazy" />
            </div>
            <div className="gold-border-decor"></div>
          </div>
          <div className="founder-content animate-on-scroll fade-in-right">
            <h4 className="subtitle-gold">Nuestro Fundador</h4>
            <h2 className="section-title">David Damas</h2>
            <p>
              Tope Cruceros nació de una pasión genuina por el mundo de los cruceros. Tras años de estudio del mercado naviero y como viajero experimentado, David Damas decidió crear una agencia diferente: una que priorizara el asesoramiento real y personalizado frente a la venta automatizada de los grandes portales online.
            </p>
            <p>
              Con más de 21 años de experiencia en el sector, David ha navegado con las principales navieras del mundo y conoce de primera mano cada barco, cada restaurante, cada tipo de camarote y cada excursión. Este conocimiento directo es lo que marca la diferencia para nuestros clientes.
            </p>
            <div className="license-badge">
              Licencia Turística GC-003882 - Agencia Autorizada por la Generalitat de Catalunya
            </div>
          </div>
        </div>
      </section>

      <section className="philosophy-section section-padding bg-light">
        <div className="container">
          <div className="text-center animate-on-scroll fade-in-up">
            <h4 className="subtitle-gold">Nuestros Valores</h4>
            <h2 className="section-title">Nuestra Filosofía</h2>
          </div>
          <div className="philosophy-grid">
            {philosophyData.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="philosophy-card glass-card animate-on-scroll fade-in-up" style={{ transitionDelay: `${index * 150}ms` }}>
                  <div className="icon-wrapper">
                    <Icon size={40} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="timeline-section section-padding">
        <div className="container">
          <div className="text-center animate-on-scroll fade-in-up">
            <h4 className="subtitle-gold">Nuestra Historia</h4>
            <h2 className="section-title">Una Travesía de 21 Años</h2>
          </div>
          <div className="timeline">
            {timelineData.map((item, index) => (
              <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'} animate-on-scroll ${index % 2 === 0 ? 'fade-in-left' : 'fade-in-right'}`}>
                <div className="timeline-content">
                  <div className="timeline-year">{item.year}</div>
                  <p className="timeline-text">{item.text}</p>
                </div>
                <div className="timeline-dot"></div>
              </div>
            ))}
            <div className="timeline-line"></div>
          </div>
        </div>
      </section>

      <section className="cta-banner animate-on-scroll fade-in">
        <div className="cta-content">
          <h2>¿Listo para vivir la experiencia de un crucero?</h2>
          <Link to="/contacto" className="btn-primary">Contáctanos</Link>
        </div>
      </section>
    </div>
  );
};

export default About;
