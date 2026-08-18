"use client";
import React, { useEffect, useRef } from 'react';
import './Course.css';

const Course = () => {
  const courseRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, { threshold: 0.15 });

    const revealElements = courseRef.current.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleCourseWhatsApp = () => {
    const phone = '5569999776597';
    const message = 'Olá, João! Gostaria de saber mais sobre o seu curso de barbeiro, como funciona e quais são os valores.';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleTrainingWhatsApp = () => {
    const phone = '5569999776597';
    const message = 'Olá, João! Gostaria de saber mais sobre o treinamento para barbearias, como funciona e quais são os valores.';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="course" id="curso" ref={courseRef}>
      <div className="course-container">
        
        {/* Header */}
        <div className="course-header reveal">
          <div className="course-badge">
            <span className="dot"></span> CURSO DE BARBEARIA
          </div>
          <h2 className="course-title">
            APRENDA BARBEARIA<br />
            <span className="highlight">DO ZERO.</span>
          </h2>
          <p className="course-subtitle">
            Aprenda os fundamentos da barbearia diretamente com João e desenvolva as habilidades necessárias para começar a realizar seus próprios cortes com mais técnica, segurança e confiança.
          </p>
          <button className="primary-btn course-main-btn" onClick={handleCourseWhatsApp}>
            SAIBA MAIS SOBRE O CURSO
          </button>
        </div>

        {/* Topics */}
        <div className="course-topics">
          <div className="topic-item reveal" style={{transitionDelay: '0.1s'}}>
            <h3 className="topic-title"><span className="topic-num">01</span> Técnicas de corte</h3>
            <p className="topic-text">Aprenda os fundamentos necessários para realizar cortes com mais precisão e entender melhor cada etapa do processo.</p>
          </div>
          <div className="topic-item reveal" style={{transitionDelay: '0.2s'}}>
            <h3 className="topic-title"><span className="topic-num">02</span> Uso das ferramentas</h3>
            <p className="topic-text">Conheça máquinas, tesouras e equipamentos essenciais e aprenda a utilizá-los de forma correta durante o atendimento.</p>
          </div>
          <div className="topic-item reveal" style={{transitionDelay: '0.3s'}}>
            <h3 className="topic-title"><span className="topic-num">03</span> Acabamento e detalhes</h3>
            <p className="topic-text">Desenvolva atenção aos detalhes que fazem diferença no resultado final de um corte.</p>
          </div>
          <div className="topic-item reveal" style={{transitionDelay: '0.4s'}}>
            <h3 className="topic-title"><span className="topic-num">04</span> Prática profissional</h3>
            <p className="topic-text">Entenda melhor a rotina da barbearia e desenvolva mais segurança para colocar o aprendizado em prática.</p>
          </div>
        </div>

        {/* Gallery */}
        <div className="course-gallery-section reveal" style={{transitionDelay: '0.2s'}}>
          <div className="gallery-header">
            <h4 className="gallery-title">Aprendizado na prática</h4>
            <p className="gallery-subtitle">Treinamento próximo, direto e focado no desenvolvimento de cada aluno.</p>
          </div>
          
          <div className="gallery-grid">
            <div className="gallery-item main-photo">
              <img src="/assets/curso_03.jpg" alt="Entrega de certificados do curso" className="gallery-img" />
            </div>
            <div className="gallery-side-photos">
              <div className="gallery-item side-photo">
                <img src="/assets/curso_02.jpg" alt="Acompanhamento de alunos" className="gallery-img" />
              </div>
              <div className="gallery-item side-photo">
                <img src="/assets/curso_01.jpg" alt="Treinamento prático" className="gallery-img" />
              </div>
            </div>
          </div>
        </div>

        {/* Training for Barbershops */}
        <div className="course-training reveal" style={{transitionDelay: '0.3s'}}>
          <div className="training-content">
            <h3 className="training-title">TREINAMENTO PARA BARBEARIAS</h3>
            <p className="training-text">
              Treinamento profissional para barbearias que buscam aprimorar técnicas, elevar o padrão da equipe e oferecer uma experiência ainda melhor aos clientes.
            </p>
            <button className="training-btn" onClick={handleTrainingWhatsApp}>
              QUERO SABER SOBRE O TREINAMENTO
            </button>
          </div>
          
          <div className="training-benefits">
            <div className="benefit-item">
              <span className="benefit-bullet">•</span>
              <div className="benefit-info">
                <h4>Aperfeiçoamento técnico</h4>
                <p>Desenvolvimento e evolução das técnicas da equipe.</p>
              </div>
            </div>
            <div className="benefit-item">
              <span className="benefit-bullet">•</span>
              <div className="benefit-info">
                <h4>Padronização da equipe</h4>
                <p>Mais consistência e qualidade nos atendimentos.</p>
              </div>
            </div>
            <div className="benefit-item">
              <span className="benefit-bullet">•</span>
              <div className="benefit-info">
                <h4>Evolução profissional</h4>
                <p>Treinamento prático focado no crescimento dos barbeiros.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Course;
