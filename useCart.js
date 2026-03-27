import { useState } from "react";

export default function useCart() {
  // Cart state: array of { product, quantity }
  const [cartItems, setCartItems] = useState([]);

  // Wishlist state: array of product objects
  const [wishlistItems, setWishlistItems] = useState([]);

  // --- CART FUNCTIONS ---

  // Add product to cart. If already there, increase quantity by 1.
  function addToCart(product) {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  // Remove a product from cart entirely
  function removeFromCart(productId) {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  }

  // Change quantity of a cart item. Remove if quantity goes to 0.
  function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }

  // --- WISHLIST FUNCTIONS ---

  // Toggle: if in wishlist remove it, else add it
  function toggleWishlist(product) {
    setWishlistItems((prev) => {
      const isInWishlist = prev.some((p) => p.id === product.id);
      if (isInWishlist) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  }

  // Helper: check if a product is in wishlist
  function isInWishlist(productId) {
    return wishlistItems.some((p) => p.id === productId);
  }

  // Helper: check if a product is in cart
  function isInCart(productId) {
    return cartItems.some((item) => item.product.id === productId);
  }

  // Total number of items (sum of all quantities)
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    cartItems,
    wishlistItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleWishlist,
    isInWishlist,
    isInCart,
    cartCount,
  };
}
