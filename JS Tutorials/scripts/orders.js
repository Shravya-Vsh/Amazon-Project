import {orders} from '../data/orders.js';
import {addToCart, calculateCartQuantity} from '../data/cart.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {getProduct} from '../data/products.js';
import {loadProductsFetch} from '../data/products.js';

function getProductHTML(order) {
  let HTML = '';
  
  order.products.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);
    HTML += `
    <div class="product-container">
      <div class="product-image">
        <img src="${product.image}">
      </div>
      
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-date">
        
          Arriving on: ${dayjs(cartItem.estimatedDeliveryTime).format('MMMM D')}
        </div>
        
        <div class="product-quantity">Quantity: ${cartItem.quantity}</div>
        
        <div class="buy-button-div">
          <button class="buy-again-button button-primary
          js-buy-button" data-product-id="${product.id}">
          <i class="fa-solid fa-bag-shopping"></i>
          Buy it again</button>
        </div>
      </div>
      
      <a href="tracking.html?orderId=${order.id}&productId=${product.id}" class="tracking-anchor-tag">
        <div class="track-button-div">
          <button class="track-package-button button-primary">Track Package</button>
        </div>
      </a>
    </div>
    `
  });
  
  return HTML;
}

function handleSearch() {
  document.querySelector('.js-search-button').addEventListener('click', () => {
    const value = document.querySelector('.js-search-bar').value;
    window.location.href = `index.html?search=${value}`;
  });
    
  document.querySelector('.js-search-bar').addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.keyCode === 13) {
      const value = document.querySelector('.js-search-bar').value;
      window.location.href = `index.html?search=${value}`;
    }
  });
}
handleSearch();

async function loadPage() {
  await loadProductsFetch();
  
  let ordersHTML = '';

  orders.forEach((order) => {
    const HTML = `
      <div>
        <div class="order-head">
          <div class="order-date box-primary">
            <div class="text-primary">Orders Placed:</div>
            <div class="text-secondary">${dayjs(order.orderTime).format('MMMM D')}</div>
          </div>
          
          <div class="order-total box-primary">
            <div class="text-primary">Total:</div>
            <div class="text-secondary">$${(order.totalCostCents / 100).toFixed(2)}</div>
          </div>
          
          <div class="order-id box-primary">
            <div class="text-primary">Order ID:</div>
            <div class="text-secondary">${order.id}</div>
          </div>
        </div>
        
        <div class="order-summary">
          ${getProductHTML(order)}
        </div>
      </div>
    `;
    
    ordersHTML += HTML;
  });
  
  document.querySelector('.js-orders-container').innerHTML = ordersHTML;
  
  function updateCartQuantity() {
    const cartQuantity = document.querySelector('.js-mobile-cart-quantity');
    const quantity = calculateCartQuantity();
    
    document.querySelector('.js-cart-quantity').innerHTML = quantity;
    
    cartQuantity.innerText = quantity;
  }
  
  function showMobileMenu() {
    const menuElement = document.querySelector('.js-menu');
    const menuBarElement = document.querySelector('.js-mobile-menubar');
    
    let clicked = false;
    
    menuElement.addEventListener('click', () => {
      if (!clicked) {
        menuBarElement.classList.add('show-menubar');
        clicked = true;
      } else {
        menuBarElement.classList.remove('show-menubar');
        clicked = false;
      }
    });
  }
  showMobileMenu();
  updateCartQuantity();
  
  document.querySelectorAll('.js-buy-button').forEach((button) => {
    let timeoutId;
    
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      addToCart(productId);
      
      button.innerText = '✓ Added';
      
      updateCartQuantity();
      
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      timeoutId = setTimeout(() => {
        button.innerHTML = `
          <i class="fa-solid fa-bag-shopping"></i>
          Buy it again
        `;
      }, 3000);
    });
  });
}
loadPage();