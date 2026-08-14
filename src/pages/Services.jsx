import React, { useState } from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';
import { 
  Search, Users, UserCheck, Map, Plane, Globe, 
  MessageSquare, Compass, Ship, Plus, Minus 
} from 'lucide-react';
import './Services.css';
import { Helmet } from 'react-helmet-async';

const servicesData = [
  {
    icon: Search,
    title: 'Asesoramiento Personalizado',
    desc: 'Te ayudamos a elegir el barco, itinerario, categoría de camarote y paquetes a bordo que mejor se adapten a tu perfil y presupuesto. Nuestro conocimiento de primera mano marca la diferencia.'
  },
  {
    icon: Users,
    title: 'Organización de Grupos',
    desc: 'Gestionamos todos los detalles de salidas de grupo: estudiantes, familias, parejas, singles, empresas y despedidas. Tarifas especiales y coordinación integral.'
  },
  {
    icon: UserCheck,
    title: 'Guía Acompañante',
    desc: 'En salidas seleccionadas, un miembro de nuestro equipo viaja con el grupo para asistirte durante toda la travesía y en cada excursión.'
  },
  {
    icon: Map,
    title: 'Excursiones en Tierra',
    desc: 'Recomendación y reserva de las mejores excursiones en cada puerto de escala, basadas en nuestra experiencia real en cada destino.'
  },
  {
    icon: Plane,
    title: 'Paquetes Pre y Post Crucero',
    desc: 'Organizamos hoteles, vuelos y traslados antes y después del crucero para que solo te preocupes de disfrutar.'
  },
  {
    icon: Globe,
    title: 'Salidas Mundiales',
    desc: 'Reserva cruceros que zarpen desde cualquier puerto del mundo. Mediterráneo, Caribe, Alaska, Fiordos, Asia y más.'
  }
];

const stepsData = [
  {
    icon: MessageSquare,
    title: 'Cuéntanos Tu Sueño',
    desc: 'Contacta con nosotros y explícanos qué tipo de experiencia buscas: destino, fechas, presupuesto y estilo de viaje.'
  },
  {
    icon: Compass,
    title: 'Te Encontramos el Crucero Perfecto',
    desc: 'Nuestro equipo analiza todas las opciones y te presenta las mejores alternativas, con información honesta y detallada.'
  },
  {
    icon: Ship,
    title: '¡A Navegar!',
    desc: 'Gestionamos tu reserva, te preparamos para el viaje y te acompañamos hasta que vuelvas a casa con una sonrisa.'
  }
];

const faqData = [
  {
    question: '¿Qué incluye la tarifa de un crucero?',
    answer: 'La tarifa básica incluye alojamiento, comidas en los restaurantes principales (buffet y comedor), entretenimiento a bordo, acceso a piscinas y zonas comunes. No suelen incluir bebidas alcohólicas, excursiones en tierra, spa, restaurantes de especialidad ni propinas (cuotas de servicio).'
  },
  {
    question: '¿Reservar con Tope Cruceros es más caro que con la naviera directamente?',
    answer: 'No. Nuestros precios son los mismos que los de la naviera. Además, en muchas ocasiones podemos ofrecerte ventajas adicionales como crédito a bordo, descuentos de grupo o detalles especiales gracias a nuestros acuerdos con las compañías.'
  },
  {
    question: '¿Qué documentación necesito para un crucero?',
    answer: 'Para cruceros por el Mediterráneo con ciudadanos de la UE, basta con el DNI o pasaporte en vigor. Para destinos fuera de la UE (Caribe, Alaska, Asia), se necesita pasaporte con al menos 6 meses de validez. Algunos destinos requieren visados específicos que te ayudaremos a gestionar.'
  },
  {
    question: '¿Cuál es la mejor naviera para viajar con niños?',
    answer: 'Depende del perfil familiar. MSC y Royal Caribbean destacan por sus parques acuáticos e instalaciones para niños. Disney Cruise Line ofrece la experiencia más inmersiva para los más pequeños. Costa Cruceros es ideal para familias que buscan un ambiente mediterráneo con asistencia en español.'
  },
  {
    question: '¿Organizáis cruceros con guía acompañante?',
    answer: 'Sí. En salidas de grupo seleccionadas, un miembro de nuestro equipo viaja con el grupo para asistir a los viajeros durante toda la travesía, resolver dudas, coordinar excursiones y garantizar que todo salga perfecto.'
  }
];

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`faq-item ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
      <div className="faq-question">
        <h3>{question}</h3>
        <div className="faq-icon-wrapper">
          {isOpen ? <Minus className="faq-icon" size={20} /> : <Plus className="faq-icon" size={20} />}
        </div>
      </div>
      <div className="faq-answer">
        <p>{answer}</p>
      </div>
    </div>
  );
};

export const Services = () => {
  return (
    <div className="services-page">
      <Helmet>
        <title>Servicios | Tope Cruceros</title>
        <meta name="description" content="Asesoramiento personalizado, organización de grupos, guía acompañante, excursiones en tierra y paquetes pre/post crucero. Agencia en Mataró." />
      </Helmet>
      <Hero 
        title="Nuestros Servicios"
        subtitle="Asesoramiento experto y personalizado para cada tipo de viajero"
        backgroundImage={`${import.meta.env.BASE_URL}images/services-hero.jpg`}
      />

      <section className="services-grid-section">
        <div className="container">
          <h2 className="section-title">Lo Que Hacemos Por Ti</h2>
          <div className="services-grid">
            {servicesData.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="glass-card service-card">
                  <div className="service-icon-container">
                    <Icon size={48} className="gold-icon" strokeWidth={1.5} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="how-it-works-section">
        <div className="container">
          <h2 className="section-title">Cómo Funciona</h2>
          <div className="steps-container">
            {stepsData.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="step-card">
                  <div className="step-number-wrapper">
                    <div className="step-number">{index + 1}</div>
                    {index < stepsData.length - 1 && <div className="step-connector"></div>}
                  </div>
                  <div className="step-icon-container">
                    <Icon size={40} className="gold-icon" strokeWidth={1.5} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Preguntas Frecuentes</h2>
          <div className="faq-container">
            {faqData.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner-section">
        <div className="container">
          <div className="cta-banner glass-card">
            <h2>¿Tienes más preguntas? Estamos aquí para ayudarte</h2>
            <div className="cta-buttons">
              <Link to="/contacto" className="btn btn-primary">Contáctanos</Link>
              <a href="https://wa.me/34630893027" target="_blank" rel="noopener noreferrer" className="btn btn-secondary whatsapp-btn">
                <MessageSquare size={20} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
