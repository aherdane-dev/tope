import React, { useState } from 'react';
import { Anchor, CheckCircle2 } from 'lucide-react';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      
      // Reset after 3 seconds
      setTimeout(() => {
        setStatus('idle');
      }, 3000);
    }, 1000);
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-wave-bg"></div>
      <div className="newsletter-container">
        <div className="newsletter-icon-wrapper">
          <Anchor size={40} className="newsletter-icon" />
        </div>
        
        <h2 className="newsletter-title">No te pierdas las mejores ofertas</h2>
        <p className="newsletter-desc">
          Suscríbete a nuestro boletín y recibe ofertas exclusivas de cruceros directamente en tu correo.
        </p>
        
        <div className="newsletter-form-wrapper">
          {status === 'success' ? (
            <div className="newsletter-success">
              <CheckCircle2 size={24} color="#10b981" />
              <span>¡Gracias por suscribirte! Revisa tu correo pronto.</span>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                className="newsletter-input"
                placeholder="Tu correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={status === 'loading'}
              />
              <button 
                type="submit" 
                className={`newsletter-btn ${status === 'loading' ? 'loading' : ''}`}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Enviando...' : 'Suscribirse'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
