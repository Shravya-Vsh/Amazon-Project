import {cart, addToCart, calculateCartQuantity} from '../data/cart.js';
import {products, loadProducts} from '../data/../data/products.js';
import {formatCurrency} from './utils/money.js';

loadProducts(renderProductsGrid);

function renderProductsGrid() {
  updateCartQuantity();
  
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
  
  const url = new URL(window.location.href);
  const search = url.searchParams.get('search');
  let filteredProducts = products;
  
  if (search) {
    filteredProducts = products.filter((product) => {
      let matchingKeyword = false;
      
      product.keywords.forEach((keyword) => {
        if (keyword.toLowerCase().includes(search.toLowerCase())) {
          matchingKeyword = true;
        }
      });
      
      return matchingKeyword || product.name.toLowerCase().includes(search.toLowerCase())
    });
  }
  
  let productsHTML = '';
  
  filteredProducts.forEach((product) => {
    productsHTML += `
      <div class="product">
        <div class="product-intro">
          <img src="${product.image}">
          <p>${product.name}</p>
        </div>
        <div class="product-ratings">
          <img src="${product.getStarsUrl()}">
          <span>${product.rating.count}</span>
        </div>
        <div class="cost">${product.getPrice()}</div>
        <div class="product-quantity">
          <select class="js-quantity-selector-${product.id}" name="quantity">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>
        
        ${product.extraInfo()}
        
        <button class="add-cart-button js-add-to-cart"
        data-product-id="${product.id}">Add to Cart</button>
      </div>
    `;
  });
  
  document.querySelector('.js-product-grid').innerHTML = productsHTML;
  
  function updateCartQuantity() {
    const cartQuantity = calculateCartQuantity();
      
    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
      
    document.querySelector('.js-mobile-cart-quantity').innerHTML = cartQuantity;
  }
  
  document.querySelectorAll('.js-add-to-cart').forEach((button) => {
    
    let intervalId;
    
    button.addEventListener('click', () => {
      clearTimeout(intervalId);
      const { productId } = button.dataset;
      addToCart(productId);
      updateCartQuantity();
      
      button.innerText = '✓ Added';
          
      intervalId = setTimeout(() => {
        button.innerText = 'Add to Cart';
      }, 2000);
    });
  });
}