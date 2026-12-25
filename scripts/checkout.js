import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import {renderCheckoutHeader} from './checkout/checkoutHeader.js';
import {loadProducts, loadProductsFetch, loadCartFetch} from '../data/products.js';
import {loadCart} from '../data/cart.js';
// import '../data/cart-class.js';

async function loadPage() {
  try{
    await Promise.all([
      loadProductsFetch(),
      loadCartFetch()
    ])
  } catch (error) {
    console.log('Unexpected error. Please try again later.');
  };
  
  renderPaymentSummary();
  renderCheckoutHeader();
  renderOrderSummary();
}
loadPage();

/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    })
  })
]).then(() => {
  renderPaymentSummary();
  renderCheckoutHeader();
  renderOrderSummary();
});
*/