"use client";
import React, { useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const handleWhatsApp = () => {
    const phone = '5569999776597';
    const message = 'Olá, João! Gostaria de saber os horários disponíveis para agendar meu corte.';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="hero" id="inicio">
      <div className="hero-bg-image"></div>
      <div className="hero-bg-overlay"></div>

      <div className="hero-container">
        
        {/* Top Text Content */}
        <div className="hero-content">
          <div className="hero-badge animate-2">
            <span className="dot"></span>
            JOÃO BARBEIRO
          </div>
          
          <h1 className="hero-title animate-3">
            SEU PRÓXIMO CORTE<br />
            COMEÇA <span className="highlight">AQUI.</span>
          </h1>
          
          <p className="hero-subtitle animate-4">
            Estilo, cuidado e atenção em cada detalhe.<br/>
            Agende seu horário com João.
          </p>
        </div>

        {/* Center João Image */}
        <div className="hero-visual animate-5">
          <img 
            src="/assets/joao.webp" 
            alt="João Barbeiro" 
            className="joao-image"
          />
          <div className="chair-base"></div>
        </div>

        {/* Bottom Actions Container - Perfectly Centered and Stacked */}
        <div className="hero-actions animate-6">
          <button className="primary-btn" onClick={handleWhatsApp}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            AGENDAR SEU HORÁRIO
          </button>
          
          <a href="#curso" className="course-link">
            SAIBA MAIS SOBRE O CURSO <span className="arrow">&rsaquo;</span>
          </a>

          {/* Scroll Indicator */}
          <div className="scroll-indicator animate-7">
            <div className="mouse-icon">
              <div className="wheel"></div>
            </div>
            <svg className="scroll-arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
