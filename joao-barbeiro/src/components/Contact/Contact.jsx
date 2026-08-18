"use client";
import React, { useEffect, useRef } from 'react';
import './Contact.css';

const Contact = () => {
  const contactRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, { threshold: 0.15 });

    const revealElements = contactRef.current.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleWhatsApp = () => {
    const phone = '5569999776597';
    const message = 'Olá, João! Gostaria de saber mais sobre o seu curso de barbeiro, como funciona e quais são os valores.';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="contact" id="contato" ref={contactRef}>
      <div className="contact-container">
        
        {/* CTA Block */}
        <div className="contact-cta reveal">
          <h2 className="cta-title">QUER COMEÇAR NA BARBEARIA?</h2>
          <p className="cta-text">Fale diretamente com João e saiba como funciona o curso.</p>
          <button className="cta-btn" onClick={handleWhatsApp}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            QUERO SABER MAIS SOBRE O CURSO
          </button>
        </div>

        {/* Location Block */}
        <div className="location-section reveal" style={{transitionDelay: '0.2s'}}>
          <div className="location-header">
            <h3 className="location-title">ONDE NOS ENCONTRAR</h3>
            <p className="location-subtitle">Encontre a barbearia e trace sua rota com facilidade.</p>
          </div>
          
          <div className="location-content">
            <div className="location-map">
              <iframe 
                src="https://maps.google.com/maps?q=Forbici%20Barbearia%20Unidade%202,%20Av.%20Belo%20Horizonte%202615,%20Cacoal%20-%20RO&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '300px' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa Forbici Barbearia Unidade 2"
              ></iframe>
            </div>
            
            <div className="location-info">
              <div className="info-group">
                <div className="info-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div className="info-text">
                  <h4>Forbici Barbearia — Unidade 2</h4>
                  <p>Av. Belo Horizonte, 2615 — Novo Cacoal,<br />Cacoal — RO, 76962-103.</p>
                </div>
              </div>
              
              <div className="info-action">
                <h4>Como chegar</h4>
                <a href="https://www.google.com/maps/search/?api=1&query=Forbici%20Barbearia%20Unidade%202%2C%20Av.%20Belo%20Horizonte%202615%2C%20Cacoal%20RO" target="_blank" rel="noopener noreferrer" className="secondary-btn">
                  ABRIR NO GOOGLE MAPS
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
