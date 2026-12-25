import {cart, removeFromCart, calculateCartQuantity, updateQuantity, updateDeliveryOption} from '../../data/cart.js';
import {products, getProduct} from '../../data/products.js';
import {formatCurrency} from '../utils/money.js';
import {deliveryOptions, getDeliveryOption, calculateDeliveryDate} from '../../data/deliveryOptions.js';
import {renderPaymentSummary} from './paymentSummary.js';
import {renderCheckoutHeader} from './checkoutHeader.js';

export function renderOrderSummary() {

  let cartSummaryHTML = '';
  
  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    
    const matchingProduct = getProduct(productId);
    
    const deliveryOptionId = cartItem.deliveryOptionId;
    
    const deliveryOption = getDeliveryOption(deliveryOptionId);
    
    const dateString = calculateDeliveryDate(deliveryOption);
    
    cartSummaryHTML += `
      <div class="order-container 
      js-order-container
      js-order-container-${matchingProduct.id}">
        <h3 class="content-head">Delivery date: ${dateString}</h3>
          
        <div class="order-specifications">
          <div class="order-image">
          <img src="../../images${matchingProduct.image}">
        </div>
            
        <div class="order-name">
          <span class="name
          js-order-name-${matchingProduct.id}
          ">${matchingProduct.name}</span>
          <span class="cost
          js-product-price-${matchingProduct.id}
          ">${matchingProduct.getPrice()}</span>
          <div class="quantity-and-buttons">
            <span class="quantity">Quantity: 
            <span class="quantity-number js-quantity-${matchingProduct.id}">
              ${cartItem.quantity}
            </span>
            <button class="upd js-update-button" data-product-id="${matchingProduct.id}">Update</button>
            <input class="quantity-input js-quantity-input js-quantity-input-${matchingProduct.id}" data-product-id="${matchingProduct.id}">
            <span class="save-quantity js-save-quantity" data-product-id="${matchingProduct.id}">Save</span>
            <button class="del js-delete-button
            js-delete-button-${matchingProduct.id}" data-product-id="${matchingProduct.id}">Delete</button>
          </div>
        </div>
      </div>
        <div class="delivery-option">
          <h3>Choose a delivery option:</h3>
          ${deliveryOptionHTML(matchingProduct, cartItem)}
        </div>
      </div>
    `;
  });
  
  function deliveryOptionHTML(matchingProduct, cartItem) {
    let html = '';
    
    deliveryOptions.forEach((option) => {
      const dateString = calculateDeliveryDate(option);
      
      const price = option.priceCents === 0
      ? 'FREE'
      : `$${formatCurrency(option.priceCents)} -`;
      
      const isChecked = option.id === cartItem.deliveryOptionId;
      
      html += `
        <div class="delivery-date js-delivery-option
        js-${option.id}-${matchingProduct.id}
        "
        data-product-id="${matchingProduct.id}"
        data-delivery-option-id="${option.id}">
          <div>
            <input type="radio" name="delivery-option-${matchingProduct.id}" class="
            js-input-${option.id}-${matchingProduct.id}
            "
            ${isChecked ? 'checked' : ''}>
          </div>
              
          <div class="delivery-container">
            <div class="date">${dateString}</div>
                
            <div class="shipping-fee">${price} Shipping</div>
          </div>
        </div>
      `
    });
    return html;
  }
  
  document.querySelector('.js-main-order-container').innerHTML = cartSummaryHTML;
  
  document.querySelectorAll('.js-delete-button').forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      removeFromCart(productId);
      
      renderOrderSummary();
      updateCartQuantity();
      renderPaymentSummary();
      renderCheckoutHeader();
    });
  });
  
  function updateCartQuantity() {
    const cartQuantity = calculateCartQuantity();
    
    renderCheckoutHeader();
  }
  
  updateCartQuantity();
  
  function eventListenerQuantity(container, productId) {
    
    const inputElement = document.querySelector(`.js-quantity-input-${productId}`);
    const newQuantity = Number(inputElement.value);
          
    if (newQuantity >= 1 && newQuantity < 1000) {
      container.classList.remove('is-editting-quantity');
      updateQuantity(productId, newQuantity);
            
      updateCartQuantity();
              
      document.querySelector(`.js-quantity-${productId}`).innerHTML = newQuantity;
      
      renderPaymentSummary();
      renderCheckoutHeader();
    }
  }
  
  document.querySelectorAll('.js-update-button').forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      
      const container = document.querySelector(`.js-order-container-${productId}`);
      
      container.classList.add('is-editting-quantity');
   });
  });
  
  document.querySelectorAll('.js-save-quantity').forEach((link) => {
    const productId = link.dataset.productId;
    const container = document.querySelector(`.js-order-container-${productId}`)
        
    link.addEventListener('click', () => {
      eventListenerQuantity(container, productId);
    });
  });
  
  document.querySelectorAll(`.js-quantity-input`).forEach((input) => {
    const productId = input.dataset.productId;
    const container = document.querySelector(`.js-order-container-${productId}`)
    
    input.addEventListener('keydown', (event) => {
  
    if (event.key === 'Enter') {
      eventListenerQuantity(container, productId);
    }});
  });
  
  document.querySelectorAll('.js-delivery-option').forEach((element) => {
    element.addEventListener('click', () => {
      const {productId, deliveryOptionId} = element.dataset;
      
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
      renderPaymentSummary();
      renderCheckoutHeader();
    });
  });
}