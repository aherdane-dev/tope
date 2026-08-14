import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  MessageCircle, 
  Mail, 
  MapPin, 
  Send 
} from 'lucide-react';
import './Footer.css';

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const FacebookIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const YoutubeIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
);

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          
          {/* Column 1 - Brand */}
          <div className="footer-col brand-col">
            <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Tope Cruceros Logo" className="footer-logo-img" />
            <p className="footer-tagline">Estamos para asesorar, no para despachar</p>
            <p className="footer-license">Licencia Turística GC-003882</p>
            
            <div className="social-links">
              <a href="https://www.instagram.com/topecruceros/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon size={20} />
              </a>
              <a href="https://www.facebook.com/topecruceros" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FacebookIcon size={20} />
              </a>
              <a href="https://www.youtube.com/@TopeCruceros" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <YoutubeIcon size={20} />
              </a>
            </div>
          </div>

          {/* Column 2 - Enlaces Rápidos */}
          <div className="footer-col links-col">
            <h3 className="footer-heading">Enlaces Rápidos</h3>
            <ul className="footer-links">
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/sobre-nosotros">Sobre Nosotros</Link></li>
              <li><Link to="/cruceros">Cruceros</Link></li>
              <li><Link to="/servicios">Servicios</Link></li>
              <li><Link to="/especialistas-en-cruceros">Especialistas</Link></li>
              <li><Link to="/contacto">Contacto</Link></li>
            </ul>
          </div>

          {/* Column 3 - Contacto */}
          <div className="footer-col contact-col">
            <h3 className="footer-heading">Contacto</h3>
            <ul className="contact-info">
              <li>
                <Phone size={18} />
                <a href="tel:+34930081439">+34 930 081 439</a>
              </li>
              <li>
                <MessageCircle size={18} />
                <a href="https://wa.me/34630893027" target="_blank" rel="noopener noreferrer">+34 630 89 30 27</a>
              </li>
              <li>
                <Mail size={18} />
                <a href="mailto:info@topecruceros.com">info@topecruceros.com</a>
              </li>
              <li className="address-item">
                <MapPin size={18} />
                <span>Ronda Ramón Turró, 14, 08303 Mataró (Barcelona)</span>
              </li>
            </ul>
          </div>

          {/* Column 4 - Newsletter */}
          <div className="footer-col newsletter-col">
            <h3 className="footer-heading">Recibe las mejores ofertas</h3>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <div className="input-group">
                <input 
                  type="email" 
                  placeholder="Tu correo electrónico" 
                  required 
                  aria-label="Correo electrónico para newsletter"
                />
                <button type="submit" aria-label="Suscribirse">
                  <Send size={18} />
                </button>
              </div>
              <p className="newsletter-note">Sin spam, solo las mejores ofertas</p>
            </form>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="copyright">
            &copy; {new Date().getFullYear()} Tope Cruceros / Crucerista VIP. Todos los derechos reservados.
          </p>
          <div className="legal-links">
            <Link to="/aviso-legal">Aviso Legal</Link>
            <Link to="/privacidad">Política de Privacidad</Link>
            <Link to="/cookies">Política de Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
