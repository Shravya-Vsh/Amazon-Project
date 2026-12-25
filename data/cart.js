export let cart;

loadFromStorage();

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart'));

  if (!cart) {
    cart = [];
  }
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart(productId) {
  let matchingItem;
    
  cart.forEach((item) => {
    if (productId === item.productId) {
      matchingItem = item;
    }
  });
    
  const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
  const value = quantitySelector ? Number(quantitySelector.value) : 1;
    
  if (matchingItem) {
    matchingItem.quantity += value;
  } else {
    cart.push(
      {
        productId,
        quantity: value,
        deliveryOptionId: '1'
      }
    )
  }
  
  saveCart();
}

export function removeFromCart(productId) {
  let newCart = [];
  
  cart.forEach((cartItem) => {
    if (productId !== cartItem.productId) {
      newCart.push(cartItem);
    }
  });
  
  cart = newCart;
  saveCart();
}

export function calculateCartQuantity() {
  let cartQuantity = 0;
    
  cart.forEach((product) => {
    cartQuantity += product.quantity;
  });
  
  return cartQuantity;
}

export function updateQuantity(productId, newQuantity) {
  let matchingItem;
  
  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });
  
  matchingItem.quantity = newQuantity;
  saveCart();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  
  if (deliveryOptionId == '1' || deliveryOptionId == '2' ||
    deliveryOptionId == '3') {
      
    let matchingItem;
  
    cart.forEach((cartItem) => {
      if (cartItem.productId === productId) {
        matchingItem = cartItem;
      }
    });
    
    if (!matchingItem) {
      return;
    }
    
    matchingItem.deliveryOptionId = deliveryOptionId;
    
    saveCart();
  }
  else {
    return;
  }
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();
  
  xhr.addEventListener('load', () => {
    console.log(xhr.response);
    fun();
  });
  
  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}