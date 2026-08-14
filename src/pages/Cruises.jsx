import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Users, Heart, User, Briefcase, PartyPopper } from 'lucide-react';
import Hero from '../components/Hero';
import './Cruises.css';
import { Helmet } from 'react-helmet-async';

const destinations = [
  {
    name: 'Mediterráneo Occidental y Oriental',
    image: `${import.meta.env.BASE_URL}images/mediterranean.jpg`,
    desc: 'Rutas saliendo de Barcelona o Valencia navegando por Roma, Florencia, Islas Griegas (Mykonos, Santorini), Croacia y Turquía.',
    highlights: ['Barcelona', 'Roma', 'Santorini', 'Croacia']
  },
  {
    name: 'Fiordos Noruegos y Norte de Europa',
    image: `${import.meta.env.BASE_URL}images/northern-europe.jpg`,
    desc: 'Impresionantes paisajes naturales navegando entre Bergen, Geiranger, Stavanger, Flåm y Capitales Bálticas.',
    highlights: ['Bergen', 'Geiranger', 'Copenhague', 'Estocolmo']
  },
  {
    name: 'Caribe y Antillas',
    image: `${import.meta.env.BASE_URL}images/caribbean.jpg`,
    desc: 'Playas caribeñas, Bahamas, Cozumel, Jamaica y escalas privadas como Ocean Cay o Perfect Day at CocoCay.',
    highlights: ['Bahamas', 'Cozumel', 'Jamaica', 'CocoCay']
  },
  {
    name: 'Grandes Viajes y Vueltas al Mundo',
    image: `${import.meta.env.BASE_URL}images/about-cruise.jpg`,
    desc: 'Cruceros trasatlánticos y rutas de más de 100 días recorriendo los 5 continentes.',
    highlights: ['Trasatlántico', '5 Continentes', '+100 Días']
  }
];

const groupTypes = [
  { icon: GraduationCap, title: 'Estudiantes y Fin de Curso', desc: 'Viajes de fin de grado organizados con itinerarios seguros y tarifas especiales para grupos.' },
  { icon: Users, title: 'Familias', desc: 'Asesoramiento en camarotes familiares, niños gratis y clubes infantiles.' },
  { icon: Heart, title: 'Novios y Luna de Miel', desc: 'Detalles románticos a bordo, paquetes de champagne y itinerarios exóticos.' },
  { icon: User, title: 'Singles y Solteros', desc: 'Salidas organizadas para viajeros independientes con actividades de integración.' },
  { icon: Briefcase, title: 'Empresas e Incentivos', desc: 'Viajes de incentivo corporativos y cruceros temáticos para equipos.' },
  { icon: PartyPopper, title: 'Despedidas de Soltero/a', desc: 'Paquetes festivos para grupos pequeños y medianos.' }
];

const cruiseLines = [
  { name: 'MSC Cruceros', desc: 'Experiencia mediterránea con opción de lujo exclusivo MSC Yacht Club.' },
  { name: 'Costa Cruceros', desc: 'Barcos coloridos con gastronomía y ambiente italiano en español.' },
  { name: 'Royal Caribbean', desc: 'Innovación con atracciones tecnológicas y espectáculos tipo Broadway.' },
  { name: 'Norwegian Cruise Line', desc: 'Concepto Freestyle Cruising: sin turnos de cena ni código de vestimenta.' },
  { name: 'Celebrity Cruises', desc: 'Modern Luxury con diseño vanguardista y alta gastronomía.' },
  { name: 'Holland America Line', desc: 'Nivel Premium para viajeros que buscan tranquilidad y destinos como Alaska.' },
  { name: 'Disney Cruise Line', desc: 'La magia Disney en alta mar, perfecta para familias.' },
  { name: 'Oceania Cruises', desc: 'Gastronomía gourmet y destinos exclusivos en barcos boutique.' }
];

const Cruises = () => {
  return (
    <div className="cruises-page">
      <Helmet>
        <title>Cruceros | Tope Cruceros</title>
        <meta name="description" content="Descubre cruceros por el Mediterráneo, Caribe, Fiordos Noruegos y más. MSC, Costa, Royal Caribbean, Norwegian. Asesoramiento experto en Mataró." />
      </Helmet>
      <Hero 
        title="Nuestros Cruceros"
        subtitle="Descubre los mejores destinos y navieras del mundo con el asesoramiento experto de Tope Cruceros"
        backgroundImage={`${import.meta.env.BASE_URL}images/hero-cruise.jpg`}
      />

      <section className="destinations-section">
        <h2 className="destinations-title">Destinos de Crucero</h2>
        <div className="destinations-grid">
          {destinations.map((dest, index) => (
            <div key={index} className="destination-card">
              <img src={dest.image} alt={dest.name} className="destination-image" loading="lazy" />
              <div className="destination-overlay">
                <h3 className="destination-name">{dest.name}</h3>
                <p className="destination-desc">{dest.desc}</p>
                <div className="destination-highlights">
                  {dest.highlights.map((highlight, idx) => (
                    <span key={idx} className="highlight-tag">{highlight}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="group-travel-section">
        <h2 className="group-title">Cruceros de Grupo</h2>
        <p className="group-subtitle">Organizamos salidas especiales para todo tipo de colectivos</p>
        <div className="group-grid">
          {groupTypes.map((group, index) => {
            const Icon = group.icon;
            return (
              <div key={index} className="group-card">
                <Icon size={48} className="group-icon" strokeWidth={1.5} />
                <h3 className="group-card-title">{group.title}</h3>
                <p className="group-card-desc">{group.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="cruise-lines-section">
        <h2 className="cruise-lines-title">Navieras Colaboradoras</h2>
        <div className="cruise-lines-grid">
          {cruiseLines.map((line, index) => (
            <div key={index} className="cruise-line-card">
              <h3 className="cruise-line-name">{line.name}</h3>
              <p className="cruise-line-desc">{line.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-banner">
        <h2 className="cta-text">¿No sabes qué crucero elegir? ¡Déjanos asesorarte!</h2>
        <p className="cta-subtext">Cuéntanos tus preferencias y encontraremos el crucero perfecto para ti</p>
        <div className="cta-buttons">
          <Link to="/contacto" className="cta-btn cta-btn-primary">Solicitar Presupuesto</Link>
          <a href="https://wa.me/34630893027" target="_blank" rel="noopener noreferrer" className="cta-btn cta-btn-secondary">
            Hablar por WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

export default Cruises;
