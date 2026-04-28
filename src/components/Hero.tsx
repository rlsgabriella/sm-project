import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-subtitle">
            <span className="hero-line"></span>
            SOCIAL MEDIA MANAGER
          </div>
          
          <h1 className="hero-title">
            <span className="title-white">SUA MARCA</span>
            <span className="title-outline">MERECE</span>
            <span className="title-italic">ser vista</span>
          </h1>
          
          <p className="hero-description">
            Estratégia, criatividade e dados em uma só gestão. Transformo 
            perfis em máquinas de conexão e conversão — com identidade, 
            consistência e resultados reais.
          </p>
          
          <div className="hero-actions">
            <button className="btn btn-solid" onClick={() => navigate('/login')}>ÁREA DO CLIENTE</button>
            <button className="btn btn-outline" onClick={() => {
              const element = document.getElementById('servicos');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}>VER SERVIÇOS</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
