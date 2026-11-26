function Footer({ setActivePage }) {
  const navigateTo = (page) => {
    if (setActivePage) {
      setActivePage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div
            className="footer-logo"
            onClick={() => navigateTo("home")}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex={0}
          >
            ETHIO GEBEYA
          </div>
          <p>
            Ethiopia's premier e-commerce platform for authentic goods, fashion,
            electronics, and household essentials.
          </p>
          <div className="payment-badges">
            <span>📱 Telebirr</span>
            <span>🏦 CBE Birr</span>
            <span>💵 Cash on Delivery</span>
          </div>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <button type="button" className="footer-link-btn" onClick={() => navigateTo("home")}>
            Home
          </button>
          <button type="button" className="footer-link-btn" onClick={() => navigateTo("categories")}>
            Categories
          </button>
          <button type="button" className="footer-link-btn" onClick={() => navigateTo("products")}>
            Popular Products
          </button>
          <button type="button" className="footer-link-btn" onClick={() => navigateTo("cart")}>
            Shopping Cart
          </button>
        </div>

        <div className="footer-column">
          <h4>Customer Service</h4>
          <button type="button" className="footer-link-btn" onClick={() => navigateTo("contact")}>
            Track Your Order
          </button>
          <button type="button" className="footer-link-btn" onClick={() => navigateTo("about")}>
            About Our Store
          </button>
          <button type="button" className="footer-link-btn" onClick={() => navigateTo("contact")}>
            Help & Support
          </button>
        </div>

        <div className="footer-column">
          <h4>Contact & Locations</h4>
          <p>📍Addis Ababa, Ethiopia</p>
          <p>📞 +251 911 000 000</p>
          <p>📧 support@ethiogebeya.et</p>
          <p>🕒 Mon - Sat: 8:00 AM - 8:00 PM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="copyright">
          © {new Date().getFullYear()} Ethio Gebeya Shopping Center. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
