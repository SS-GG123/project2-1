import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-page">
      {/* ── HERO SECTION ───────────────────────────────────── */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">Welcome to Kart</span>
          <h1 className="hero-title">
            Shop Smarter, <br />
            <span className="hero-gradient">Live Better.</span>
          </h1>
          <p className="hero-subtitle">
            Discover thousands of products across electronics, clothing, jewelry
            and more — all in one clean, fast, and simple shop.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary btn-lg">
              Browse Products
            </Link>
            <Link to="/wishlist" className="btn btn-outline btn-lg">
              View Wishlist
            </Link>
          </div>
        </div>

        {/* Decorative blobs */}
        <div className="hero-visual">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="hero-cards">
            <div className="hero-card card-float-1">
              <span className="hero-card-emoji">📱</span>
              <span>Electronics</span>
            </div>
            <div className="hero-card card-float-2">
              <span className="hero-card-emoji">👗</span>
              <span>Clothing</span>
            </div>
            <div className="hero-card card-float-3">
              <span className="hero-card-emoji">💍</span>
              <span>Jewellery</span>
            </div>
            <div className="hero-card card-float-4">
              <span className="hero-card-emoji">🛒</span>
              <span>Free Returns</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORY CARDS ─────────────────────────────────── */}

      <section className="home-section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              to={`/products?category=${encodeURIComponent(cat.key)}`}
              key={cat.key}
              className="category-card"
              style={{ "--cat-color": cat.color }}
            >
              <span className="category-icon">{cat.icon}</span>
              <span className="category-name">{cat.name}</span>
              <span className="category-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────────── */}
      <section className="home-section features-section">
        <h2 className="section-title">Why Kart?</h2>
        <div className="features-grid">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ─────────────────────────────────────── */}
      <section className="cta-banner">
        <div className="cta-content">
          <h2>Ready to start shopping?</h2>
          <p>Explore our full catalog and find exactly what you need.</p>
          <Link to="/products" className="btn btn-white btn-lg">
            Shop Now →
          </Link>
        </div>
      </section>
    </div>
  );
}

// ── Data ──────────────────────────────────────────────
const categories = [
  { key: "electronics", name: "Electronics", icon: "📱", color: "#6c63ff" },
  { key: "men's clothing", name: "Men's Clothing", icon: "👔", color: "#0ea5e9" },
  { key: "women's clothing", name: "Women's Clothing", icon: "👗", color: "#ec4899" },
  { key: "jewelery", name: "Jewellery", icon: "💍", color: "#f59e0b" },
];

const features = [
  { icon: "🚚", title: "Free Shipping", desc: "On all orders, no minimum spend required." },
  { icon: "🔒", title: "Secure Payments", desc: "Your payment info is always safe with us." },
  { icon: "↩️", title: "Easy Returns", desc: "Not happy? Return within 30 days, no questions." },
  { icon: "⭐", title: "Top Rated", desc: "Real reviews from real customers on every product." },
];
