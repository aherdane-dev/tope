import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, Shield, UserCheck } from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import CruiseLineCarousel from '../components/CruiseLineCarousel';
import CruiseLineLogos from '../components/CruiseLineLogos';
import StatsCounter from '../components/StatsCounter';
import TestimonialSlider from '../components/TestimonialSlider';
import EspecialistasGallery from '../components/EspecialistasGallery';
import Newsletter from '../components/Newsletter';
import './Home.css';
import { Helmet } from 'react-helmet-async';

const Home = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.animate-on-scroll');
    hiddenElements.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const valueProps = [
    {
      icon: Award,
      title: '+21 Años de Experiencia',
      desc: 'David Damas y su equipo llevan más de dos décadas navegando y asesorando a viajeros exigentes.',
    },
    {
      icon: Users,
      title: 'Trato Familiar y Personalizado',
      desc: 'No somos un portal online masivo. Cada cliente recibe atención directa y personal de nuestro equipo.',
    },
    {
      icon: Shield,
      title: 'Agencia Licenciada GC-003882',
      desc: 'Agencia de viajes oficialmente registrada y autorizada por la Generalitat de Catalunya.',
    },
    {
      icon: UserCheck,
      title: 'Guía Acompañante',
      desc: 'En salidas de grupo seleccionadas, un miembro de nuestro equipo te acompaña durante todo el viaje.',
    },
  ];

  const destinations = [
    {
      name: 'Mediterráneo',
      image: `${import.meta.env.BASE_URL}images/mediterranean.jpg`,
      desc: 'Barcelona, Roma, Islas Griegas, Croacia y Turquía',
    },
    {
      name: 'Caribe y Antillas',
      image: `${import.meta.env.BASE_URL}images/caribbean.jpg`,
      desc: 'Bahamas, Cozumel, Jamaica y playas paradisíacas',
    },
    {
      name: 'Fiordos Noruegos',
      image: `${import.meta.env.BASE_URL}images/northern-europe.jpg`,
      desc: 'Bergen, Geiranger, Flåm y las Capitales Bálticas',
    },
  ];

  return (
    <div className="home-page">
      <Helmet>
        <title>Tope Cruceros | Agencia Especialista en Cruceros en Mataró</title>
        <meta name="description" content="Agencia de cruceros en Mataró con más de 21 años de experiencia. Asesoramiento personalizado para Mediterráneo, Caribe, Fiordos y más. Licencia GC-003882." />
      </Helmet>
      <HeroSlider />

      <section className="section-padding bg-navy value-props-section">
        <div className="container">
          <div className="value-props-grid">
            {valueProps.map((prop, index) => (
              <div 
                key={index} 
                className="glass-card value-prop-card animate-on-scroll"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <prop.icon className="value-icon" />
                <h3 className="value-title">{prop.title}</h3>
                <p className="value-desc">{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EspecialistasGallery />

      <section className="section-padding bg-white destinations-section">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2 className="section-title">Explora Nuestros Destinos</h2>
            <p className="section-subtitle">Desde el Mediterráneo hasta los Fiordos Noruegos, te ayudamos a encontrar la ruta perfecta</p>
          </div>
          
          <div className="destinations-grid">
            {destinations.map((dest, index) => (
              <Link 
                to="/cruceros" 
                key={index} 
                className="destination-card animate-on-scroll"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="destination-image" style={{ backgroundImage: `url(${dest.image})` }}>
                  <div className="destination-overlay">
                    <h3 className="destination-name">{dest.name}</h3>
                    <p className="destination-desc">{dest.desc}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CruiseLineLogos />

      <div className="animate-on-scroll">
        <CruiseLineCarousel />
      </div>

      <div className="stats-wrapper animate-on-scroll">
        <StatsCounter />
      </div>

      <section className="section-padding bg-white testimonial-section animate-on-scroll">
        <div className="container">
          <TestimonialSlider />
        </div>
      </section>

      <Newsletter />
    </div>
  );
};

export default Home;
