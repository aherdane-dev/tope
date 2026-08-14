import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import StatsCounter from '../components/StatsCounter';
import TestimonialSlider from '../components/TestimonialSlider';
import CruiseLineCarousel from '../components/CruiseLineCarousel';
import {
  Users, Shield, Anchor,
  Search, Globe, MessageSquare, Compass, Ship,
  Heart, GraduationCap, User, Briefcase, PartyPopper,
  CheckCircle, Sparkles, Crown, LifeBuoy, Navigation
} from 'lucide-react';
import './Especialistas.css';
import { Helmet } from 'react-helmet-async';

const useScrollAnimation = () => {
  const ref = useRef(null);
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
    const elements = ref.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));
    return () => elements?.forEach((el) => observer.unobserve(el));
  }, []);
  return ref;
};

const Especialistas = () => {
  const sectionRef = useScrollAnimation();

  const expertise = [
    { icon: <Compass size={40} />, title: 'Conocimiento de Primera Mano', desc: 'Hemos navegado personalmente con todas las navieras que recomendamos. Conocemos cada barco, cada restaurante, cada tipo de camarote y cada excursión. No vendemos de catálogo: hablamos desde la experiencia propia.' },
    { icon: <Crown size={40} />, title: 'Asesoramiento Premium', desc: 'Te ayudamos a elegir el barco perfecto según tu perfil: desde cruceros familiares con MSC o Royal Caribbean hasta experiencias ultra-lujo con Explora Journeys u Oceania.' },
    { icon: <Shield size={40} />, title: 'Agencia Oficialmente Autorizada', desc: 'Somos una agencia de viajes oficialmente registrada con Licencia Turística GC-003882, autorizada por la Generalitat de Catalunya. Tu reserva está 100% protegida.' },
    { icon: <Heart size={40} />, title: 'Trato Familiar y Cercano', desc: 'No somos un call center ni un portal masivo. Cada cliente es único y recibe atención directa, personal y dedicada de nuestro equipo de expertos cruceristas.' },
    { icon: <LifeBuoy size={40} />, title: 'Acompañamiento Integral', desc: 'Desde la elección de la ruta y categoría de camarote hasta la preparación del equipaje, check-in online y excursiones en puerto. Te guiamos en cada paso.' },
    { icon: <Sparkles size={40} />, title: 'Ventajas Exclusivas', desc: 'Reservar con nosotros no cuesta más que con la naviera directamente. Además, ofrecemos crédito a bordo, descuentos de grupo y detalles especiales gracias a nuestros acuerdos.' },
  ];

  const specializations = [
    { icon: <GraduationCap size={36} />, title: 'Viajes de Estudiantes', desc: 'Cruceros de fin de curso organizados con itinerarios seguros, tarifas especiales para grupos y coordinación completa.' },
    { icon: <Users size={36} />, title: 'Cruceros Familiares', desc: 'Asesoramiento experto en camarotes familiares y comunicados, programas de niños gratis, clubes infantiles y actividades para todas las edades.' },
    { icon: <Heart size={36} />, title: 'Lunas de Miel', desc: 'Organizamos la luna de miel perfecta en alta mar: detalles románticos a bordo, paquetes de champagne, spa y destinos exóticos.' },
    { icon: <User size={36} />, title: 'Cruceros para Singles', desc: 'Salidas organizadas para viajeros independientes con actividades de integración y eventos exclusivos a bordo.' },
    { icon: <Briefcase size={36} />, title: 'Empresas e Incentivos', desc: 'Viajes de incentivo corporativos, eventos MICE y cruceros temáticos diseñados para equipos y organizaciones.' },
    { icon: <PartyPopper size={36} />, title: 'Despedidas', desc: 'Paquetes festivos para despedidas de soltero y soltera en alta mar. Grupos pequeños y medianos con experiencias únicas.' },
    { icon: <Navigation size={36} />, title: 'Guía Acompañante', desc: 'En salidas seleccionadas, un miembro de nuestro equipo viaja con el grupo para asistir durante toda la travesía y coordinar excursiones.' },
    { icon: <Globe size={36} />, title: 'Destinos Mundiales', desc: 'Mediterráneo, Fiordos Noruegos, Caribe, Alaska, Emiratos Árabes, Sudamérica, Asia, cruceros fluviales y vueltas al mundo.' },
  ];

  const cruiseLines = [
    { name: 'MSC Cruceros', category: 'Contemporáneo & Lujo', desc: 'Experiencia mediterránea con la opción de lujo exclusivo MSC Yacht Club: un yate dentro de un barco. Flota moderna con barcos como el MSC World Europa y MSC Virtuosa.' },
    { name: 'Costa Cruceros', category: 'Contemporáneo', desc: 'Barcos coloridos con gastronomía italiana auténtica, ambiente festivo y asistencia completa en español. Ideal para familias y parejas.' },
    { name: 'Royal Caribbean', category: 'Contemporáneo & Premium', desc: 'Innovación sin límites: parques acuáticos, simuladores de surf, espectáculos tipo Broadway y los barcos más grandes del mundo como el Icon of the Seas.' },
    { name: 'Norwegian Cruise Line', category: 'Premium Freestyle', desc: 'Concepto Freestyle Cruising: libertad total sin turnos de cena ni código de vestimenta estricto. Flexibilidad para disfrutar a tu ritmo.' },
    { name: 'Celebrity Cruises', category: 'Premium', desc: 'Modern Luxury con diseño vanguardista, alta gastronomía y servicio refinado. Barcos elegantes como el Celebrity Beyond.' },
    { name: 'Holland America Line', category: 'Premium', desc: 'Nivel Premium para viajeros que buscan tranquilidad, enriquecimiento cultural y destinos como Alaska, los Fiordos y Asia.' },
    { name: 'Disney Cruise Line', category: 'Familiar', desc: 'La magia Disney en alta mar. Entretenimiento inmersivo, personajes Disney, espectáculos musicales y la mejor experiencia para familias con niños.' },
    { name: 'Oceania Cruises', category: 'Ultra-Premium', desc: 'Gastronomía gourmet de nivel mundial y destinos exclusivos en barcos boutique de tamaño íntimo. La mejor cocina en alta mar.' },
    { name: 'Explora Journeys', category: 'Ultra-Lujo', desc: 'La nueva marca de lujo de MSC Group. Viajes exclusivos con suites océano, gastronomía de autor y destinos selectos.' },
  ];

  const process = [
    { step: '01', icon: <MessageSquare size={32} />, title: 'Cuéntanos Tu Sueño', desc: 'Contacta con nosotros por teléfono, WhatsApp o email y explícanos qué tipo de experiencia buscas: destino, fechas, presupuesto, quién viaja y estilo de viaje.' },
    { step: '02', icon: <Search size={32} />, title: 'Analizamos Todas las Opciones', desc: 'Nuestro equipo de especialistas analiza todas las navieras, barcos e itinerarios disponibles y te presenta las mejores alternativas con información honesta y detallada.' },
    { step: '03', icon: <CheckCircle size={32} />, title: 'Reserva Segura y Garantizada', desc: 'Gestionamos tu reserva con la naviera, te ayudamos con el check-in online, la elección de turno de cena, excursiones y todos los preparativos del viaje.' },
    { step: '04', icon: <Ship size={32} />, title: '¡A Navegar!', desc: 'Disfruta de tu crucero con total tranquilidad sabiendo que nuestro equipo está disponible antes, durante y después del viaje. Atención postventa integral.' },
  ];

  return (
    <div className="especialistas-page" ref={sectionRef}>
      <Helmet>
        <title>Especialistas en Cruceros | Tope Cruceros</title>
        <meta name="description" content="21 años dedicados al mundo de los cruceros. David Damas y su equipo son tu agencia de confianza con conocimiento real de cada barco y naviera." />
      </Helmet>
      <Hero
        title="Especialistas en Cruceros"
        subtitle="Más de 21 años dedicados exclusivamente al mundo de los cruceros. Somos tu agencia de confianza con conocimiento real de cada barco, cada destino y cada naviera."
        backgroundImage={`${import.meta.env.BASE_URL}images/especialistas-hero.jpg`}
        ctaText="Solicitar Asesoramiento"
        ctaLink="/contacto"
      />

      {/* Intro Section */}
      <section className="esp-intro section">
        <div className="container">
          <div className="esp-intro-content animate-on-scroll">
            <div className="esp-intro-badge">
              <Anchor size={24} />
              <span>Licencia Turística GC-003882</span>
            </div>
            <h2 className="esp-intro-title">¿Por Qué Somos Diferentes?</h2>
            <p className="esp-intro-text">
              En Tope Cruceros no somos un portal online más ni un call center que vende paquetes de catálogo. 
              Somos una agencia boutique fundada por <strong>David Damas</strong>, un apasionado crucerista con más de 
              <strong> 21 años de experiencia</strong> navegando con las principales navieras del mundo.
            </p>
            <p className="esp-intro-text">
              Nuestro compromiso es simple: <em>"Estamos para asesorar, no para despachar."</em> 
              Cada recomendación que hacemos está basada en experiencia real a bordo. Hemos dormido en los camarotes, 
              comido en los restaurantes, recorrido los puertos y vivido las excursiones que te sugerimos.
            </p>
            <div className="esp-intro-motto">
              <span className="motto-quotes">"</span>
              Estamos para asesorar, no para despachar
              <span className="motto-quotes">"</span>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Grid */}
      <section className="esp-expertise section bg-navy">
        <div className="container">
          <h2 className="section-title animate-on-scroll">Nuestra Experiencia a Tu Servicio</h2>
          <p className="section-subtitle animate-on-scroll">Lo que nos convierte en tu mejor opción para reservar un crucero</p>
          <div className="expertise-grid">
            {expertise.map((item, index) => (
              <div className="expertise-card glass-card animate-on-scroll" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="expertise-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsCounter />

      {/* Specializations Grid */}
      <section className="esp-specializations section">
        <div className="container">
          <h2 className="section-title animate-on-scroll">Cruceros Para Cada Tipo de Viajero</h2>
          <p className="section-subtitle animate-on-scroll">Organizamos salidas especiales adaptadas a cada colectivo y necesidad</p>
          <div className="specializations-grid">
            {specializations.map((item, index) => (
              <div className="spec-card animate-on-scroll" key={index} style={{ animationDelay: `${index * 0.08}s` }}>
                <div className="spec-icon">{item.icon}</div>
                <div className="spec-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="esp-process section bg-navy">
        <div className="container">
          <h2 className="section-title animate-on-scroll">Cómo Trabajamos</h2>
          <p className="section-subtitle animate-on-scroll">Un proceso sencillo diseñado para que solo te preocupes de disfrutar</p>
          <div className="process-timeline">
            {process.map((item, index) => (
              <div className="process-step animate-on-scroll" key={index} style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="process-number">{item.step}</div>
                <div className="process-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                {index < process.length - 1 && <div className="process-connector" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cruise Lines Detail */}
      <section className="esp-cruiselines section">
        <div className="container">
          <h2 className="section-title animate-on-scroll">Navieras Que Conocemos de Primera Mano</h2>
          <p className="section-subtitle animate-on-scroll">Hemos navegado con cada una de estas compañías. Te asesoramos con conocimiento real.</p>
          <div className="cruiselines-grid">
            {cruiseLines.map((line, index) => (
              <div className="cruiseline-card animate-on-scroll" key={index} style={{ animationDelay: `${index * 0.08}s` }}>
                <div className="cruiseline-header">
                  <Ship size={24} />
                  <div>
                    <h3>{line.name}</h3>
                    <span className="cruiseline-category">{line.category}</span>
                  </div>
                </div>
                <p>{line.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cruise Line Carousel */}
      <CruiseLineCarousel />

      {/* Testimonials */}
      <section className="section bg-navy">
        <div className="container">
          <h2 className="section-title animate-on-scroll">Lo Que Dicen Nuestros Clientes</h2>
          <p className="section-subtitle animate-on-scroll">La confianza de nuestros viajeros es nuestra mejor carta de presentación</p>
          <TestimonialSlider />
        </div>
      </section>

      {/* Final CTA */}
      <section className="esp-final-cta">
        <div className="esp-cta-overlay" />
        <div className="container esp-cta-content">
          <div className="animate-on-scroll">
            <Anchor size={48} className="esp-cta-icon" />
            <h2>¿Listo Para Vivir la Experiencia de un Crucero?</h2>
            <p>Cuéntanos tus preferencias y nuestro equipo de especialistas encontrará el crucero perfecto para ti. Sin compromiso, sin sobrecostes.</p>
            <div className="esp-cta-buttons">
              <Link to="/contacto" className="btn-primary">Solicitar Presupuesto Gratis</Link>
              <a href="https://wa.me/34630893027" target="_blank" rel="noopener noreferrer" className="btn-outline">
                Hablar por WhatsApp
              </a>
            </div>
            <div className="esp-cta-contact">
              <span>📞 +34 930 081 439</span>
              <span>📧 info@topecruceros.com</span>
              <span>📍 Mataró (Barcelona)</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Especialistas;
