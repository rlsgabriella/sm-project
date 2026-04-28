import React from 'react';
import { motion } from 'framer-motion';
import './Services.css';

const servicesData = [
  {
    id: 1,
    title: "Gestão de Redes Sociais",
    description: "Criamos e executamos estratégias completas para suas redes sociais, garantindo que sua marca tenha uma presença consistente e de alto impacto.",
    icon: "📱"
  },
  {
    id: 2,
    title: "Criação de Conteúdo",
    description: "Desenvolvemos materiais visuais e textuais que engajam sua audiência, transmitindo a verdadeira essência da sua marca com excelência.",
    icon: "✨"
  },
  {
    id: 3,
    title: "Consultoria Estratégica",
    description: "Analisamos seus resultados atuais e mapeamos oportunidades de crescimento, desenhando um plano de ação claro e direto ao ponto.",
    icon: "📈"
  }
];

const Services: React.FC = () => {
  return (
    <section id="servicos" className="services-section">
      <div className="container">
        <motion.div 
          className="services-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="services-subtitle">
            <span className="services-line"></span>
            O QUE FAZEMOS
          </div>
          <h2 className="services-title">Soluções <span>Personalizadas</span></h2>
        </motion.div>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <motion.div 
              key={service.id} 
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
