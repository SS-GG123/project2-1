import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

// Tax rate constant — easy to change in one place
const TAX_RATE = 0.10; // 10%

export default function Checkout() {
  const { cartItems } = useCart();

  // Calculate subtotal (before tax)
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Tax amount
  const tax = subtotal * TAX_RATE;

  // Final total
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <div className="page empty-state">
        <h1>Nothing to Checkout</h1>
        <p>Your cart is empty. Add some items first.</p>
        <Link to="/products" className="btn btn-primary">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="page checkout-page">
      <h1>Checkout Summary</h1>

      {/* Order items list */}
      <div className="checkout-items">
        <h2>Order Items</h2>
        {cartItems.map(({ product, quantity }) => (
          <div key={product.id} className="checkout-item">
            <img
              src={product.image}
              alt={product.title}
              className="checkout-item-image"
            />
            <div className="checkout-item-info">
              <span className="checkout-item-title">{product.title}</span>
              <span className="checkout-item-qty">Qty: {quantity}</span>
            </div>
            <span className="checkout-item-price">
              ${(product.price * quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Pricing summary */}
      <div className="checkout-summary">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Tax (10%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="summary-row summary-total">
          <strong>Total</strong>
          <strong>${total.toFixed(2)}</strong>
        </div>
      </div>

      <div className="checkout-actions">
        <Link to="/cart" className="btn btn-outline">
          ← Back to Cart
        </Link>
        <button className="btn btn-primary" onClick={() => alert("Order placed! (Demo)")}>
          Place Order
        </button>
      </div>
    </div>
  );
}
