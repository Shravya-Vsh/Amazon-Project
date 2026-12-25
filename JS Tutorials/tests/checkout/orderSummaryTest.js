import {renderOrderSummary} from '../../scripts/checkout/orderSummary.js';
import {loadFromStorage, cart} from '../../data/cart.js';
import {loadProducts, loadProductsFetch} from '../../data/products.js';

describe('test suite: renderOrderSummary', () => {
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  
  beforeAll(async () => {
    await loadProductsFetch();
  })
  
  beforeEach(() => {
    spyOn(localStorage, 'setItem');
    
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([
      {
        productId: productId1,
        quantity: 2,
        deliveryOptionId: '1'
      },
      {
        productId: productId2,
        quantity: 1,
        deliveryOptionId: '2'
      }
      ])
    });
    loadFromStorage();
    
    document.querySelector('.js-test-container').innerHTML = `
      <div class="js-main-order-container"></div>
      <div class="js-payment-summary"></div>
    `;
    
    renderOrderSummary();
  });
  
  afterEach(() => {
    document.querySelector('.js-test-container').innerHTML = '';
  });
  
  it('displays the cart', () => {
    
    expect(document.querySelectorAll('.js-order-container').length).toEqual(2);
    
    expect(document.querySelector(`.js-quantity-${productId1}`).innerText).toContain(2);
    
    expect(document.querySelector(`.js-quantity-${productId2}`).innerText).toContain(1);
    
    expect(document.querySelector(`.js-order-name-${productId1}`).innerText).toEqual('Black and Gray Athletic Cotton Socks - 6 Pairs');
    expect(document.querySelector(`.js-order-name-${productId2}`).innerText).toEqual('Intermediate Size Basketball');
  
    expect(document.querySelector(`.js-product-price-${productId1}`).innerText).toContain('$');
    expect(document.querySelector(`.js-product-price-${productId2}`).innerText).toContain('$');
  });
  
  it('removes a product', () => {
    
    document.querySelector(`.js-delete-button-${productId1}`).click();
    
    expect(document.querySelectorAll('.js-order-container').length).toEqual(1);
    
    expect(document.querySelector(`.js-order-container-${productId1}`)).toEqual(null);
    
    expect(document.querySelector(`.js-order-container-${productId2}`)).not.toEqual(null);
    
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual(productId2);
    
    expect(document.querySelector(`.js-order-name-${productId2}`).innerText).toEqual('Intermediate Size Basketball');
  });
  
  it('updates the delivery option', () => {
    document.querySelector(`.js-3-${productId1}`).click();
    
    expect(document.querySelector(`.js-input-3-${productId1}`).checked).toEqual(true);
    expect(cart.length).toEqual(2);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].deliveryOptionId).toEqual('3');
    
    expect(document.querySelector('.js-shipping-price').innerText).toEqual('$14.98');
    expect(document.querySelector('.js-order-total-price').innerText).toEqual('$63.50');
  });
});