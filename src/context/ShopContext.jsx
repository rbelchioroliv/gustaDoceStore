import React, { Component } from 'react';
import client from '../shopify';
import mockProducts from '../data/products.json'; 

const ShopContext = React.createContext();

export class ShopProvider extends Component {
  state = {
    product: {},
    products: [],
    checkout: {},
    isCartOpen: false,
    isMenuOpen: false,
  };

  componentDidMount() {
    this.fetchAllProducts(); 
    
 
    if (localStorage.checkout_id) {
      this.fetchCheckout(localStorage.checkout_id);
    } else {
      this.createCheckout();
    }
  }

  createCheckout = async () => {
    try {
      const checkout = await client.checkout.create();
      localStorage.setItem('checkout_id', checkout.id);
      this.setState({ checkout: checkout });
    } catch (e) {
      console.log('Erro ao criar checkout (API Shopify pode estar sem token válido):', e);
    }
  };

  fetchCheckout = async (checkoutId) => {
    try {
      client.checkout.fetch(checkoutId).then((checkout) => {
        this.setState({ checkout: checkout });
      });
    } catch (e) { console.log(e); }
  };

  addItemToCheckout = async (variantId, quantity) => {

    alert("Produto adicionado! (Modo de demonstração - Configure a API da Shopify para persistir)");
    this.openCart();
  };

  removeLineItemInCheckout = async (lineItemId) => {

  };


  fetchAllProducts = async () => {

    this.setState({ products: mockProducts });
  };

  closeCart = () => { this.setState({ isCartOpen: false }); };
  openCart = () => { this.setState({ isCartOpen: true }); };

  render() {
    return (
      <ShopContext.Provider
        value={{
          ...this.state,
          fetchAllProducts: this.fetchAllProducts,
          addItemToCheckout: this.addItemToCheckout,
          removeLineItemInCheckout: this.removeLineItemInCheckout,
          closeCart: this.closeCart,
          openCart: this.openCart,
        }}
      >
        {this.props.children}
      </ShopContext.Provider>
    );
  }
}

const ShopConsumer = ShopContext.Consumer;
export { ShopConsumer, ShopContext };
export default ShopProvider;