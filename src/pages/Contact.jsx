import React, { useState } from 'react';
import Hero from '../components/Hero';
import { 
  Phone, MessageCircle, Mail, MapPin, Clock
} from 'lucide-react';
import './Contact.css';
import { Helmet } from 'react-helmet-async';

const InstagramIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const FacebookIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const YoutubeIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2 A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
);

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Información General',
    message: ''
  });
  
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setStatus({ type: 'success', message: '¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.' });
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Información General',
      message: ''
    });
    setTimeout(() => setStatus({ type: '', message: '' }), 5000);
  };

  return (
    <div className="contact-page">
      <Helmet>
        <title>Contacto | Tope Cruceros</title>
        <meta name="description" content="Contacta con Tope Cruceros en Mataró. Teléfono: +34 930 081 439, WhatsApp: +34 630 89 30 27. Ronda Ramón Turró, 14, 08303 Mataró." />
      </Helmet>
      <Hero 
        title="Contacto"
        subtitle="Estamos aquí para ayudarte a planificar tu próximo crucero"
        backgroundImage={`${import.meta.env.BASE_URL}images/mediterranean.jpg`}
      />

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            
            {/* Left Column - Contact Form */}
            <div className="contact-form-container glass-card">
              <h2>Envíanos un Mensaje</h2>
              {status.message && (
                <div className={`status-message ${status.type}`}>
                  {status.message}
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Nombre</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    placeholder="Tu nombre completo"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleChange}
                      required 
                      placeholder="tu@email.com"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Teléfono</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+34 600 000 000"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Asunto</label>
                  <select 
                    id="subject" 
                    name="subject" 
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="Información General">Información General</option>
                    <option value="Solicitar Presupuesto">Solicitar Presupuesto</option>
                    <option value="Crucero de Grupo">Crucero de Grupo</option>
                    <option value="Otros">Otros</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Mensaje</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleChange}
                    required 
                    placeholder="¿En qué podemos ayudarte?"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  Enviar Mensaje
                </button>
              </form>
            </div>

            {/* Right Column - Contact Info */}
            <div className="contact-info-container">
              <div className="info-card glass-card">
                <div className="info-icon">
                  <Phone size={24} className="gold-icon" />
                </div>
                <div className="info-content">
                  <h4>Línea fija</h4>
                  <p>+34 930 081 439</p>
                </div>
              </div>

              <a href="https://wa.me/34630893027" target="_blank" rel="noopener noreferrer" className="info-card glass-card clickable">
                <div className="info-icon">
                  <MessageCircle size={24} className="gold-icon" />
                </div>
                <div className="info-content">
                  <h4>WhatsApp</h4>
                  <p>+34 630 89 30 27</p>
                </div>
              </a>

              <div className="info-card glass-card">
                <div className="info-icon">
                  <Mail size={24} className="gold-icon" />
                </div>
                <div className="info-content">
                  <h4>Email</h4>
                  <p>info@topecruceros.com</p>
                  <p>mataro@topecruceros.com</p>
                </div>
              </div>

              <div className="info-card glass-card">
                <div className="info-icon">
                  <MapPin size={24} className="gold-icon" />
                </div>
                <div className="info-content">
                  <h4>Dirección</h4>
                  <p>Ronda Ramón Turró, 14</p>
                  <p>08303 Mataró (Barcelona)</p>
                </div>
              </div>

              <div className="info-card glass-card">
                <div className="info-icon">
                  <Clock size={24} className="gold-icon" />
                </div>
                <div className="info-content">
                  <h4>Horario</h4>
                  <p>Lunes a Viernes: 10:00 - 19:00</p>
                  <p>Sábado: 10:00 - 14:00</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="map-section">
        <div className="container">
          <div className="map-container glass-card">
            <iframe 
              src="https://maps.google.com/maps?q=Ronda%20Ram%C3%B3n%20Turr%C3%B3,%2014,%20Matar%C3%B3,%20Barcelona&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="400" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Tope Cruceros Location Map"
            ></iframe>
          </div>
        </div>
      </section>

      <section className="social-section">
        <div className="container">
          <h2 className="section-title">Síguenos en Redes Sociales</h2>
          <div className="social-links-container">
            <a href="https://www.instagram.com/topecruceros/" target="_blank" rel="noopener noreferrer" className="social-link glass-card">
              <InstagramIcon size={32} />
              <span>@topecruceros</span>
            </a>
            <a href="https://www.facebook.com/topecruceros" target="_blank" rel="noopener noreferrer" className="social-link glass-card">
              <FacebookIcon size={32} />
              <span>Tope Cruceros</span>
            </a>
            <a href="https://www.youtube.com/@TopeCruceros" target="_blank" rel="noopener noreferrer" className="social-link glass-card">
              <YoutubeIcon size={32} />
              <span>Tope Cruceros TV</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;
