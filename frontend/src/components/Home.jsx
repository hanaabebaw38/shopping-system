import CategoryDetails from "./CategoryDetails";

function Home({ setActivePage, onAdd, onSelectCategory }) {
  const navigateTo = (page, category = null) => {
    if (category && onSelectCategory) {
      onSelectCategory(category);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="home-page-view">
      {/* Top Announcement Bar */}
      <div className="home-announcement">
        <span>🎉 Welcome to Ethio Gebeya! Enjoy FREE delivery on orders above 2,500 ETB</span>
      </div>

      {/* Hero Section with Original Hero Image */}
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">🇪🇹 ETHIOPIA'S PREMIER ONLINE MARKETPLACE</p>

          <h1>
            Everything You Need,
            <br />
            All in One Place.
          </h1>

          <p className="hero-text">
            Welcome to Ethio Gebeya (ኢትዮ ገበያ), your trusted online shopping destination
            in Ethiopia. We make it easy to discover quality products, shop safely, and enjoy
            fast delivery from the comfort of home.
          </p>

          <div className="hero-buttons">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                const el = document.getElementById("home-catalog");
                if (el) el.scrollIntoView({ behavior: "smooth" });
                else navigateTo("products");
              }}
            >
              Shop Our Catalog ↓
            </button>

            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigateTo("categories")}
            >
              Explore Subdivided Categories (Men, Women, Child) →
            </button>
          </div>

          <div className="hero-features">
            <span>✓ Verified Quality</span>
            <span>✓ Fast Delivery</span>
            <span>✓ Telebirr & CBE Birr</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
            alt="A welcoming clothing store representing the Ethio Gebeya shopping experience"
          />
          <div className="image-label">
            <strong>Ethio Gebeya (ኢትዮ ገበያ)</strong>
            <span>Your trusted online shopping destination in Ethiopia</span>
          </div>
        </div>
      </section>

      {/* Trust & Value Proposition Highlights */}
      <section className="home-highlights">
        <div className="highlight-card">
          <span className="highlight-icon">🚚</span>
          <div>
            <h4>Fast Doorstep Delivery</h4>
            <p>Reliable delivery across Addis Ababa and all major regional Ethiopian cities.</p>
          </div>
        </div>

        <div className="highlight-card">
          <span className="highlight-icon">📱</span>
          <div>
            <h4>Telebirr & CBE Birr</h4>
            <p>Instant, secure payments using Ethiopia's most trusted mobile payment services.</p>
          </div>
        </div>

        <div className="highlight-card">
          <span className="highlight-icon">🛡️</span>
          <div>
            <h4>100% Verified Quality</h4>
            <p>Every product is inspected and backed by our easy 7-day return guarantee.</p>
          </div>
        </div>

        <div className="highlight-card">
          <span className="highlight-icon">💬</span>
          <div>
            <h4>24/7 Customer Care</h4>
            <p>Friendly support available in Amharic & English whenever you need assistance.</p>
          </div>
        </div>
      </section>

      {/* Marketplace Stats Bar */}
      <section className="home-stats">
        <div className="stat-item">
          <strong>15,000+</strong>
          <span>Happy Customers</span>
        </div>
        <div className="stat-item">
          <strong>500+</strong>
          <span>Verified Merchants</span>
        </div>
        <div className="stat-item">
          <strong>10</strong>
          <span>Product Departments</span>
        </div>
        <div className="stat-item">
          <strong>100%</strong>
          <span>Ethiopian Owned</span>
        </div>
      </section>

      {/* ========================================================
          PREVIOUS IMAGES PUT AS IT WAS FIRST IN HOME PAGE
          ======================================================== */}
      <CategoryDetails onAdd={onAdd} />

      {/* Customer Trust & Testimonials */}
      <section className="section home-trust-section">
        <div className="section-heading">
          <p className="eyebrow">WHY ETHIOPIANS TRUST US</p>
          <h2>What Our Customers Say</h2>
          <p>Real feedback from satisfied shoppers across Ethiopia.</p>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="rating-stars">★★★★★</div>
            <p>"Ordered traditional Habesha clothes and received them in Bole the next morning. Excellent quality and smooth Telebirr payment!"</p>
            <strong>— Selamawit T., Addis Ababa</strong>
          </div>

          <div className="testimonial-card">
            <div className="rating-stars">★★★★★</div>
            <p>"The best online shopping experience in Ethiopia. Honest prices in Birr, verified sellers, and responsive customer service."</p>
            <strong>— Dawit K., Hawassa</strong>
          </div>

          <div className="testimonial-card">
            <div className="rating-stars">★★★★★</div>
            <p>"I regularly order electronics and household supplies. Delivery is on time every time. Highly recommended!"</p>
            <strong>— Henok G., Adama</strong>
          </div>
        </div>

        <div className="home-cta-banner">
          <h3>Looking for Men, Women, or Children collections?</h3>
          <p>Explore our dedicated Categories page with organized subdivisions and full catalog.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigateTo("categories")}
          >
            Go to Subdivided Categories →
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
