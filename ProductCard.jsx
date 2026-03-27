import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

// ProductCard receives a single `product` prop and renders it as a card
export default function ProductCard({ product }) {
  const { addToCart, isInCart } = useCart();

  // Truncate long titles to keep cards uniform
  const shortTitle =
    product.title.length > 50
      ? product.title.slice(0, 50) + "…"
      : product.title;

  return (
    <div className="product-card">
      {/* Clicking the image or title navigates to details page */}
      <Link to={`/products/${product.id}`}>
        <div className="card-image-wrapper">
          <img src={product.image} alt={product.title} className="card-image" />
        </div>
      </Link>

      <div className="card-body">
        {/* Category tag */}
        <span className="card-category">
          {product.category === "jewelery" ? "jewellery" : product.category}
        </span>

        {/* Product title — links to details */}
        <Link to={`/products/${product.id}`} className="card-title-link">
          <h3 className="card-title">{shortTitle}</h3>
        </Link>

        {/* Rating display */}
        <div className="card-rating">
          ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
        </div>

        {/* Price */}
        <p className="card-price">${product.price.toFixed(2)}</p>

        {/* Add to Cart button — changes text if already in cart */}
        <button
          className={`btn ${isInCart(product.id) ? "btn-success" : "btn-primary"}`}
          onClick={() => addToCart(product)}
        >
          {isInCart(product.id) ? "✓ Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
