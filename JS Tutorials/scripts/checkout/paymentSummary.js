import {cart} from '../../data/cart.js';
import {getProduct} from '../../data/products.js';
import {getDeliveryOption} from '../../data/deliveryOptions.js';
import {formatCurrency} from '../utils/money.js';
import {addOrder} from '../../data/orders.js';

export function renderPaymentSummary() {
  let productPriceCents = 0;
  let shippingPriceCents = 0;
  
  cart.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);
    productPriceCents += product.priceCents * cartItem.quantity;
    
    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
    shippingPriceCents += deliveryOption.priceCents;
  });
  
  const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
  const taxCents = totalBeforeTaxCents * 0.1;
  const totalCents = totalBeforeTaxCents + taxCents;
  
  const paymentSummaryHTML = `
        
    <div class="order-details">
      <h4>Order Summary</h4>
          
      <div class="items-price detail">
        <span>Items (<a class="js-cart-quantity-detail">0</a>):</span>
        <span>$${formatCurrency(productPriceCents)}</span>
          </div>
          
      <div class="shipping-price detail">
        <span>Shipping & handling:</span>
        <span class="js-shipping-price">$${formatCurrency(shippingPriceCents)}</span>
      </div>
          
      <div class="total-before detail">
        <span>Total before tax:</span>
        <span class="total-before-tax">$${formatCurrency(totalBeforeTaxCents)}</span>
      </div>
          
      <div class="estimated-tax detail">
        <span>Estimated tax (10%)</span>
        <span>$${formatCurrency(taxCents)}</span>
      </div>
          
      <div class="total detail">
        <span>Order total:</span>
        <span class="js-order-total-price">$${formatCurrency(totalCents)}</span>
      </div>
          
      <button class="js-place-order-button">Place Your Order</button>
    </div>
  `;
  
  const paymentSummaryContainer = document.querySelector('.js-payment-summary');
  
  if (paymentSummaryContainer) {
    paymentSummaryContainer.innerHTML = paymentSummaryHTML;
  }
  
  document.querySelector('.js-place-order-button').addEventListener('click', async () => {
    try {
      const response = await fetch('https://supersimplebackend.dev/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          cart: cart
        })
      });
      
      const order = await response.json();
      addOrder(order);
      
    } catch (error) {
      console.log('Unexpected error. Please try again later.');
    }
    window.location.href = 'orders.html';
  });
  
  if (cart.length === 0) {
    const button = document.querySelector('.js-place-order-button');
    button.disabled = true;
    button.classList.add('blurred-button');
    
    document.querySelector('.js-empty-cart-alert').classList.add('empty-cart-alert');
    document.querySelector('.js-empty-cart-alert-pc').classList.add('empty-cart-alert-pc');
  }
};