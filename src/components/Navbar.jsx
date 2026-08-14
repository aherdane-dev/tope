import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Especialistas', path: '/especialistas-en-cruceros' },
    { name: 'Cruceros', path: '/cruceros' },
    { name: 'Servicios', path: '/servicios' },
    { name: 'Sobre Nosotros', path: '/sobre-nosotros' },
    { name: 'Contacto', path: '/contacto' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Tope Cruceros Logo" className="logo-image" />
        </Link>

        <button className="hamburger" onClick={toggleMobileMenu} aria-label="Abrir menú de navegación" aria-expanded={mobileMenuOpen}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <ul className={`nav-links ${mobileMenuOpen ? 'active mobile-menu' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMobileMenu}
                end={link.path === '/'}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
          <li>
            <Link to="/contacto" className="nav-cta" onClick={closeMobileMenu}>
              Reserva Ahora
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
