import { useState } from "react";

export const initialProducts = [
  {
    id: 1,
    name: "Casual Men's Cotton T-Shirt",
    category: "Clothing",
    price: 850,
    rating: "4.8 ★",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Wireless ANC Headphones",
    category: "Electronics",
    price: 3200,
    rating: "4.9 ★",
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Casual Sport Running Sneakers",
    category: "Shoes",
    price: 2400,
    rating: "4.7 ★",
    image:
      "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Smart Fitness Watch V3",
    category: "Electronics",
    price: 4500,
    rating: "4.9 ★",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Waterproof Travel Backpack",
    category: "Accessories",
    price: 1800,
    rating: "4.8 ★",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "Classic UV Sunglasses",
    category: "Accessories",
    price: 950,
    rating: "4.6 ★",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    name: "Traditional Handwoven Habesha Kemis",
    category: "Habesha Kemis",
    price: 4200,
    rating: "5.0 ★",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf1L1T8dGdTLIt5V6BfNZMuyg9xtaDf7FCtPP_sIZXow&s=10",
    
  },
  {
    id: 8,
    name: "Organic Ethiopian Yirgacheffe Coffee Beans (1kg)",
    category: "Food Items",
    price: 1100,
    rating: "5.0 ★",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 9,
    name: "Stainless Steel Thermal Water Bottle",
    category: "Home & Kitchen",
    price: 750,
    rating: "4.7 ★",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
  },
];

function Products({ onAdd, activeCategory, onSelectCategory }) {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedSearchQuery, setAppliedSearchQuery] = useState("");

  const currentCategory = activeCategory || selectedFilter;

  const filterCategories = [
    "All",
    "Clothing",
    "Habesha Kemis",
    "Electronics",
    "Shoes",
    "Accessories",
    "Food Items",
    "Home & Kitchen",
  ];

  const productQuickNav = [
    { label: "Featured", value: "All" },
    { label: "New Arrivals", value: "Clothing" },
    { label: "Habesha Kemis", value: "Habesha Kemis" },
    { label: "Electronics", value: "Electronics" },
    { label: "Best Sellers", value: "Shoes" },
  ];

  const handleFilterClick = (cat) => {
    setSelectedFilter(cat);
    if (onSelectCategory) {
      onSelectCategory(cat === "All" ? null : cat);
    }
  };

  const handleSearch = (event) => {
    event.preventDefault();
    setAppliedSearchQuery(searchQuery.trim());
  };

  const clearSearch = () => {
    setSearchQuery("");
    setAppliedSearchQuery("");
  };

  const filteredProducts = initialProducts.filter((product) => {
    const matchesCategory =
      currentCategory === "All" || !currentCategory
        ? true
        : product.category.toLowerCase() === currentCategory.toLowerCase() ||
          currentCategory.toLowerCase().includes(product.category.toLowerCase());

    const searchTerms = appliedSearchQuery.toLowerCase().split(/\s+/).filter(Boolean);
    const searchableText = `${product.name} ${product.category}`.toLowerCase();
    const matchesSearch = searchTerms.every((term) => searchableText.includes(term));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="products-page-view">
      <section className="section products-section">
        <div className="product-hero-banner">
          <div>
            <p className="eyebrow">DISCOVER ETHIO GEBEYA</p>
            <h2>Find something you’ll love</h2>
            <p>
              Explore Ethiopian fashion, electronics, food, and everyday essentials.
              Browse by category, compare prices in ETB, and find what fits your needs.
            </p>
          </div>
          <figure className="product-hero-image">
            <img
              src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=900&q=80"
              alt="A customer browsing products in an online shopping experience"
            />
            <figcaption>
              Shop Ethiopian fashion, technology, and everyday essentials in one place.
            </figcaption>
          </figure>
        </div>

        <div className="product-subnav" aria-label="Product quick navigation">
          {productQuickNav.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`subnav-link ${currentCategory === item.value || (!currentCategory && item.value === "All") ? "active" : ""}`}
              onClick={() => handleFilterClick(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="section-heading">
          <p className="eyebrow">OUR STORE COLLECTION</p>
          <h2>Explore All Products</h2>
          <p>Browse our catalog of verified goods with direct delivery across Ethiopia.</p>
        </div>

        {/* Search Bar */}
        <form className="product-search-bar" onSubmit={handleSearch} role="search">
          <div className="product-search-input-wrap">
            <input
              type="text"
              placeholder="Search by product name, category, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {(searchQuery || appliedSearchQuery) && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={clearSearch}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
          <button type="submit" className="submit-search-btn">
            Search
          </button>
        </form>

        {/* Category Filter Pills */}
        <div className="product-filters">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${
                (currentCategory === cat || (!currentCategory && cat === "All"))
                  ? "active"
                  : ""
              }`}
              onClick={() => handleFilterClick(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="products-meta-bar">
          <span>
            Showing <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? "product" : "products"}
            {currentCategory && currentCategory !== "All" && ` in "${currentCategory}"`}
            {appliedSearchQuery && ` matching "${appliedSearchQuery}"`}
          </span>
        </div>

        {/* Product Cards Grid */}
        <div className="product-grid">
          {filteredProducts.length === 0 ? (
            <div className="no-products">
              <span style={{ fontSize: "40px", display: "block", marginBottom: "10px" }}>🔍</span>
              <h3>No products found</h3>
              <p>Try searching with another keyword or resetting the category filter.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  handleFilterClick("All");
                  clearSearch();
                }}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className="product-badge">{product.category}</span>
                </div>

                <div className="product-info">
                  <div className="product-rating">{product.rating}</div>
                  <h3>{product.name}</h3>

                  <div className="product-bottom">
                    <div>
                      <span className="price-label">Price</span>
                      <strong>{product.price.toLocaleString()} ETB</strong>
                    </div>

                    <button
                      type="button"
                      className="add-btn"
                      onClick={() => onAdd(product)}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      + Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default Products;
