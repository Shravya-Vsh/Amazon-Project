function Cart(localStorageKey) {
  const cart = {
    cartItems: undefined,
    
    loadFromStorage() {
      this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));
    
      if (!this.cartItems) {
        this.cartItems = [
        {
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 1,
          deliveryOptionId: '1'
        },
        {
          productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity: 1,
          deliveryOptionId: '2'
        }]
      }
    },
    
    saveCart() {
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
    },
    
    addToCart(productId) {
      let matchingItem;
        
      this.cartItems.forEach((item) => {
        if (productId === item.productId) {
          matchingItem = item;
        }
      });
        
      const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
      const value = quantitySelector ? Number(quantitySelector.value) : 1;
        
      if (matchingItem) {
        matchingItem.quantity += value;
      } else {
        this.cartItems.push(
          {
            productId,
            quantity: value,
            deliveryOptionId: '1'
          }
        )
      }
      
      this.saveCart();
    },
    
    removeFromCart(productId) {
      let newCart = [];
      
      this.cartItems.forEach((cartItem) => {
        if (productId !== cartItem.productId) {
          newCart.push(cartItem);
        }
      });
      
      this.cartItems = newCart;
      this.saveCart();
    },
    
    calculateCartQuantity() {
      let cartQuantity = 0;
        
      this.cartItems.forEach((product) => {
        cartQuantity += product.quantity;
      });
      
      return cartQuantity;
    },
    
    updateQuantity(productId, newQuantity) {
      let matchingItem;
      
      this.cartItems.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }
      });
      
      matchingItem.quantity = newQuantity;
      saveCart();
    },
    
    updateDeliveryOption(productId, deliveryOptionId) {
    
      if (deliveryOptionId == '1' || deliveryOptionId == '2' ||
        deliveryOptionId == '3') {
          
        let matchingItem;
      
        this.cartItems.forEach((cartItem) => {
          if (cartItem.productId === productId) {
            matchingItem = cartItem;
          }
        });
        
        if (!matchingItem) {
          return;
        }
        
        matchingItem.deliveryOptionId = deliveryOptionId;
        
        this.saveCart();
      }
      else {
        return;
      }
    }
  };
  
  return cart;
}

const cart = Cart('cart-oop');
const buisnessCart = Cart('cart-buisness');

cart.loadFromStorage();
buisnessCart.loadFromStorage();

cart.addToCart('3ebe75dc-64d2-4137-8860-1f5a963e534b');
console.log(cart);
console.log(buisnessCart);