import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Wishlist() {
  const { wishlistItems, toggleWishlist, addToCart, isInCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="page empty-state">
        <h1>Your Wishlist is Empty</h1>
        <p>Save products you love for later.</p>
        <Link to="/products" className="btn btn-primary">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="page wishlist-page">
      <h1>Your Wishlist ({wishlistItems.length} item{wishlistItems.length > 1 ? "s" : ""})</h1>

      <div className="wishlist-grid">
        {wishlistItems.map((product) => (
          <div key={product.id} className="wishlist-card">
            {/* Image links to product details */}
            <Link to={`/products/${product.id}`}>
              <div className="card-image-wrapper">
                <img src={product.image} alt={product.title} className="card-image" />
              </div>
            </Link>

            <div className="card-body">
              <span className="card-category">
                {product.category === "jewelery" ? "jewellery" : product.category}
              </span>

              <Link to={`/products/${product.id}`} className="card-title-link">
                <h3 className="card-title">
                  {product.title.length > 50
                    ? product.title.slice(0, 50) + "…"
                    : product.title}
                </h3>
              </Link>

              <div className="card-rating">
                ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
              </div>

              <p className="card-price">${product.price.toFixed(2)}</p>

              <div className="wishlist-actions">
                {/* Add to cart from wishlist */}
                <button
                  className={`btn ${isInCart(product.id) ? "btn-success" : "btn-primary"}`}
                  onClick={() => addToCart(product)}
                >
                  {isInCart(product.id) ? "✓ In Cart" : "Add to Cart"}
                </button>

                {/* Remove from wishlist */}
                <button
                  className="btn btn-outline"
                  onClick={() => toggleWishlist(product)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
