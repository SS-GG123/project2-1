import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import useProducts from "../hooks/useProducts";
import useDebounce from "../hooks/useDebounce";

export default function Products() {
  // useSearchParams lets us read/write ?category= in the URL
  // This allows the home page category cards to pre-select a filter
  const [searchParams, setSearchParams] = useSearchParams();

  // --- HOOKS: Fetching & Debouncing ---
  const { products, loading, error } = useProducts();
  
  // Initialise filters from URL params so home→category links work
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300); // 300ms delay
  
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // --- DERIVE CATEGORIES ---
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  // --- FILTER PIPELINE ---
  // Filter by debounced search instead of immediate search state
  let filtered = products.filter((p) =>
    p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
  );


  if (category !== "all") {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (priceRange === "0-100") {
    filtered = filtered.filter((p) => p.price >= 0 && p.price <= 100);
  } else if (priceRange === "100-500") {
    filtered = filtered.filter((p) => p.price > 100 && p.price <= 500);
  } else if (priceRange === "500+") {
    filtered = filtered.filter((p) => p.price > 500);
  }

  // --- SORT ---
  let sorted = [...filtered];
  if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
  else if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
  else if (sortBy === "rating") sorted.sort((a, b) => b.rating.rate - a.rating.rate);

  // Helper: change category and clear URL param at the same time
  function handleCategory(val) {
    setCategory(val);
    // Clean up the URL so ?category= doesn't linger after user changes filter
    setSearchParams({});
  }

  // Reset all filters in one click
  function resetFilters() {
    setSearch("");
    setCategory("all");
    setPriceRange("all");
    setSortBy("default");
    setSearchParams({});
  }

  if (loading) return <div className="loading">Loading products…</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="products-layout">
      {/* ── MOBILE TOGGLE BUTTON ───────────────────────── */}
      <div className="mobile-filter-toggle">
        <button 
          className="btn btn-outline" 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          style={{ width: "100%" }}
        >
          {isSidebarOpen ? "✕ Hide Filters" : "☰ Show Filters"}
        </button>
      </div>

      {/* ── LEFT SIDEBAR ───────────────────────────────── */}
      <aside className={`filter-sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2>Filters</h2>
          <button className="reset-btn" onClick={resetFilters}>Reset</button>
        </div>

        {/* Search */}
        <div className="sidebar-section">
          <label className="sidebar-label">Search</label>
          <input
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="sidebar-input"
          />
        </div>

        {/* Category */}
        <div className="sidebar-section">
          <label className="sidebar-label">Category</label>
          <ul className="category-list">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  className={`category-btn ${category === cat ? "active" : ""}`}
                  onClick={() => handleCategory(cat)}
                >
                  {cat === "all" ? "All Categories" : cat === "jewelery" ? "jewellery" : cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Price Range */}
        <div className="sidebar-section">
          <label className="sidebar-label">Price Range</label>
          <ul className="category-list">
            {[
              { val: "all", label: "All Prices" },
              { val: "0-100", label: "$0 – $100" },
              { val: "100-500", label: "$100 – $500" },
              { val: "500+", label: "$500+" },
            ].map(({ val, label }) => (
              <li key={val}>
                <button
                  className={`category-btn ${priceRange === val ? "active" : ""}`}
                  onClick={() => setPriceRange(val)}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Sort */}
        <div className="sidebar-section">
          <label className="sidebar-label">Sort By</label>
          <ul className="category-list">
            {[
              { val: "default", label: "Default" },
              { val: "price-asc", label: "Price: Low → High" },
              { val: "price-desc", label: "Price: High → Low" },
              { val: "rating", label: "Top Rated" },
            ].map(({ val, label }) => (
              <li key={val}>
                <button
                  className={`category-btn ${sortBy === val ? "active" : ""}`}
                  onClick={() => setSortBy(val)}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* ── RIGHT PRODUCT AREA ─────────────────────────── */}
      <div className="products-main">
        {/* Header bar */}
        <div className="products-topbar">
          <h1 className="products-title">
            {category === "all" ? "All Products" : category}
          </h1>
          <span className="results-count">{sorted.length} result{sorted.length !== 1 ? "s" : ""}</span>
        </div>

        {/* Grid */}
        {sorted.length === 0 ? (
          <p className="no-results">No products match your filters.</p>
        ) : (
          <div className="product-grid">
            {sorted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
