import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiTrash2 } from 'react-icons/fi';
import './Cart.css'; 

const Cart = () => {
  const { isCartOpen, closeCart, checkout, removeLineItemInCheckout } = useContext(ShopContext);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="cart-overlay"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="cart-drawer"
          >
            <div className="cart-header">
              <h2>Seu Carrinho</h2>
              <button onClick={closeCart}><FiX size={24} /></button>
            </div>

            <div className="cart-items">
              {checkout.lineItems && checkout.lineItems.length > 0 ? (
                checkout.lineItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.variant.image.src} alt={item.title} />
                    <div className="item-details">
                      <h4>{item.title}</h4>
                      <p>Qtd: {item.quantity}</p>
                      <span className="price">R$ {item.variant.price.amount}</span>
                    </div>
                    <button 
                      onClick={() => removeLineItemInCheckout(item.id)}
                      className="remove-btn"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                ))
              ) : (
                <div className="empty-cart">
                  <p>Seu carrinho está vazio :(</p>
                  <p>Que tal um docinho?</p>
                </div>
              )}
            </div>

            <div className="cart-footer">
              <div className="total">
                <span>Total:</span>
                <span>R$ {checkout.totalPrice?.amount || '0.00'}</span>
              </div>
              <button 
                className="checkout-btn"
                onClick={() => window.location.href = checkout.webUrl}
                disabled={!checkout.lineItems?.length}
              >
                Finalizar Compra
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;