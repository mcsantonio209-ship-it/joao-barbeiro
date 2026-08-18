"use client";
import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('section').forEach(section => {
      observer.observe(section);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#" className="logo">
          <span className="logo-highlight">JOÃO</span> BARBEIRO
        </a>

        {/* Desktop Menu */}
        <nav className="nav-links desktop-only" translate="no">
          <a href="#inicio" className={`nav-link ${activeSection === 'inicio' ? 'active' : ''}`}>Início</a>
          <a href="#curso" className={`nav-link ${activeSection === 'curso' ? 'active' : ''}`}>Curso</a>
          <a href="#contato" className={`nav-link ${activeSection === 'contato' ? 'active' : ''}`}>Contato</a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className={`mobile-menu-btn ${menuOpen ? 'open' : ''}`} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links" translate="no">
          <a href="#inicio" onClick={() => setMenuOpen(false)}>Início</a>
          <a href="#curso" onClick={() => setMenuOpen(false)}>Curso</a>
          <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
