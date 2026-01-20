import Client from 'shopify-buy';


const client = Client.buildClient({
  domain: 'gustas-doceria.myshopify.com',
  storefrontAccessToken: 'd01291f260626cce7ccf1bb422833328'
});

export default client;