import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css'; // Assumindo CSS para estilização básica

const Hero = () => {
  return (
    <div className="hero-container">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="hero-content"
      >
        <h1>Gusta's Doceria</h1>
        <p>Sabor artesanal em cada detalhe.</p>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="cta-button"
        >
          Ver Menu
        </motion.button>
      </motion.div>
      <div className="hero-overlay"></div>
      {/* Use uma imagem de fundo de alta qualidade no CSS */}
    </div>
  );
};

export default Hero;