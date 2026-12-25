import {calculateCartQuantity} from '../data/cart.js';
import {getOrder} from '../data/orders.js';
import {loadProductsFetch, getProduct} from '../data/products.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

async function loadPage() {
  
  async function generateHTML() {
    await loadProductsFetch();
    
    let html = '';
    const url = new URL(window.location.href);
    const orderId = url.searchParams.get('orderId');
    const productId = url.searchParams.get('productId');
    
    const order = getOrder(orderId);
    const product = getProduct(productId);
    
    let productDetails;
    order.products.forEach((details) => {
      if (details.productId === product.id) {
        productDetails = details;
      }
    });
    
    const percent = Math.min(100, Math.max(0, ((dayjs() - dayjs(order.orderTime)) / (dayjs(productDetails.estimatedDeliveryTime) - dayjs(order.orderTime)) * 100)));
    
    html += `
      <h3>Arriving on ${dayjs(productDetails.estimatedDeliveryTime).format('dddd, MMMM D')}</h3>
      <p>${product.name}</p>
      <p>Quantity: ${productDetails.quantity}</p>
      <div class="product-image">
        <img src="${product.image}">
      </div>
      
      <div class="progress-labels-container">
        <div class="progress-label ${percent < 50 ? 'current-status': ''}">Preparing</div>
        <div class="progress-label ${percent >= 50 && percent < 100 ? 'current-status': ''}">Shipped</div>
        <div class="progress-label ${percent === 100 ? 'current-status': ''}">Delivered</div>
      </div>
      
      <div class="progress-bar">
        <div class="green-bar" style="width: ${percent}%"></div>
      </div>
    `;
    
    return html
  }
  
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
  
  const HTML = await generateHTML();
  
  document.querySelector('.js-tracking-page-container').innerHTML = HTML;
}
loadPage();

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