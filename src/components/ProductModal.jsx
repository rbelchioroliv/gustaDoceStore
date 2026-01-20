import React from 'react';
import { motion } from 'framer-motion';
import { FiX, FiShoppingBag } from 'react-icons/fi';
import './ProductModal.css';

const ProductModal = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <motion.div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()} 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ type: "spring", damping: 25, stiffness: 500 }}
      >
        <button className="close-modal-btn" onClick={onClose}>
          <FiX size={24} />
        </button>

        <div className="modal-image-container">
          <img src={product.images[0].src} alt={product.title} />
        </div>

        <div className="modal-info">
          <h3>{product.title}</h3>
          <p className="modal-description">{product.description}</p>
          
          <div className="modal-footer">
            <span className="modal-price">
              R$ {product.variants[0].price.amount}
            </span>
            <button 
              className="modal-add-btn"
              onClick={() => {
                onAddToCart(product.variants[0].id, 1);
                onClose();
              }}
            >
              <FiShoppingBag style={{ marginRight: '8px' }} />
              Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductModal;