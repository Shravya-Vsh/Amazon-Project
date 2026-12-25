import {calculateCartQuantity} from '../../data/cart.js';

export function renderCheckoutHeader() {
  const cartQuantity = calculateCartQuantity();
  
  const cartQuantityHTML = `${cartQuantity} items`;
  
  const cartQuantity1 = document.querySelector('.js-cart-quantity');
  
  const cartQuantity2 = document.querySelector('.js-cart-quantity-detail');
  
  if (cartQuantity2) {
    cartQuantity2.innerHTML = cartQuantity;
  }
  
  if (cartQuantity1) {
    cartQuantity1.innerHTML = cartQuantityHTML;
  }
}