import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      
      const top = menuSection.offsetTop;
      
     
      window.scrollTo({
        top: top,
        behavior: 'auto' 
      });
    }
  };

  return (
    <div className="hero-container">
      <div className="hero-overlay"></div>
      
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
          onClick={scrollToMenu}
        >
          Ver Menu
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Hero;