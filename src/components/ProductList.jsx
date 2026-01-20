import React, { useEffect, useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';
import ProductModal from './ProductModal'; 
import { FiEye } from 'react-icons/fi'; 

const ProductList = () => {
  const { fetchAllProducts, products, addItemToCheckout } = useContext(ShopContext);
  const [selectedProduct, setSelectedProduct] = useState(null); 

  useEffect(() => {
    fetchAllProducts();
  }, [fetchAllProducts]);

  if (!products) return <div className="loading">Preparando a cozinha...</div>;

  return (
    <>
      <div className="products-grid">
        {products.map((product, index) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="product-card"
          >
            {product.images[0] && <img src={product.images[0].src} alt={product.title} />}
            
            <div className="card-content" style={{ padding: '0 10px' }}>
              <h3>{product.title}</h3>
              <p className="price-tag">R$ {product.variants[0].price.amount}</p>
              
              <div className="card-actions" style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
             
                <button 
                  onClick={() => setSelectedProduct(product)}
                  style={{ 
                    backgroundColor: 'transparent', 
                    border: '2px solid var(--accent)', 
                    color: 'var(--accent)',
                    flex: 1
                  }}
                >
                  <FiEye /> Detalhes
                </button>

              
                <button 
                  onClick={() => addItemToCheckout(product.variants[0].id, 1)}
                  style={{ flex: 1 }}
                >
                  Comprar
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>


      <AnimatePresence>
        {selectedProduct && (
          <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
            onAddToCart={addItemToCheckout}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ProductList;