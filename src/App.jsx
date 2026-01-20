import React, { useContext } from 'react';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import SmoothScroll from './components/SmoothScroll';
import ShopProvider, { ShopContext } from './context/ShopContext';
import './App.css';

import About from './components/About';

const Layout = () => {
  const { openCart, checkout } = useContext(ShopContext);


  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.offsetTop;
      window.scrollTo({
        top: top,
        behavior: "auto" 
      });
    }
  };

  return (
    <div className="app-container">
     
      <nav className="navbar">
        <div className="logo">Gusta's Doceria</div>
        <div className="nav-links">
          <button
            onClick={() => handleScrollTo('menu')}
            className="nav-link-btn" 
          >
            Menu
          </button>

          <button
            onClick={() => handleScrollTo('sobre')}
            className="nav-link-btn"
          >
            Sobre
          </button>

          <button className="cart-btn" onClick={openCart}>
            Carrinho ({checkout.lineItems?.length || 0})
          </button>
        </div>
      </nav>

      <Cart />

   
      <SmoothScroll>
        <Hero />

        <section id="menu" className="menu-section">
          <h2>Nossas Especialidades</h2>
          <ProductList />
        </section>

     
        <About />

        <footer>
          <p>&copy; 2026 Gusta's Doceria. Feito com amor.</p>
        </footer>
      </SmoothScroll>
    </div>
  );
};

function App() {
  return (
    <ShopProvider>
      <Layout />
    </ShopProvider>
  );
}

export default App;