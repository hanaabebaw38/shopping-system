import { categories } from "./Categories";
import { initialProducts } from "./Products";

const catalogProducts = [
  ...initialProducts.map((product) => ({
    ...product,
    searchId: `featured-${product.id}`,
  })),
  ...categories.flatMap((category) =>
    category.items.map((item) => ({
      ...item,
      searchId: `category-${category.name}-${item.id}`,
    }))
  ),
];

function GlobalSearch({ query, onAdd }) {
  const searchTerms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = catalogProducts.filter((product) => {
    const searchableText = [
      product.name,
      product.category,
      product.subCategory,
      product.description,
      product.price,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchTerms.every((term) => searchableText.includes(term));
  });

  return (
    <section className="section global-search-page">
      <div className="section-heading">
        <p className="eyebrow">FULL CATALOG SEARCH</p>
        <h2>Search Results</h2>
        <p>
          {results.length} {results.length === 1 ? "item" : "items"} found
          {query && ` for "${query}"`}
        </p>
      </div>

      {results.length === 0 ? (
        <div className="no-products" role="status">
          <span style={{ fontSize: "40px", display: "block", marginBottom: "10px" }}>
            🔍
          </span>
          <h3>No matching items found</h3>
          <p>Try a different product name, category, keyword, or price.</p>
        </div>
      ) : (
        <div className="product-grid">
          {results.map((product) => (
            <article className="product-card" key={product.searchId}>
              <div className="product-image">
                <img src={product.image} alt={product.name} loading="lazy" />
                <span className="product-badge">{product.category}</span>
              </div>
              <div className="product-info">
                {product.rating && (
                  <div className="product-rating">{product.rating}</div>
                )}
                <h3>{product.name}</h3>
                <div className="product-bottom">
                  <div>
                    <span className="price-label">Price</span>
                    <strong>{Number(product.price).toLocaleString()} ETB</strong>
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
          ))}
        </div>
      )}
    </section>
  );
}

export default GlobalSearch;
