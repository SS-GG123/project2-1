import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  // Calculate the grand total by summing price × quantity for all items
  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="page empty-state">
        <h1>Your Cart is Empty</h1>
        <p>Add some products to your cart first.</p>
        <Link to="/products" className="btn btn-primary">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="page cart-page">
      <h1>Your Cart ({cartItems.length} item{cartItems.length > 1 ? "s" : ""})</h1>

      <div className="cart-list">
        {cartItems.map(({ product, quantity }) => (
          <div key={product.id} className="cart-item">
            {/* Product image */}
            <img src={product.image} alt={product.title} className="cart-item-image" />

            {/* Product info */}
            <div className="cart-item-info">
              <Link to={`/products/${product.id}`} className="cart-item-title">
                {product.title}
              </Link>
              <p className="cart-item-price">
                ${product.price.toFixed(2)} each
              </p>
            </div>

            {/* Quantity controls */}
            <div className="cart-item-controls">
              {/* Decrease quantity */}
              <button
                className="qty-btn"
                onClick={() => updateQuantity(product.id, quantity - 1)}
              >
                −
              </button>

              <span className="qty-value">{quantity}</span>

              {/* Increase quantity */}
              <button
                className="qty-btn"
                onClick={() => updateQuantity(product.id, quantity + 1)}
              >
                +
              </button>
            </div>

            {/* Item subtotal */}
            <p className="cart-item-subtotal">
              ${(product.price * quantity).toFixed(2)}
            </p>

            {/* Remove button */}
            <button
              className="btn btn-danger"
              onClick={() => removeFromCart(product.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Cart Total */}
      <div className="cart-total-bar">
        <span>Total:</span>
        <strong>${total.toFixed(2)}</strong>
        <Link to="/checkout" className="btn btn-primary">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
