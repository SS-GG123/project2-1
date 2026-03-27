import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import useProducts from "../hooks/useProducts";

export default function ProductDetails() {
  // useParams gives us the :id from the URL
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCart();

  // Fetch single product data logic extracted to useProducts hook
  const { products: product, loading, error } = useProducts(id);


  if (loading) return <div className="loading">Loading product…</div>;
  if (error) return <div className="error">{error}</div>;
  if (!product) return null;

  return (
    <div className="page details-page">
      {/* Back button */}
      <button className="btn btn-outline back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-layout">
        {/* Product Image */}
        <div className="details-image-wrapper">
          <img src={product.image} alt={product.title} className="details-image" />
        </div>

        {/* Product Info */}
        <div className="details-info">
          <span className="card-category">
            {product.category === "jewelery" ? "jewellery" : product.category}
          </span>
          <h1 className="details-title">{product.title}</h1>

          <div className="card-rating">
            ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
          </div>

          <p className="details-price">${product.price.toFixed(2)}</p>

          <p className="details-description">{product.description}</p>

          {/* Action Buttons */}
          <div className="details-actions">
            <button
              className={`btn ${isInCart(product.id) ? "btn-success" : "btn-primary"}`}
              onClick={() => addToCart(product)}
            >
              {isInCart(product.id) ? "✓ Added to Cart" : "Add to Cart"}
            </button>

            <button
              className={`btn ${isInWishlist(product.id) ? "btn-wishlist-active" : "btn-outline"}`}
              onClick={() => toggleWishlist(product)}
            >
              {isInWishlist(product.id) ? "♥ Wishlisted" : "♡ Add to Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
