import Client from 'shopify-buy';

// Substitua pelas suas credenciais reais da Shopify
const client = Client.buildClient({
  domain: 'sua-loja.myshopify.com',
  storefrontAccessToken: 'seu_token_de_acesso_storefront'
});

export default client;