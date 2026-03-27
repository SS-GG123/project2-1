import { createContext, useContext } from "react";
import useCartLogic from "../hooks/useCart";

// 1. Create the context
const CartContext = createContext();

// 2. Custom hook to use the context easily
export function useCart() {
  return useContext(CartContext);
}

// 3. Provider component — wraps the whole app
export function CartProvider({ children }) {
  // Use our extracted custom hook to manage all cart/wishlist state and logic
  const cartData = useCartLogic();

  return (
    <CartContext.Provider value={cartData}>
      {children}
    </CartContext.Provider>
  );
}
