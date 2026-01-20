import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="sobre" className="about-section">
      <div className="arabesque-bg-top"></div>
      
      <div className="about-container">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="about-frame"
        >
          <div className="about-inner-border">
            <h2 className="about-title">Nossa História</h2>
            
            <div className="ornament-divider">
              <span>❧</span> ❦ <span>❧</span>
            </div>

            <div className="about-content">
              <div className="about-text">
                <p>
                  Na <strong>Gusta's Doceria</strong>, não fazemos apenas doces; esculpimos memórias. 
                  Nossa <em>pâtisserie</em> nasceu do desejo de unir a delicadeza técnica da confeitaria 
                  francesa com o calor inconfundível dos sabores brasileiros.
                </p>
                <p>
                  Cada receita é uma herança, cada ingrediente é escolhido a dedo — do cacau de origem 
                  aos morangos mais frescos da estação colhidos no ponto perfeito.
                </p>
                <p>
                  Acreditamos que o verdadeiro luxo mora nos detalhes: na crocância do macaron, 
                  no brilho da ganache e, principalmente, no sorriso de quem prova.
                </p>
                
                <p className="signature">Com amor, Gusta & Equipe.</p>
              </div>
              
              <div className="about-image">
                <img 
                  src="https://images.unsplash.com/photo-1516919549054-e08258825f80?q=80&w=800&auto=format&fit=crop" 
                  alt="Confeiteiro finalizando um bolo" 
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="arabesque-bg-bottom"></div>
    </section>
  );
};

export default About;