import React, { useEffect, useState } from 'react';
import client from '../shopify';
import { motion } from 'framer-motion';

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Busca todos os produtos da coleção principal
    client.product.fetchAll().then((products) => {
      setProducts(products);
    });
  }, []);

  if (!products.length) return <div className="loading">Carregando doçuras...</div>;

  return (
    <div className="products-grid">
      {products.map((product, index) => (
        <motion.div 
          key={product.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          className="product-card"
        >
          <img src={product.images[0].src} alt={product.title} />
          <h3>{product.title}</h3>
          <p>R$ {product.variants[0].price.amount}</p>
          <button onClick={() => window.open(product.onlineStoreUrl, '_blank')}>
            Comprar Agora
          </button>
        </motion.div>
      ))}
    </div>
  );
};

export default ProductList;