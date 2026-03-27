import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartCount, wishlistItems } = useCart();
  const location = useLocation();

  function isActive(path) {
    return location.pathname === path ? "nav-link active" : "nav-link";
  }

  return (
    <nav className="navbar">
      {/* Brand */}
      <Link to="/" className="nav-brand">
        <span className="brand-icon">🛒</span>
        <span className="brand-text">Kart</span>
      </Link>

      {/* Nav Links */}
      <div className="nav-links">
        <Link to="/" className={isActive("/")}>Home</Link>
        <Link to="/products" className={isActive("/products")}>Products</Link>
      </div>

      {/* Icon Actions */}
      <div className="nav-actions">
        {/* Wishlist icon */}
        <Link to="/wishlist" className="nav-icon-btn" title="Wishlist">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={wishlistItems.length > 0 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          {wishlistItems.length > 0 && (
            <span className="nav-badge">{wishlistItems.length}</span>
          )}
        </Link>

        {/* Cart icon */}
        <Link to="/cart" className="nav-icon-btn" title="Cart">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {cartCount > 0 && (
            <span className="nav-badge">{cartCount}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}
