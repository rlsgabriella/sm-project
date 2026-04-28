import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-logo">
          SOCIALFLOW<span>®</span>
        </div>



        <div className="footer-copyright">
          &copy; {currentYear} SocialFlow. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
