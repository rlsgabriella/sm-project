import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <header className="navbar">
      <div className="container navbar-container">
        <div className="navbar-logo">
          SOCIALFLOW<span>®</span>
        </div>
        <nav className="navbar-links">
          <a href="#servicos" className="nav-btn nav-btn-outline">SERVIÇOS</a>
          <Link to="/login" className="nav-btn nav-btn-solid">ÁREA DO CLIENTE</Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
