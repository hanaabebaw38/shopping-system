import { useState } from "react";

function Navbar({
  activePage,
  setActivePage,
  cartCount,
  searchQuery,
  onSearchQueryChange,
}) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navItems = [
    { id: "home", label: "Home" },
    { id: "categories", label: "🛍️ Categories" },
    { id: "products", label: "Products" },
    { id: "about", label: "About Us" },
    { id: "contact", label: "Track & Contact" },
  ];

  const handleNavClick = (pageId) => {
    setIsSearchOpen(false);
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="navbar">
      <div
        className="logo"
        onClick={() => handleNavClick("home")}
        style={{ cursor: "pointer" }}
        role="button"
        tabIndex={0}
      >
        <span className="logo-icon">G</span>
        <span>
          ETHIO GEBEYA
          <small>SHOPPING CENTER</small>
        </span>
      </div>

      <nav>
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-link-btn ${activePage === item.id ? "active" : ""}`}
            onClick={() => handleNavClick(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          className={`search-btn ${activePage === "search" || isSearchOpen ? "active" : ""}`}
          onClick={() => setIsSearchOpen((isOpen) => !isOpen)}
          aria-label="Open site search"
          aria-expanded={isSearchOpen}
          aria-controls="navbar-search-form"
          title="Search the catalog"
        >
          🔍
        </button>

        <button
          type="button"
          className={`cart-btn ${activePage === "cart" ? "active" : ""}`}
          onClick={() => handleNavClick("cart")}
          aria-label="Shopping Cart"
        >
          🛒 Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>

      {isSearchOpen && (
        <form
          id="navbar-search-form"
          className="navbar-search-form"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            setIsSearchOpen(false);
            setActivePage("search");
          }}
        >
          <input
            type="search"
            placeholder="Search products, categories, or keywords..."
            aria-label="Search the full catalog"
            value={searchQuery}
            onChange={(event) => onSearchQueryChange(event.target.value)}
            autoFocus
          />
          <button type="submit" disabled={!searchQuery.trim()}>
            Search
          </button>
        </form>
      )}
    </header>
  );
}

export default Navbar;
