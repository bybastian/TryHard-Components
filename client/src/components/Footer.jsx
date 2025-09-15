import React from 'react';

import './Footer.css';

const Footer = () => {
  // Obtenemos el año actual dinámicamente
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-title">
          &copy; {currentYear} Try Hard Components
        </p>
        <p className="footer-subtitle">
          Todos los derechos reservados.
        </p>
        <div className="footer-bottom">
          <p>Creado con ❤️ y ☕ en Bogotá, Colombia.</p>
          <p>Powered by React, Node.js & Auth0.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;